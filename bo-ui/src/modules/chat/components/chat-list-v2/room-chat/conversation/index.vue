<template>
  <div class="convestation__wrapper">
    <Header
      :conversation="conversation"
      style="min-height: 52px;"
      :customer-data="customerData"
      @onLock="(roomUid)=>$emit('handleLock',roomUid)"
      @onUnLock="(roomUid)=>$emit('onUnLock', roomUid)"
      @setReadChat="(uid)=>$emit('setReadChat',uid)"
      @setUnreadChat="(uid)=>$emit('setUnreadChat',uid)"
      @refreshChatHistory="$emit('refreshChatHistory')"
    />

    <main id="main-conversation" ref="scrollContainer" class="main__conversation" @scroll="handleScrollPagination">
      <p v-if="getLoadingHistory" class="label__date">
        Loading....
      </p>

      <div v-for="(chat,id) in conversation.chatHistory" :key="id" class="bubble__chat">
        <p v-if="!isSameDay(chat.createdAt,id)" class="label__date">
          {{ formatTimestamp(chat.createdAt) }}
        </p>
        <!-- {{ chat }} -->
        <!-- {{ showProfileCustomer(chat) }} -->

        <ChatBubble
          :conversation="chat"
          :is-admin="chat.senderUid != conversation.ownerUid"
          class="bubble__message"
          :history="conversation.chatHistory"
          :class="[{'buble__admin':chat.senderUid != conversation.ownerUid }]"
          @onDeleteMessage="(ctx)=>$emit('onDeleteMessage', ctx)"
        />
      </div>
    </main>
    <div v-if="!isScrollAtEnd" class="chevron__wrapper" @click="scrollConversation">
      <div class="arrow__scroll">
        <img :src="require(`images/icon/chevron-white.svg`)" alt="chevron" class="chevron__bottom">
      </div>
    </div>
    <ChatBox :chat="conversation" @sendMessage="handleSendMessage" @onSendAttachment="handleSendAttachment" @onLock="(roomUid)=>$emit('handleLock',roomUid)" />
  </div>
</template>

<script>
import moment from 'moment'
import { mapGetters, mapActions } from 'vuex'
import CustomerService from '../../../../../customer/services/index'
import Header from './header.vue'
import ChatBubble from './chat-bubble.vue'
import ChatBox from './chat-box/index.vue'
export default {
  components: {
    Header,
    ChatBubble,
    ChatBox
  },
  props: {
    conversation: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      Service: null,
      customerData: null,
      isGetOldConversation: false,
      isScrollAtEnd: false
    }
  },
  computed: {
    ...mapGetters({
      getFilterChatHistory: 'chat/getFilterChatHistory',
      getLoadingHistory: 'chat/getLoadingHistory'
    }),
    customerHistoryChat () {
      return this.conversation.chatHistory.filter(item => item.senderUid === this.conversation.ownerUid)
    }
  },
  watch: {
    'conversation.chatHistory': {
      handler (newMessage) {
        this.$nextTick(() => {
          if (!this.isGetOldConversation) {
            const path = this.$route.path
            if (path !== '/search-chat') {
              this.scrollConversation()
            }
          }
        })
      },
      immediate: true
    },
    'conversation.ownerUid': {
      handler (newMessage) {
        this.$nextTick(() => {
          this.getCustomeyByUid()
        })
      },
      immediate: true
    }
  },
  mounted () {
    this.Service = new CustomerService(this)
  },
  methods: {
    ...mapActions({
      changeFilterChatHistory: 'chat/changeFilterChatHistory'
    }),
    async getCustomeyByUid () {
      try {
        const customerRes = await this.Service.getCustomerById(this.conversation.ownerUid)
        const { data } = customerRes
        this.customerData = data
      } catch (error) {
        console.log('error', error)
      }
    },
    handleScrollPagination (event) {
      this.isGetOldConversation = true
      const scrollTop = event.target.scrollTop
      const scrollHeight = event.target.scrollHeight
      const containerHeight = event.target.clientHeight
      if (event.target.scrollTop === 0) {
        const { page, totalPage } = this.getFilterChatHistory

        if (!this.getLoadingHistory && page < totalPage) {
          this.changeFilterChatHistory({ page: page + 1 })
        }
      }
      const mainContainer = this.$refs.scrollContainer
      if (mainContainer.scrollHeight > mainContainer.clientHeight) {
        this.isScrollAtEnd = false
      }
      if (scrollHeight - scrollTop - containerHeight <= 150) {
        this.isScrollAtEnd = true
      } else { this.isScrollAtEnd = false }
    },
    scrollConversation () {
      const conversationWrapper = document.getElementById('main-conversation')
      if (conversationWrapper) {
        conversationWrapper.scrollTo({
          top: conversationWrapper.scrollHeight

        })
      }
    },
    showProfileCustomer (chat, id) {
      if (this.conversation.ownerUid === chat.senderUid) {
        if (this.customerHistoryChat[0].id === chat.id) {
          return true
        }
        if (id > 0) {
          if (id <= this.customerHistoryChat.length) {
            const timestamp2 = this.customerHistoryChat[id - 1].createdAt
            const moment1 = moment.unix(chat.createdAt)
            const moment2 = moment.unix(timestamp2)
            return !moment1.isSame(moment2, 'day')
            // return true
          } else { return false }
        } return true
      } else { return false }
    },
    handleSendMessage (ctx) {
      this.isGetOldConversation = false
      this.$emit('sendMessage', ctx)
    },
    handleSendAttachment (ctx) {
      this.isGetOldConversation = false
      this.$emit('onSendAttachment', ctx)
    },
    isSameDay (timestamp1, id) {
      if (id > 0) {
        const timestamp2 = this.conversation.chatHistory[id - 1].createdAt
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
    formatDate (timestamp) {
      const time = moment.unix(timestamp)
      return time.format('D MMMM YYYY')
    }

  }

}
</script>

<style lang="scss" scoped>
*{
  padding: 0;
  margin: 0;
}
.convestation__wrapper{
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  width: 100%;

}
.main__conversation{
  height: 100%;
  padding: 16px 20px;
  overflow-y: scroll;
  position: relative;
  width: 100%;

}

.main__conversation > * + *{
  margin-top: 12px;
}
.bubble__message{
  max-width: 500px;
}
.bubble__chat > * + *{
  margin-top: 12px;
}
.buble__admin{
  display: flex;
  justify-content: end;
  margin-left: auto;
  margin-right: 0;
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
.chevron__bottom{
  width:  15px;
  height: 15px;
}
.chevron__wrapper{
  position: absolute;
  bottom: 200px;
  z-index: 10;
  right: 20px;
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
