<template>
  <div id="container-chat-history" class="chat-content-list" @scroll="handleScroll">
    <div v-for="(item,name) in chatUser.chatHistory" :key="name" class="chat-content-item">
      <MessageItem :message="item.message" :chat="item" :is-admin="item.isEmployee == 1" :time="item.createdAt" />
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import MessageItem from './message-item.vue'
// import MessageItemFile from './message-file.vue'
// import MessageItemImage from './message-image.vue'
export default {
  name: 'ChatHistoryList',
  components: {
    MessageItem
    // MessageItemFile,
    // MessageItemImage
  },
  props: {
    chatUser: {
      type: Object,
      default: () => ({})
    }
  },
  computed: {
    ...mapGetters({
      getFilterChatHistory: 'chat/getFilterChatHistory'
    })
  },
  watch: {
    chatUser (oldChatUser, newChatUser) {
      this.scrollToEnd()
    }
  },
  mounted () {
    this.scrollToEnd()
  },
  methods: {
    ...mapActions({
      changeFilterChatHistory: 'chat/changeFilterChatHistory'
    }),
    checkIsAdmin (senderUid) {
      return senderUid === this.$cookies.get('uid')
    },
    scrollToEnd () {
      setTimeout(function () {
        const container = this.$el.querySelector('.chat-content-item:last-child')
        if (container) {
          container.scrollIntoView({
            behavior: 'instant',
            block: 'end',
            inline: 'end'
          })
        }
      }.bind(this), 200)
    },
    handleScroll (el) {
      if (el.target.scrollTop <= 0) {
        const { totalPage, page } = this.getFilterChatHistory
        if (page < totalPage) {
          this.changeFilterChatHistory({ page: page + 1 })
        }
      }
    }
  }

}
</script>

  <style lang="scss" scopde>
  .chat-content-list{
      background: #FFFFFF;
      flex: 1;
      overflow: auto;
      padding: 24px 15px 0px 15px;
  }
  </style>
