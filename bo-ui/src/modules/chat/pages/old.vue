<template>
  <div class="content">
    <div class="chat-content">
      <Row class="chat-content-child">
        <Column class="col-4 chat-content-room">
          <RoomList :chat-rooms="chatRooms" />
        </Column>
        <Column class="col-8  chat-content-history">
          <RoomDetail />
        </Column>
      </Row>
    </div>
  </div>
</template>

<script>
import {
  Row,
  Column
} from 'components/grid/'
import RoomList from 'chat/components/chat-list/room-list'
import RoomDetail from 'chat/components/chat-list/room-detail'
import { mapActions, mapGetters } from 'vuex'
export default {
  name: 'LoginPage',
  components: {
    Row,
    Column,
    RoomList,
    RoomDetail
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data: () => ({
    email: '',
    password: '',
    isLoading: false,
    error: {
      value: false,
      message: 'Error occured, Please try again later'
    },
    adminRoom: 'cs-seakun'
  }),
  computed: {
    ...mapGetters({
      chatRooms: 'chat/getChatRooms',
      getSelectedChatUid: 'chat/getSelectedChatUid'
    })
  },
  mounted () {
    this.fetchChatRoom()
    this.adminSocket = this.$nuxtSocket({
      auth: {
        userToken: this.$cookies.get('ATS'),
        room: this.adminRoom,
        ownerUid: this.$cookies.get('uid'),
        ownerName: this.$cookies.get('username')
      },
      reconnection: true
    })
    this.adminSocket
      .on('connect', () => {
        console.log('connected')
        console.log(this.adminSocket)
      })
    this.adminSocket
      .on('connect_error', () => {
        console.log('connect_error')
      })
    this.adminSocket
      .on('connect_timeout', () => {
        console.log('connect_timeout')
      })
    this.adminSocket
      .on('reconnect', () => {
        console.log('reconnect')
      })
    this.adminSocket
      .on('reconnecting', () => {
        console.log('reconnecting')
      })
    this.adminSocket
      .on('reconnect_error', () => {
        console.log('reconnect_error')
      })
    this.adminSocket
      .on('reconnect_failed', () => {
        console.log('reconnect_failed')
      })
    this.adminSocket
      .on('user_chat_notif', (msg, cb) => {
        this.setMessageFromUserNotification(JSON.parse(msg))
      })
    this.adminSocket
      .on('user_read_chat_notif', (msg, cb) => {
        this.setReadChat(msg)
      })
    this.adminSocket
      .on('user_lock_room_notif', (msg, cb) => {
        this.setLockChat(JSON.parse(msg))
      })
    this.adminSocket
      .on('user_unlock_room_notif', (msg, cb) => {
        this.setLockChat(JSON.parse(msg))
      })
    this.adminSocket
      .on('connection_status', (msg, cb) => {
        console.log('connection_status')
        console.log(msg)
      })
    this.adminSocket
      .on('disconnect', (reason) => {
        console.log('disconnect')
        console.log('reason: ', reason)
        this.adminSocket.connect()
      })
  },
  methods: {
    ...mapActions({
      fetchChatRoom: 'chat/fetchChatRoom',
      setMessageFromUserNotification: 'chat/setMessageFromUserNotification',
      setLockChat: 'chat/setLockChat',
      setReadChat: 'chat/setReadChat'
    })
  }
}
</script>

<style lang="scss" scoped>
  .content{
    padding: 24px 28px;
    height: 88vh;

  }
  .chat-content{
    box-shadow: 0px 0px 1px rgba(62, 79, 102, 0.14), 0px 2px 2px rgba(97, 128, 168, 0.25);
    border-radius: 2rem;
    height: inherit;
    overflow: hidden;
    border: 1px solid #CCCCCC;
    background: #FFFFFF;
    &-child {
      height: 100%;
    }
  }

  .chat-content-child{
     .chat-content-room {
       height: 100%;
     }
     .chat-content-history {
       height: 100%;
     }
  }

</style>
