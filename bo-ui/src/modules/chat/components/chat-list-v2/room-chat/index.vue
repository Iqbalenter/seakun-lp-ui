<template>
  <div class="room__chat__wrapper">
    <NoChatYet
      v-if="!getSelectedChatUid"
    />
    <template v-else>
      <RoomShimmer v-if="getLoadingHistory && getFilterChatHistory.page === 1" />

      <Conversation
        v-else-if="getConversation"
        :conversation="getConversation"
        @handleLock="setLocked"
        @onUnLock="setUnlocked"
        @sendMessage="sendMessage"
        @onSendAttachment="sendFile"
        @onReplyThisMessage="sendMessage"
        @onDeleteMessage="deleteMessage"
        @setUnreadChat="setUnreadChat"
        @setReadChat="setReadChat"
        @refreshChatHistory="refreshChatHistory"
      />
    </template>
  </div>
</template>

<script>
import { mapGetters, mapActions, mapMutations } from 'vuex'
import emitSocket from 'helper/ws/socketMiddleware'
import NoChatYet from '../room-chat/not-chat-yet.vue'
import Conversation from './conversation/index.vue'
import RoomShimmer from './room-shimmer.vue'
export default {
  components: {
    NoChatYet,
    Conversation,
    RoomShimmer
  },
  data () {
    return {
      isFirstRender: false,
      roomSocket: null,
      roomSocketListeners: []
    }
  },
  computed: {
    ...mapGetters({
      getChatBySelectedUid: 'chat/getChatBySelectedUid',
      getMessageUidToReply: 'chat/getMessageUidToReply',
      getSelectedChatUid: 'chat/getSelectedChatUid',
      getConversation: 'chat/getConversationData',
      getLoadingHistory: 'chat/getLoadingHistory',
      getFilterChatHistory: 'chat/getFilterChatHistory'
    })

  },
  watch: {
    getSelectedChatUid (newVal, oldVal) {
      if (newVal && newVal !== oldVal) {
        this.setUpRoomSocket()
      }
    },
    '$route.path' (newPath, oldPath) {
      const isNowChat = newPath.includes('/chat')
      const wasChat = oldPath.includes('/chat')

      if (isNowChat && !wasChat) {
        this.setUpRoomSocket()
      } else if (!isNowChat && wasChat) {
        this.unregisterRoomSocketListeners()
        if (this.roomSocket?.connected) {
          this.roomSocket.disconnect()
        }
        this.roomSocket = null
      } else if (isNowChat && wasChat) {
        if (this.roomSocket) {
          this.unregisterRoomSocketListeners()
          this.registerRoomSocketListeners()
        }
      }
    }
  },
  beforeMount () {
    // this.RESET_SELECTED_CHAT_UID()
  },
  mounted () {
    this.resetChat()
    this.isFirstRender = true
    this.setUpRoomSocket()
  },
  beforeDestroy () {
    this.resetChat()
    this.unregisterRoomSocketListeners()
    // this.RESET_SELECTED_CHAT_UID()
  },
  methods: {
    ...mapMutations({
      SET_ATTACHMENT_FILE: 'chat/SET_ATTACHMENT_FILE',
      SET_MESSAGE_UID_TO_REPLY: 'chat/SET_MESSAGE_UID_TO_REPLY',
      resetChat: 'chat/RESET_CHAT',
      RESET_SELECTED_CHAT_UID: 'chat/RESET_SELECTED_CHAT_UID'
    }),
    ...mapActions({
      setMessageFromUserNotification: 'chat/setMessageFromUserNotification',
      fetchChatHistory: 'chat/fetchChatHistory',
      clearChatHistory: 'chat/clearChatHistory'

    }),
    sendMessage (ctx) {
      if (this.roomSocket.disconnected) {
        return this.waitForSocketConnection().then(() => {
          this._sendMessage(ctx)
        })
      } else {
        this._sendMessage(ctx)
      }
    },

    _sendMessage (ctx) {
      emitSocket(this, 'chat_message', [ctx.message, this.getMessageUidToReply])
      this.SET_MESSAGE_UID_TO_REPLY(null)
    },
    deleteMessage (ctx) {
      const { messageUid, deleteBy } = ctx

      emitSocket(this, 'delete_message', [messageUid, deleteBy])
    },
    toBase64 (file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onload = () => resolve(reader.result)
        reader.onerror = reject
      })
    },
    sendFile (ctx) {
      const { file, fileName, caption, replyId } = ctx
      emitSocket(this, 'file_message', [file, fileName, caption, replyId])
      this.SET_ATTACHMENT_FILE(null)
      this.SET_MESSAGE_UID_TO_REPLY(null)
    },
    setLocked (roomUid) {
      emitSocket(this, 'lock_room', [roomUid])
    },
    setUnlocked (roomUid) {
      emitSocket(this, 'unlock_room', [roomUid])
    },
    setReadChat (obj) {
      emitSocket(this, 'read_chat', [obj])
    },
    setUnreadChat (obj) {
      emitSocket(this, 'unread_chat', [obj])
    },

    setUpRoomSocket () {
      let selectedChatUid = this.getSelectedChatUid
      const idFromQuery = this.$route.query?.id

      if (!selectedChatUid && idFromQuery) {
        const getSelectedChatFromStorage = localStorage.getItem('selectedChat')
        if (getSelectedChatFromStorage) {
          const parseSelectedChat = JSON.parse(getSelectedChatFromStorage)
          selectedChatUid = parseSelectedChat?.uid
        }
      }
      if (selectedChatUid) {
        this.roomSocket = this.$nuxtSocket({
          auth: {
            userToken: this.$cookies.get('ATS'),
            room: selectedChatUid,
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

        this.roomSocket.connect()

        this.registerRoomSocketListeners()
      }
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
            if (['forced close', 'ping timeout', 'transport close'].some(str => reason.includes(str))) {
              this.roomSocket.connect()
            }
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
    refreshChatHistory () {
      this.clearChatHistory()
      if (this.roomSocket.disconnected) {
        return this.waitForSocketConnection().then(() => {
          this.fetchChatHistory()
        })
      } else {
        this.fetchChatHistory()
      }
    }
  }

}
</script>

<style lang="scss">
.text__link--customer .text__link__chat {
  color: rgba(19, 44, 235, 0.873);

}
.text__link--admin .text__link__chat {
  color: rgb(131, 246, 246);
}
.text__link--admin .text__link__chat:hover{
  color: white;
  text-decoration: underline;
}
.text__link--customer .text__link__chat:hover{
  color: #08A081;
  text-decoration: underline;
}
.room__chat__wrapper{
    width: 100%;
    height: 100%;
}
</style>
