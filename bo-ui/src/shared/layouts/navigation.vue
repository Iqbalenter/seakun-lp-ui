<template>
  <div :class="['ground','sidebar-mini',{'sidebar-collapse' : navbarCollapse}]">
    <div class="wrapper font__style">
      <NavigationBar :is-loading="isLoading" @onClickPushMenu="onClickPushMenu" @onClickLogoutPage="onClickLogoutPage" />
      <Sidebar />
      <div class="content-wrapper">
        <Nuxt />
      </div>
    </div>
    <Snackbar />
    <Loading />
  </div>
</template>

<script>
import { NavigationBar, Sidebar } from 'components/navigation'
import Snackbar from 'components/snackbar'
import Loading from 'components/loading'
import { mapActions, mapMutations, mapGetters } from 'vuex'

import AuthService from 'auth/services'
export default {
  components: {
    NavigationBar,
    Sidebar,
    Snackbar,
    Loading
  },
  data: () => ({
    navbarCollapse: false,
    AuthService,
    dataLogout: {},
    isLoading: false,
    currentPath: ''
  }),
  computed: {
    ...mapGetters({
      getUnreadCount: 'chat/getUnreadCount'
    }),
    adminUid () {
      const uid = this.$cookies.get('uid')
      return uid || ''
    }
  },
  watch: {
    '$route.path' (newPath, oldPath) {
      // Store the previous page when navigating with a 'from' query
      // if (newPath.query.from) {
      //   localStorage.setItem('previous-page', newPath.query.from)
      // }
      const isNowChat = newPath.includes('/chat') || newPath.includes('/order')
      const wasChat = oldPath.includes('/chat') || oldPath.includes('/order')
      this.currentPath = newPath
      if (isNowChat && !wasChat) {
        if (this.$adminSocket && this.$adminSocket.disconnected) {
          this.$adminSocket.auth.userToken = this.$cookies.get('ATS')
          this.$adminSocket.connect()
        }
        this.registerSocketListeners()
      } else if (!isNowChat && wasChat) {
        this.unregisterSocketListeners()
        if (this.$adminSocket?.connected) {
          this.$adminSocket.disconnect()
        }
      }
    },
    '$route' (to, from) {
      // Store the previous page when navigating to a new path
      if (from.fullPath && to.path !== from.path) {
        localStorage.setItem('previous-page', from.fullPath)
      }
    }
  },
  mounted () {
    this.AuthService = new AuthService(this)
    this.currentPath = this.$route.path

    if (this.currentPath.includes('/chat') || this.currentPath.includes('/order')) {
      if (this.$adminSocket && this.$adminSocket.disconnected) {
        this.$adminSocket.auth.userToken = this.$cookies.get('ATS')
        this.$adminSocket.connect()
        this.registerSocketListeners()
      }
    }
  },
  methods: {
    ...mapMutations({
      setUnreadCount: 'chat/SET_UNREAD_COUNT'
    }),
    ...mapActions({
      setMessageFromUserNotification: 'chat/setMessageFromUserNotification',
      setLockChat: 'chat/setLockChat',
      setReadChat: 'chat/setReadChat',
      setUnreadChat: 'chat/setUnreadChat',
      setSelectedChatRoom: 'chat/setSelectedChatRoom',
      updateWidgetConversation: 'chatWidget/setNewMessage',
      setLockChatWidget: 'chatWidget/setLockChatWidget'
    }),
    onClickPushMenu () {
      this.navbarCollapse = !this.navbarCollapse
    },
    onClickLogoutPage () {
      this.logoutUser()
    },
    async logoutUser () {
      this.isLoading = true
      const { AuthService } = this
      try {
        const fetchLogout = await AuthService.logout()
        if (fetchLogout.data) {
          this.dataLogout = fetchLogout.data
          if (this.dataLogout.meta.status === 200) {
            this.$cookies.removeAll()
            this.$router.push({ path: '/auth/signin' })
          }
        } else {
          throw new Error(fetchLogout)
        }
      } catch (error) {
        console.error(error)
        this.$notifier.showMessage({ content: 'Error Occured, please Try Again Later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoading = false
    },
    registerSocketListeners () {
      this.socketListeners = [
        {
          event: 'user_chat_notif',
          handler: (res) => {
            const data = JSON.parse(res)
            const ctx = {
              obj: data,
              path: this.$route.name
            }
            if (this.currentPath.includes('/order')) {
              this.updateWidgetConversation(ctx)
            } else {
              this.setMessageFromUserNotification(ctx)

              const isLockedByMe = data?.room?.lockedByUid === this.adminUid

              const unreadChat = data?.unread

              let unreadLockedCount

              if (isLockedByMe && unreadChat === 1) {
                unreadLockedCount = this.getUnreadCount?.totalLocked + 1
              } else if (isLockedByMe && unreadChat === 0) {
                unreadLockedCount = this.getUnreadCount?.totalLocked - 1
              } else {
                unreadLockedCount = this.getUnreadCount?.totalLocked
              }

              if (unreadChat) {
                const totalUnread = {
                  total: data?.totalUnread,
                  totalLocked: unreadLockedCount
                }

                this.setUnreadCount(totalUnread)
              }
            }
          }
        },
        {
          event: 'user_delete_chat_notif',
          handler: (res) => {
            const ctx = {
              obj: JSON.parse(res),
              status: 'DELETED'
            }
            if (this.currentPath.includes('/order')) {
              this.updateWidgetConversation(ctx)
            } else {
              this.setMessageFromUserNotification(ctx)
            }
          }
        },
        {
          event: 'user_read_chat_notif',
          handler: (res) => {
            const data = JSON.parse(res)
            const ctx = {
              chat: data,
              flag: this.$route.name
            }
            this.setReadChat(ctx)

            const isLockedByMe = data?.lockedByUid === this.adminUid

            const unreadLocked = isLockedByMe && (data?.unread === 0) ? data.totalLockedUnread : this.getUnreadCount?.totalLocked
            const totalUnread = {
              total: data?.totalUnread,
              totalLocked: unreadLocked
            }
            this.setUnreadCount(totalUnread)
          }
        },
        {
          event: 'user_unread_chat_notif',

          handler: (res) => {
            const data = JSON.parse(res)
            const ctx = {
              chat: data,
              flag: this.$route.name
            }
            this.setUnreadChat(ctx)
            const isLockedByMe = data?.lockedByUid === this.adminUid
            const unreadLocked = isLockedByMe && (data?.unread > 0) ? data.totalLockedUnread : this.getUnreadCount?.totalLocked

            const totalUnread = {
              total: data?.totalUnread,
              totalLocked: unreadLocked
            }

            this.setUnreadCount(totalUnread)
          }
        },
        {
          event: 'user_lock_room_notif',
          handler: (res) => {
            const data = JSON.parse(res)

            const ctx = {
              data,
              path: this.$route.name.includes('locked') ? 'locked' : null,
              isLock: this.$route.name.includes('locked') ? true : null
            }
            const isLockedByMe = data?.lockedByUid === this.adminUid

            if (isLockedByMe) {
              const unreadLocked = data?.unread > 0 ? this.getUnreadCount?.totalLocked + 1 : this.getUnreadCount?.totalLocked
              const totalUnread = {
                total: this.getUnreadCount?.total,
                totalLocked: unreadLocked
              }

              this.setUnreadCount(totalUnread)
            }
            if (this.currentPath.includes('/order')) {
              this.setLockChatWidget(ctx)
            } else {
              this.setLockChat(ctx)
            }
          }
        },
        {
          event: 'user_unlock_room_notif',
          handler: (res) => {
            const data = JSON.parse(res)
            const ctx = {
              data,
              path: this.$route.name.includes('locked') ? 'locked' : null,
              isLock: this.$route.name.includes('locked') ? false : null
            }

            const isLockedByMe = data?.lockedByUid === this.adminUid
            if (isLockedByMe) {
              const unreadLocked = data?.unread > 0 ? this.getUnreadCount?.totalLocked - 1 : this.getUnreadCount?.totalLocked
              const totalUnread = {
                total: this.getUnreadCount?.total,
                totalLocked: unreadLocked
              }

              this.setUnreadCount(totalUnread)
            }

            if (this.currentPath.includes('/order')) {
              this.setLockChatWidget(ctx)
            } else {
              this.setLockChat(ctx)
            }
          }
        }
      ]

      this.socketListeners.forEach(({ event, handler }) => {
        this.$adminSocket.on(event, handler)
      })
    },

    unregisterSocketListeners () {
      if (!this.socketListeners) { return }

      this.socketListeners.forEach(({ event, handler }) => {
        this.$adminSocket.off(event, handler)
      })
    }
  }
}
</script>

<style>
html{
  font-family: 'Config Rounded' !important;
  color: #2d2d2d;
}
.font__style{
  font-family: 'Config Rounded' !important;
  color: #2d2d2d;
}
</style>
