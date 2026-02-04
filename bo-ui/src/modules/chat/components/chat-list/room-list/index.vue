<template>
  <div class="chat-user-content">
    <Row>
      <Column>
        <div class="color-green d-flex  align-items-center">
          <img class="chat-icon" :src="require(`images/icon/chat.svg`)">
          <p class="text h3 font-weight-light">
            Chat Admin
          </p>
        </div>
      </Column>
    </Row>
    <Row>
      <Column><Header @onSearchRoom="onSearchRoom" /> </Column>
    </Row>
    <div v-if="getLoadingChatLoading && chatRooms.length === 0" class="chat-user-list">
      <RoomItemLoading />
    </div>
    <div v-else ref="roomListContainer" class="chat-user-list" @scroll="handleScroll">
      <RoomItem
        v-for="(item,index) in chatRooms"
        :key="index"
        :chat-user="item"
        @click="(uid) => setSelectedChatRoom(uid)"
      />
    </div>
  </div>
</template>

<script>
import {
  Row,
  Column
} from 'components/grid/'
import { mapActions, mapGetters } from 'vuex'
import Header from './header.vue'
import RoomItem from './room-item.vue'
import RoomItemLoading from './room-item-loading.vue'

export default {
  name: 'ChatList',
  components: {
    Row,
    Column,
    Header,
    RoomItem,
    RoomItemLoading
  },
  props: {
    chatRooms: {
      type: Array,
      default: () => ([])
    }
  },
  data () {
    return {
      roomHeight: 0
    }
  },
  computed: {
    ...mapGetters({
      getFilterChatRoom: 'chat/getFilterChatRoom',
      getLoadingChatLoading: 'chat/getLoadingChatLoading'
    })
  },
  methods: {
    ...mapActions({
      setSelectedChatRoom: 'chat/setSelectedChatRoom',
      changeFilterChatRoom: 'chat/changeFilterChatRoom'
    }),
    onSearchRoom (search) {
      this.changeFilterChatRoom({ keyword: search })
    },
    async handleScroll () {
      const { page, totalPage } = this.getFilterChatRoom
      const scrollableDiv = this.$refs.roomListContainer
      if (scrollableDiv.scrollTop + scrollableDiv.clientHeight >= scrollableDiv.scrollHeight - 1 && !this.getLoadingChatLoading) {
        if (page < totalPage) {
          await this.changeFilterChatRoom({ page: page + 1 })
        }
      }
    }
  }
}
</script>

<style lang="scss" scoped>
    .chat-icon {
            width: 1.5rem;
            margin-right: 1rem;
    }

    .chat-user-content {
          padding: 24px 0px 24px 28px;
          height: 80%;

    }
    .chat-user-list {
      display: block !important;
      height: 80%;
      position: absolute;
      overflow-y: auto;
      width: 90%;
    }
</style>
