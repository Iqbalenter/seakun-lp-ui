<template>
  <div class="container__chat">
    <div class="room__chat">
      <ChatListSide :list="chatRooms" class="chat__list" @refresh="onRefresh" />
      <div class="conversation">
        <Roomchat />
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters, mapMutations } from 'vuex'
import ChatListSide from '../components/chat-list-v2/chat-list-side/index.vue'
import Roomchat from '../components/chat-list-v2/room-chat/index.vue'

export default {
  components: {
    ChatListSide,
    Roomchat
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      email: '',
      password: '',
      isLoading: false,
      error: {
        value: false,
        message: 'Error occured, Please try again later'
      }
    }
  },
  computed: {
    ...mapGetters({
      chatRooms: 'chat/getChatRooms',
      getSelectedChatUid: 'chat/getSelectedChatUid'
    })
  },
  mounted () {
    this.changeFilterChatRoom({ page: 1, offset: 0 })
    const { id } = this.$route.query
    if (id) {
      this.getChatRoomByUid(id)
    }
  },
  methods: {
    ...mapMutations({
      RESET_CHAT: 'chat/RESET_CHAT',
      REMOVE_SELECTED_CHAT_UID: 'chat/REMOVE_SELECTED_CHAT_UID',
      SET_SELECTED_CHAT: 'chat/SET_SELECTED_CHAT'
    }),
    ...mapActions({
      fetchChatRoom: 'chat/fetchChatRoom',
      setMessageFromUserNotification: 'chat/setMessageFromUserNotification',
      setLockChat: 'chat/setLockChat',
      setReadChat: 'chat/setReadChat',
      setUnreadChat: 'chat/setUnreadChat',
      changeFilterChatRoom: 'chat/changeFilterChatRoom',
      fetchChatHistory: 'chat/fetchChatHistory'
    }),

    onRefresh () {
      this.fetchChatRoom()
    },
    getChatRoomByUid (uid) {
      let params = {
        uid
      }
      this.REMOVE_SELECTED_CHAT_UID()
      const getSelectedChatFromStorage = localStorage.getItem('selectedChat')
      if (getSelectedChatFromStorage) {
        const parseSelectedChat = this.safeJsonParse(getSelectedChatFromStorage)
        params = {
          ...params,
          ...parseSelectedChat
        }

        this.SET_SELECTED_CHAT(params)
      }
      this.fetchChatHistory(params)
    },
    safeJsonParse (value) {
      if (!value) { return null }
      if (typeof value === 'object') { return value }
      try {
        return JSON.parse(value)
      } catch (e) {
        console.error('[JSON Parse Error]:', e.message)
        console.error('[Invalid JSON string]:', value)
        return null
      }
    }
  }

}
</script>

<style  scoped>
*{
    margin: 0px;
    padding: 0px;
}
.container__chat{
    width: 100%;
    background-color: #E3F6F3;
    padding: 32px 28px;
    height: 100vh;
}
.room__chat{
    background-color: #ffff;
    border-radius: 15px;
    display: flex;
    height: calc(100vh - 110px);
    border: 1px solid #DCEEEA;

}
.chat__list{
  width: 340px;
}
.conversation{
    width: 100%;
    height: 100%;
}

</style>
