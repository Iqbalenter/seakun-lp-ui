<template>
  <div v-if="chatRoomDetail" id="main-conversation" class="main__conversation" @scroll="handleScrollPagination">
    <main ref="scrollContainer" class="bubble__wrapper">
      <p v-if="getLoadingHistory" class="label__date">
        Loading....
      </p>

      <div v-for="(chat,id) in chatHistory" :key="id" class="bubble__chat">
        <p v-if="!isSameDay(chat.createdAt,id)" class="label__date">
          {{ formatTimestamp(chat.createdAt) }}
        </p>
        <ChatBubble
          :conversation="chat"
          :is-admin="chat.senderUid != chatRoomDetail.ownerUid"
          class="bubble__message"
          :history="chatHistory"
          :class="[{'buble__admin':chat.senderUid != chatRoomDetail.ownerUid }]"
          @onDeleteMessage="(ctx)=>$emit('onDeleteMessage', ctx)"
        />
      </div>
    </main>
    <div v-if="!isScrollAtEnd" class="chevron__wrapper" @click="scrollConversation">
      <div class="arrow__scroll">
        <img :src="require(`images/icon/chevron-white.svg`)" alt="chevron" class="chevron__bottom">
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import moment from 'moment'
import ChatBubble from './chat-bubble.vue'

export default {
  components: {
    ChatBubble
  },
  data () {
    return {
      isScrollAtEnd: true,
      isScrollToTop: false
    }
  },
  computed: {
    ...mapGetters({
      chatHistory: 'chatWidget/getChatHistory',
      chatRoomDetail: 'chatWidget/getChatRoomDetail',
      getLoadingHistory: 'chatWidget/getIsFechingChatHistory',
      getFilterChatHistory: 'chatWidget/getFilterChatHistory'
    })
  },
  watch: {

    chatHistory: {
      handler (newVal) {
        if (newVal) {
          this.$nextTick(() => {
            if (!this.isScrollToTop) {
              this.scrollConversation()
            }
          })
        }
      }
    }
  },
  mounted () {
    this.scrollConversation()
  },
  methods: {
    ...mapActions({
      changeFilterChatHistory: 'chatWidget/changeFilterChatHistory'
    }),
    handleScrollPagination (event) {
      const scrollTop = event.target.scrollTop
      const scrollHeight = event.target.scrollHeight
      const containerHeight = event.target.clientHeight

      if (event.target.scrollTop === 0) {
        const { page, numOfPages } = this.getFilterChatHistory

        if (!this.getLoadingHistory && page < numOfPages) {
          this.isScrollToTop = true
          this.changeFilterChatHistory({ page: page + 1 })
        }
      }
      const mainContainer = this.$refs.scrollContainer
      if (mainContainer.scrollHeight > mainContainer.clientHeight) {
        this.isScrollAtEnd = false
      }
      if (scrollHeight - scrollTop - containerHeight <= 150) {
        this.isScrollAtEnd = true
        this.isScrollToTop = false
      } else { this.isScrollAtEnd = false }
    },
    isSameDay (timestamp1, id) {
      if (id > 0) {
        const timestamp2 = this.chatHistory[id - 1].createdAt
        const moment1 = moment.unix(timestamp1)
        const moment2 = moment.unix(timestamp2)
        return moment1.isSame(moment2, 'day')
      } else { return false }
    },
    formatTimestamp (timestamp) {
      const now = moment()
      const time = moment.unix(timestamp)

      if (time.isSame(now, 'day')) {
        return `Hari ini, ${this.formatDate(timestamp)}`
      }

      if (time.isSame(now.clone().subtract(1, 'day'), 'day')) {
        return `Kemarin, ${this.formatDate(timestamp)}`
      }

      const diffDays = now.diff(time, 'days')

      if (diffDays < 7) {
        return `${diffDays} hari yang lalu`
      } else if (now.year() === time.year()) {
        return time.format('D MMMM')
      } else {
        return time.format('D MMMM YYYY')
      }
    },
    scrollConversation () {
      const conversationWrapper = document.getElementById('main-conversation')

      if (conversationWrapper) {
        this.$nextTick(() => {
          conversationWrapper.scrollTo({
            top: conversationWrapper.scrollHeight
          })
        })
      }
    },
    formatDate (timestamp) {
      const time = moment.unix(timestamp)
      return time.format('D MMMM YYYY')
    }
  }
}
</script>

<style lang="scss" scoped>
.main__conversation{
  width: 100%;
  max-height: calc(100vh - 250px);
  flex-shrink: 1;
  overflow-y: scroll;

}
.bubble__wrapper{
  position: relative;

  padding: 16px 20px;

}
.bubble__wrapper > * + *{
  margin-top: 12px;
}
.label__date{
  background-color: #F1F8F6;
  color: #66738F;
  font-size: 12px;
  padding: 4px 8px;
  width: max-content;
  margin: 0 auto;
  border-radius: 4px;
}
.bubble__chat > * + *{
  margin-top: 12px;
}
.bubble__message{
  max-width: 86%;
}
.buble__admin{
  display: flex;
  justify-content: end;
  margin-left: auto;
  margin-right: 0;
}
.chevron__wrapper{
  position: absolute;
  bottom: 200px;
  z-index: 10;
  right: 20px;
 }
.chevron__bottom{
  width:  15px;
  height: 15px;
}
.arrow__scroll{
  background-color: rgba($color: #000000, $alpha: .7);
  border-radius: 100%;
  width: 30px;
  height: 30px;
  display: flex;
  justify-content: center;
  align-items: center;
  rotate: 180deg;
  cursor: pointer;
}
</style>
