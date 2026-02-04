<template>
  <div class="chat-container">
    <template v-if="getSelectedChatUid">
      <Header
        :chat-user="getChatBySelectedUid"
        @setLocked="setLocked"
        @setUnlocked="setUnlocked"
        @setReadChat="setReadChat"
      />
      <MessageList :chat-user="getChatBySelectedUid" />
      <ChatBox :chat-user="getChatBySelectedUid" @sendMessage="sendMessage" @onSendFile="sendFile" />
    </template>
    <template v-else>
      <Welcome />
    </template>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import emitSocket from 'helper/ws/socketMiddleware'

import Header from './header.vue'
import MessageList from './message-list.vue'
import ChatBox from './chat-box.vue'
import Welcome from './welcome.vue'

export default {
  name: 'ChatItem',
  components: {
    Header,
    MessageList,
    ChatBox,
    Welcome
  },
  computed: {
    ...mapGetters({
      getChatBySelectedUid: 'chat/getChatBySelectedUid',
      getSelectedChatUid: 'chat/getSelectedChatUid'
    })
  },
  watch: {
    getChatBySelectedUid (newVal, oldVal) {
      if (newVal.uid !== oldVal.uid || newVal.isLocked !== oldVal.isLocked) {
        this.setUpSocket()
      }
    }
  },
  mounted () {
    this.setUpSocket()
  },
  beforeUnmount () {
    if (this.socket) {
      this.socket.close()
    }
  },
  methods: {
    ...mapActions({
      setMessageFromUserNotification: 'chat/setMessageFromUserNotification',
      setLockChat: 'chat/setLockChat'
    }),
    sendMessage (message) {
      emitSocket(this, 'chat_message', [message, null])
    },
    toBase64 (file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.readAsDataURL(file)
        reader.onload = () => resolve(reader.result)
        reader.onerror = reject
      })
    },
    sendFile (file) {
      emitSocket(this, 'file_message', [file, file.name, null])
    },
    setLocked (roomUid) {
      this.socket.emit('lock_room', roomUid, (response) => {
        console.log('response lock room')
        console.log(response)
      })
    },
    setUnlocked (roomUid) {
      this.socket.emit('unlock_room', roomUid, (response) => {
        console.log('response unlock room')
        console.log(response)
      })
    },
    setReadChat (uid) {
      this.socket.emit('read_chat', uid, (res) => {
        console.log('read chat')
        console.log('res read')
        console.log(res)
      })
    },
    setUpSocket () {
      this.socket = this.$nuxtSocket({
        auth: {
          userToken: this.$cookies.get('ATS'),
          room: this.getSelectedChatUid,
          ownerUid: this.$cookies.get('uid'),
          ownerName: this.$cookies.get('username')
        }
      })
      this.socket
        .on('connect', () => {
          console.log('connect room detail')
        })
      this.socket
        .on('connect_error', () => {
          console.log('connect_error')
        })
    }
  }

}
</script>

  <style>
  .chat-container{
      height: 100%;
      display: flex;
      flex-direction: column;
      box-shadow: 0px 0px 1px rgba(62, 79, 102, 0.14), 0px 2px 2px rgba(97, 128, 168, 0.25);
  }

  </style>
