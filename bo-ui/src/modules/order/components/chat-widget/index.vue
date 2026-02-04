<template>
  <transition v-if="isShow" name="chat-widget">
    <div class="widget__wrapper">
      <Header
        @onUnLock="setUnlocked"
        @onLock="setLocked"
      />
      <Conversation @onDeleteMessage="deleteMessage" />

      <ChatBox @sendMessage="sendMessage" @onLock="setLocked" @onSendAttachment="sendFile" />
    </div>
  </transition>
</template>

<script>
import { mapActions, mapGetters, mapMutations } from 'vuex'
import emitSocket from 'helper/ws/socketMiddleware'
import Header from './header.vue'
import ChatBox from './chat-box/index.vue'
import Conversation from './conversation/index.vue'

export default {
  components: {
    Header,
    ChatBox,
    Conversation
  },
  data () {
    return {
      roomSocket: null,
      loadingSocket: true
    }
  },
  computed: {
    ...mapGetters({
      isShow: 'chatWidget/getIsShowChatWidget',
      getIsFechingChatHistory: 'chatWidget/getIsFechingChatHistory',
      getChatRoomDetail: 'chatWidget/getChatRoomDetail',
      getMessageUidToReply: 'chatWidget/getMessageUidToReply',
      getOrderDetail: 'chatWidget/getOrderDetail',
      getChatWidgetConfig: 'chatWidget/getChatWidgetConfig'
    })
  },
  watch: {
    getChatRoomDetail: {
      handler (newVal, oldVal) {
        if (newVal?.uid !== oldVal?.uid) {
          this.setUpRoomSocket()
        }

        //   if (this.getChatRoomDetail) {
        //     if (this.roomSocket?.connected) {
        //       this.roomSocket.disconnect()
        //     }
        //     if (val && this.getChatRoomDetail?.uid) {
        //       this.setUpRoomSocket()
        //     } else {
        //       console.log('before: roomSocket?.connected', this.roomSocket?.connected)

        //       if (this.roomSocket?.connected) {
        //         this.roomSocket.disconnect()
        //       }
        //       console.log('after: roomSocket?.connected', this.roomSocket?.connected)
        //       this.resetChat()
        //       this.unregisterRoomSocketListeners()
        //     }
        //   }
        // }, 500)
      },
      immediate: true
    }

  },
  beforeDestroy () {
    this.resetChat()
    this.unregisterRoomSocketListeners()
    if (this.roomSocket?.connected) {
      this.roomSocket.disconnect()
    }
  },
  methods: {
    ...mapMutations({
      SET_MESSAGE_UID_TO_REPLY: 'chatWidget/SET_MESSAGE_UID_TO_REPLY',
      SET_ATTACHMENT_FILE: 'chatWidget/SET_ATTACHMENT_FILE',
      SET_IS_SHOW_CHAT_WIDGET: 'chatWidget/SET_IS_SHOW_CHAT_WIDGET',
      SET_ORDER_DETAIL: 'chatWidget/SET_ORDER_DETAIL'
    }),
    ...mapActions({
      resetChat: 'chatWidget/resetChat'
    }),
    async setUpRoomSocket () {
      const { uid } = this.getChatRoomDetail
      this.roomSocket = this.$nuxtSocket({
        auth: {
          userToken: this.$cookies.get('ATS'),
          room: uid,
          ownerUid: this.$cookies.get('uid'),
          ownerName: this.$cookies.get('username')
        },
        autoConnect: false,
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        timeout: 20000,
        pingTimeout: 60000,
        pingInterval: 25000,
        upgrade: true,
        rememberUpgrade: true,
        transports: ['websocket', 'polling']
      })

      try {
        await new Promise((resolve, reject) => {
          this.roomSocket.on('connect', () => {
            this.registerRoomSocketListeners()
            resolve()
          })

          this.roomSocket.on('connect_error', (err) => {
            console.error('Failed :', err)
            reject(err)
          })

          this.roomSocket.connect()
        })
      } catch (e) {
        console.error('Socket connection failed:', e)
      } finally {
        this.loadingSocket = false
      }
    },
    registerRoomSocketListeners () {
      this.roomSocketListeners = [
        {
          event: 'connect',
          handler: () => console.error('[room] connected')
        },
        {
          event: 'disconnect',
          handler: (reason) => {
            console.error('[room] disconnected: ', reason)
          }
        },
        {
          event: 'connect_error',
          handler: () => console.error('[room] connect error')
        },
        {
          event: 'reconnect',
          handler: attemptNumber => console.error(`[room] Reconnected after ${attemptNumber} attempts`)
        },
        {
          event: 'reconnecting',
          handler: () => console.error('[room] reconnecting')
        },
        {
          event: 'reconnect_error',
          handler: () => console.error('[room] reconnect_error')
        },
        {
          event: 'reconnect_failed',
          handler: () => console.error('[room] reconnect_failed')
        },
        {
          event: 'connection_status',
          handler: (msg) => {
            console.error('[room] connection_status')
            console.error(msg)
          }
        }
      ]

      this.roomSocketListeners.forEach(({ event, handler }) => {
        this.roomSocket.on(event, handler)
      })
    },
    unregisterRoomSocketListeners () {
      if (!this.roomSocket || !this.roomSocketListeners.length) { return }
      this.roomSocketListeners.forEach(({ event, handler }) => {
        this.roomSocket.off(event, handler)
      })
      this.roomSocketListeners = []
    },
    async setLocked (roomUid) {
      await this.waitForSocketReady(this)
      if (this.roomSocket === null || this.roomSocket.disconnected) {
        return this.waitForSocketConnection().then(() => {
          emitSocket(this, 'lock_room', [roomUid])
        })
      } else {
        await emitSocket(this, 'lock_room', [roomUid])
      }
    },
    async setUnlocked (roomUid) {
      const unlockRes = await emitSocket(this, 'unlock_room', [roomUid])

      return unlockRes
    },
    sendMessage (ctx) {
      if (this.roomSocket.disconnected) {
        return this.waitForSocketConnection().then(() => {
          this._sendMessage(ctx)
        })
      } else {
        this._sendMessage(ctx)
      }
    },

    async _sendMessage (ctx) {
      await emitSocket(this, 'chat_message', [ctx.message, this.getMessageUidToReply])

      this.clearMessageDraft()
    },
    async sendFile (ctx) {
      const { file, fileName, caption, replyId } = ctx
      await emitSocket(this, 'file_message', [file, fileName, caption, replyId])
      this.clearMessageDraft()
    },

    async clearMessageDraft () {
      this.SET_ATTACHMENT_FILE(null)
      this.SET_MESSAGE_UID_TO_REPLY(null)
      const isAutoUnlock = this.getChatWidgetConfig?.autoUnlock === 1
      const isAutoClose = this.getChatWidgetConfig?.autoClose === 1
      let unlockRes = null
      if (isAutoUnlock) {
        unlockRes = await this.setUnlocked(this.getChatRoomDetail.uid)
      }

      if (isAutoClose && isAutoUnlock) {
        if (unlockRes?.success) {
          setTimeout(() => {
            this.SET_IS_SHOW_CHAT_WIDGET(false)
          }, 300)
        }
      }
      if (isAutoClose && !isAutoUnlock) {
        this.SET_IS_SHOW_CHAT_WIDGET(false)
      }

      this.SET_ORDER_DETAIL(null)
    },
    deleteMessage (ctx) {
      const { messageUid, deleteBy } = ctx
      emitSocket(this, 'delete_message', [messageUid, deleteBy])
    },
    waitForSocketReady (vm) {
      return new Promise((resolve) => {
        if (!vm.loadingSocket) { return resolve() }

        const unwatch = vm.$watch('loadingSocket', (newVal) => {
          if (!newVal) {
            unwatch()
            resolve()
          }
        })
      })
    },
    waitForSocketConnection () {
      return new Promise((resolve, reject) => {
        const socket = this.roomSocket

        const onConnect = () => {
          socket.off('connect_error', onError)
          resolve()
        }

        const onError = (err) => {
          socket.off('connect', onConnect)
          reject(err)
        }

        socket.once('connect', onConnect)
        socket.once('connect_error', onError)

        socket.connect()
      })
    }
  }
}
</script>

<style>
*{
    margin:0px;
    padding:0px;
}
.chat-widget-enter-active, .chat-widget-leave-active {
  transition: opacity .5s
}
.chat-widget-enter, .chat-widget-leave-to {
  opacity: 0
}
.widget__wrapper{
  height:calc(100vh - 90px);
  background-color: #ffff;
  position: fixed;
  bottom: 20px;
  right: 40px;
  width: calc(50% - 200px);
  box-shadow: 0px 0px 1px rgba(62, 79, 102, 0.14), 0px 2px 2px rgba(97, 128, 168, 0.25);
  border-radius: 12px;
  z-index: 50;
  display: flex;
  flex-direction: column;
}
</style>
