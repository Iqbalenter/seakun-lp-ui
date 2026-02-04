<template>
  <div class="search__wrapper">
    <div style="position: relative;">
      <img :src="require(`images/icon/search-chat.svg`)" alt="chat" class="search__icon">
      <input
        ref="search__message"
        v-model="keyword"
        type="text"
        class="search__message"
        placeholder="Search..."
        @keypress="handleSearch"
      >
      <!-- close btn -->
      <div class="close__icon" @click="keyword = ''">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 1.6875C4.96793 1.6875 1.6875 4.96793 1.6875 9C1.6875 13.0321 4.96793 16.3125 9 16.3125C13.0321 16.3125 16.3125 13.0321 16.3125 9C16.3125 4.96793 13.0321 1.6875 9 1.6875ZM11.6476 10.8524C11.702 10.9041 11.7456 10.9662 11.7756 11.035C11.8057 11.1038 11.8217 11.1779 11.8226 11.253C11.8236 11.3281 11.8095 11.4026 11.7812 11.4721C11.7529 11.5417 11.711 11.6048 11.6579 11.6579C11.6048 11.711 11.5417 11.7529 11.4721 11.7812C11.4026 11.8095 11.3281 11.8236 11.253 11.8226C11.1779 11.8217 11.1038 11.8057 11.035 11.7756C10.9662 11.7456 10.9041 11.702 10.8524 11.6476L9 9.79559L7.14762 11.6476C7.04127 11.7487 6.89966 11.8041 6.75298 11.8023C6.6063 11.8004 6.46616 11.7413 6.36244 11.6376C6.25871 11.5338 6.19961 11.3937 6.19773 11.247C6.19585 11.1003 6.25135 10.9587 6.35238 10.8524L8.20441 9L6.35238 7.14762C6.25135 7.04127 6.19585 6.89966 6.19773 6.75298C6.19961 6.6063 6.25871 6.46616 6.36244 6.36244C6.46616 6.25871 6.6063 6.19961 6.75298 6.19773C6.89966 6.19585 7.04127 6.25135 7.14762 6.35238L9 8.20441L10.8524 6.35238C10.9587 6.25135 11.1003 6.19585 11.247 6.19773C11.3937 6.19961 11.5338 6.25871 11.6376 6.36244C11.7413 6.46616 11.8004 6.6063 11.8023 6.75298C11.8041 6.89966 11.7487 7.04127 11.6476 7.14762L9.79559 9L11.6476 10.8524Z" fill="#F03B71" />
        </svg>
      </div>
    </div>
    <div v-if="getIsFetchingSearchMessage " class="shimmer__wrapper">
      <div class="shimmer" style="width: 30px; height: 19px;" />
      <div class="shimmer" style="width: 50px; height: 19px;" />
      <div class="shimmer" style="width: 50px; height: 19px;" />
      <div class="shimmer" style="width: 30px; height: 19px;" />
    </div>
    <div v-else>
      <div class="result__wrapper">
        <div v-if="isFetch">
          <p v-if="messageList && messageList.length > 0" class="text__result">
            {{ searchIndex }} of  matches {{ messageList.length }}
          </p>
          <p v-else class="text__result">
            Not found
          </p>
        </div>

        <div class="chevron chevron__next" :class="{'disabled__chevron' :isDisabledPrevBtn}">
          <img :src="require(`images/icon/chevron-white.svg`)" alt="chevron" @click="onClickPrev">
        </div>
        <div class="chevron chevron__prev" :class="{'disabled__chevron':isDisabledNextBtn}">
          <img :src="require(`images/icon/chevron-white.svg`)" alt="chevron" @click="onClickNext">
        </div>

        <button class="done__btn " @click="$emit('onClose')">
          Done
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters, mapMutations } from 'vuex'
export default {
  data () {
    return {
      keyword: '',
      searchIndex: 0,
      isFetch: false
    }
  },
  computed: {
    ...mapGetters({
      getLoadingHistory: 'chat/getLoadingHistory',
      messageList: 'chat/getSearchMessageList',
      getConversation: 'chat/getConversationData',
      getFilterChatHistory: 'chat/getFilterChatHistory',
      getFilterSpesificChat: 'chat/getFilterSpesificChat',
      getSearchMessageKeyword: 'chat/getSearchMessageKeyword',
      getIsFetchingSearchMessage: 'chat/getIsFetchingSearchMessage'
    }),
    isDisabledPrevBtn () {
      const currentIdx = this.searchIndex
      const total = this.messageList.length
      return currentIdx === total || !total
    },
    isDisabledNextBtn () {
      const currentIdx = this.searchIndex
      const total = this.messageList.length
      return currentIdx <= 1 || !total
    },
    isAllHistory () {
      const { page, totalPage } = this.getFilterChatHistory
      return page === totalPage
    }

  },
  watch: {
    'getConversation.uid': {
      handler () {
        const path = this.$route.path

        if (path.includes('/search-chat') && this.getFilterSpesificChat.type === 'message') {
          this.getMessageFromSearchPage()
        }
      },
      immediate: true
    }
  },
  mounted () {
    window.addEventListener('keydown', this.handleEscKey)
    if (this.$refs.search__message) {
      this.$refs.search__message.focus()
    }
    // const path = this.$route.path
    // console.log('run')
    // console.log('path', path)
    // console.log('this.getFilterSpesificChat.type ', this.getFilterSpesificChat.type)
    // if (path === '/search-chat' && this.getFilterSpesificChat.type === 'message') {
    //   console.log('true')
    //   this.getMessageFromSearchPage()
    // }
  },
  beforeDestroy () {
    window.removeEventListener('keydown', this.handleEscKey)
    this.searchIndex = 0
    this.keyword = ''
    this.resetSearchList()
  },
  methods: {
    ...mapMutations({
      resetSearchList: 'chat/RESET_SEARCH_MESSAGE_LIST',
      SET_IS_FETCHING_SEARCH_MESSAGE: 'chat/SET_IS_FETCHING_SEARCH_MESSAGE'
    }),
    ...mapActions({
      changeFilterChatHistory: 'chat/changeFilterChatHistory',
      searchMessage: 'chat/fetchSearchMessage'

    }),
    async onClickPrev () {
      try {
        const currentIdx = this.searchIndex
        const total = this.messageList.length

        if (currentIdx < total) {
          const idx = currentIdx

          const findUid = this.getConversation.chatHistory.find(item => item.uid === this.messageList[idx].uid)

          if (findUid) {
            this.scrollTo(findUid.id)
          } else {
            const idx = this.searchIndex
            const cardUid = this.messageList[idx].uid
            const firstCard = await this.findMessageInHistory(cardUid)
            this.scrollTo(firstCard.id)
          }
          this.searchIndex = this.searchIndex + 1
        }
      } catch (error) {

      }
    },
    handleEscKey (event) {
      if (event.key === 'Escape') {
        this.$emit('onClose')
      }
    },
    onClickNext () {
      const currentIdx = this.searchIndex

      if (currentIdx > 1) {
        this.searchIndex = this.searchIndex - 1
        const idx = this.searchIndex - 1
        const findUid = this.getConversation.chatHistory.find(item => item.uid === this.messageList[idx].uid)
        if (findUid) {
          this.scrollTo(findUid.id)
        }
      }
    },
    async handleSearch (e) {
      try {
        if (e.key === 'Enter' && this.keyword) {
          this.isFetch = true
          this.searchIndex = 0
          const payload = {
            keyword: this.keyword,
            roomUid: this.getConversation.uid
          }
          this.searchMessage(payload)
          while (this.getLoadingHistory) {
            await new Promise(resolve => setTimeout(resolve, 100))
          }

          if (this.messageList.length > 0) {
            const cardUid = this.messageList[0].uid
            const findId = this.getConversation.chatHistory.find(item => item.uid === cardUid)

            if (findId) {
              this.scrollTo(findId.id)
            } else {
              const cardUid = this.messageList[0].uid
              const firstCard = await this.findMessageInHistory(cardUid)

              this.scrollTo(firstCard.id)
            }
          }
        }
      } catch (error) {
        console.log('search:', error)
      }
    },
    scrollTo (id) {
      this.$nextTick(() => {
        const container = document.getElementById('main-conversation')
        const scrollToBubble = document.getElementById(`card-${id}`)

        scrollToBubble.classList.add('layer__animation')
        const elementTop = scrollToBubble.offsetTop
        const scrollPosition = elementTop - 200

        container.scrollTo({
          top: scrollPosition,
          behavior: 'smooth'
        })
        setTimeout(() => {
          scrollToBubble.classList.remove('layer__animation')
        }, 3000)
      })
    },

    async findMessageInHistory (cardId) {
      let foundObject = null
      let totalPage = this.getFilterChatHistory.totalPage
      let page = this.getFilterChatHistory.page

      while (!foundObject && page < totalPage) {
        await this.changeFilterChatHistory({ page: page + 1 })
        while (this.getLoadingHistory) {
          await new Promise(resolve => setTimeout(resolve, 300))
        }

        totalPage = this.getFilterChatHistory.totalPage
        page = this.getFilterChatHistory.page
        foundObject = this.getConversation.chatHistory.find(item => item.uid === cardId)
      }
      return foundObject
    },
    async getMessageFromSearchPage () {
      if (this.getSearchMessageKeyword) {
        this.isFetch = true
        this.searchIndex = 0
        this.keyword = this.getSearchMessageKeyword
        const payload = {
          keyword: this.keyword,
          roomUid: this.getConversation.uid
        }
        this.searchMessage(payload)
        while (this.getLoadingHistory) {
          await new Promise(resolve => setTimeout(resolve, 100))
        }

        if (this.messageList.length > 0) {
          const cardUid = this.messageList[0].uid
          const findId = this.getConversation.chatHistory.find(item => item.uid === cardUid)

          if (findId) {
            this.scrollTo(findId.id)
          } else {
            const cardUid = this.messageList[0].uid
            const firstCard = await this.findMessageInHistory(cardUid)

            this.scrollTo(firstCard.id)
          }
        }
      }
    }

  }

}
</script>

