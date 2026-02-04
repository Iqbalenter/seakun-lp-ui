<template>
  <div class="container__chat">
    <div class="room__chat">
      <ChatListSide :list="chatRooms" class="chat__list" @refresh="getChatList" />
      <div class="conversation">
        <Roomchat />
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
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
      },
      adminRoom: 'cs-seakun',
      filterParams: {
        limit: 10,
        page: 1,
        keyword: '',
        isUnread: '',
        order: 'DESC',
        lockedBy: '',
        offset: 0,
        type: 'main',
        isLocked: true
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
    this.getChatList()
  },
  methods: {
    ...mapActions({
      changeSpecificFilterRoom: 'chat/changeSpecificFilterRoom',
      setMessageFromUserNotification: 'chat/setMessageFromUserNotification',
      setLockChat: 'chat/setLockChat',
      setReadChat: 'chat/setReadChat',
      setUnreadChat: 'chat/setUnreadChat',
      setSelectedChatRoom: 'chat/setSelectedChatRoom'
    }),
    getChatList () {
      this.filterParams = {
        ...this.filterParams,
        lockedBy: this.$cookies.get('uid')
      }
      this.changeSpecificFilterRoom(this.filterParams)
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