<style lang="scss" scoped>
*{
    padding: 0;
    margin: 0;
}
.search__wrapper{
    display: flex;
    align-items: center;
    gap: 10px;
    position:  absolute;
    background-color: #BCF3E8;
    padding: 8px 12px;
    border-radius: 6px;
    top: calc(100% + 50px);
    right: 50%;
    transform: translateX(50%);
    z-index: 99;

}
.search__message{
    background-color: #ffff;
    min-width: 424px;
    height: 30px;
    border: 1px solid #C5E4DF;
    border-radius: 6px;
    font-size: 14px;
    color: #474747;
    outline: 2px solid transparent;
    padding-left: 32px;
}
.search__icon{
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    left: 12px;

}
.close__icon{
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    right: 13px;
    cursor: pointer;
    padding-bottom: 4px;
}
.result__wrapper{
  width: max-content;
  display: flex;
  align-items: center;
  gap: 10px;
}
.chevron{
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #139B7E;
  border-radius: 6px;
  width: 25px;
  height: 25px;
  cursor: pointer;
  box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);

}
.chevron__next{
  rotate: -90deg;
}
.chevron__prev{
  rotate: 90deg;
}
.text__result{
  padding-left: 10px;
  font-size: 12px;
  font-weight: 500;
}
.chevron--disabled{
  cursor: not-allowed !important;
  opacity: 50%;
}
.done__btn{
  border: none;
  background-color: #08A081;
  color: #ffff;
  padding: 5px 14px;
  border-radius: 6px;
  font-size: 12px;
}
.disabled__chevron{
  background-color: #9CA0A7 !important;
  cursor: not-allowed !important;
}
.shimmer__wrapper{
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
