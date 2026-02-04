<template>
  <div class="wrapper__chat__list">
    <header class="header__chat__list">
      <div class="filter__wrapper">
        <div class="flex__center">
          <img :src="require(`images/icon/chat-green.svg`)" alt="chat">
          <p class="text__title">
            Chat Admin
          </p>
        </div>
        <div class="action__header">
          <IconRefresh v-if="!currentPage.includes('search-chat')" color="#08A081" @click="onRefresh" />

          <div v-if="!isSearch" class="filter" @click="handleSort">
            <!-- <FilterChat /> -->
            <p>{{ isLatest ? "Terbaru" : 'Terlama' }}</p>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.3081 7.12128L7.40807 12.0359C7.34974 12.0942 7.28655 12.1356 7.21849 12.1601C7.15043 12.1846 7.07752 12.1967 6.99974 12.1963C6.92196 12.1963 6.84905 12.184 6.78099 12.1595C6.71293 12.135 6.64974 12.0938 6.59141 12.0359L1.67682 7.12128C1.54071 6.98517 1.47266 6.81503 1.47266 6.61086C1.47266 6.4067 1.54557 6.2317 1.69141 6.08586C1.83724 5.94003 2.00738 5.86711 2.20182 5.86711C2.39627 5.86711 2.56641 5.94003 2.71224 6.08586L6.99974 10.3734L11.2872 6.08586C11.4234 5.94975 11.5912 5.8817 11.7907 5.8817C11.9902 5.8817 12.1626 5.95461 12.3081 6.10045C12.4539 6.24628 12.5268 6.41642 12.5268 6.61086C12.5268 6.80531 12.4539 6.97545 12.3081 7.12128Z" fill="#08A081" />
            </svg>
          </div>
        </div>
      </div>

      <main v-if="isSearch" class="search__filter">
        <div class="search__chat">
          <img :src="require(`images/icon/search-chat.svg`)" alt="chat" class="search__icon">
          <input v-model="searchParams.keyword" type="text" class="input__search" :placeholder="searchPlaceholder" @keypress="handleSearch">
        </div>
        <div class="search__option__wrapper">
          <div v-if="isShowModalType" class="modal__type">
            <ModalSearchType v-for="(item,id) in typeOption" :key="id" :item="item" :selected="searchParams.type" @onSelectType="handleSelectedType" />
          </div>
          <img :src="require(`images/icon/chevron.svg`)" alt="chevron" class="search__type__btn" :class="[{'rotate--180': !isShowModalType}]" @click="isShowModalType = !isShowModalType">
        </div>
      </main>
    </header>
    <div v-if="getChatLoading && list.length == 0" class="card__list__wrapper">
      <CardShimmer v-for="item in 3" :key="item" />
    </div>
    <div v-else ref="roomListContainer" class="card__list__wrapper" @scroll="handleScroll">
      <ChatCard v-for="(chat,id) in list" :key="id" :chat="chat" @onClick="onSelectRoom" @onUnLock="setUnlocked" />
      <template v-if="getChatLoading">
        <CardShimmer v-for="(_, index) in 3" :key="`shimmer-${index}`" />
      </template>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters, mapMutations } from 'vuex'
import emitSocket from 'helper/ws/socketMiddleware'
import IconRefresh from 'components/icon/refresh.vue'
import ChatCard from './chat-card.vue'
import ModalSearchType from './modal-search-type.vue'
import CardShimmer from './card-shimmer.vue'
export default {
  components: {
    ChatCard,
    ModalSearchType,
    CardShimmer,
    IconRefresh
  },
  props: {
    list: {
      type: Array,
      default: () => []
    },
    isSearch: {
      type: Boolean,
      default: false
    }

  },
  data () {
    return {
      roomHeight: 0,
      isLatest: true,
      currentPage: '',
      searchPlaceholder: 'Search chat...',
      typeOption: [
        {
          name: 'Chat',
          value: 'message',
          placeholder: 'Search chat...'
        },
        {
          name: 'Customer',
          value: 'customer',
          placeholder: 'Search name, phone number, email...'
        },
        {
          name: 'Order Number',
          value: 'order',
          placeholder: 'Search order number...'
        }
      ],
      isShowModalType: false,
      searchParams: {
        keyword: '',
        type: 'customer'
      }
    }
  },
  computed: {
    ...mapGetters({
      getFilterChatRoom: 'chat/getFilterChatRoom',
      getLoadingChatLoading: 'chat/getLoadingChatLoading',
      getFilterSpesificChat: 'chat/getFilterSpesificChat',
      getLoadingHistory: 'chat/getLoadingHistory',
      getConversation: 'chat/getConversationData',
      getFilterChatHistory: 'chat/getFilterChatHistory',
      getChatLoading: 'chat/getLoadingChatLoading',
      getSelectedChatUid: 'chat/getSelectedChatUid'
    })
  },
  beforeMount () {
    this.resetSelectedChatUid()
    this.currentPage = this.$route.path
  },
  methods: {
    ...mapMutations({
      resetChat: 'chat/RESET_CHAT',
      saveKeyword: 'chat/SET_SEARCH_MESSAGE_KEYWORD',
      resetSelectedChatUid: 'chat/RESET_SELECTED_CHAT_UID',
      resetChatData: 'chat/RESET_CHAT'
    }),
    ...mapActions({
      setSelectedChatRoom: 'chat/setSelectedChatRoom',
      changeFilterChatRoom: 'chat/changeFilterChatRoom',
      changeSpecificFilterRoom: 'chat/changeSpecificFilterRoom',
      changeFilterChatHistory: 'chat/changeFilterChatHistory'

    }),
    onSelectRoom (chat) {
      try {
        const path = this.$route.path
        if (path.includes('search-chat') && this.searchParams.type === 'message') {
          this.setSelectedChatRoom(chat)
          this.saveKeyword(this.searchParams.keyword)
        } else {
          this.setSelectedChatRoom(chat)
        }
      } catch (error) {
        console.error('error:', error)
      }
    },
    async handleSearch (e) {
      try {
        if (e.key === 'Enter' && !e.shiftKey && this.searchParams.keyword && !this.getLoadingChatLoading) {
          await this.changeSpecificFilterRoom(this.searchParams)
        }
      } catch (error) {
        console.error('search:', error)
      }
    },
    async handleSort () {
      this.resetSelectedChatUid()
      const path = this.$route.path
      this.resetChat()
      const spesificRoom = ['unread-only', 'locked-only', 'locked-by-me']
      if (spesificRoom.some(room => path.includes(room))) {
        if (this.isLatest) {
          await this.changeSpecificFilterRoom({ offset: 0, order: 'ASC' })
        } else { await this.changeSpecificFilterRoom({ offset: 0, order: 'DESC' }) }
      } else if (path.includes('/chat')) {
        if (this.isLatest) {
          await this.changeFilterChatRoom({ offset: 0, order: 'ASC' })
        } else {
          await this.changeFilterChatRoom({ offset: 0, order: 'DESC' })
        }
      }
      this.isLatest = !this.isLatest
    },
    async handleScroll () {
      const path = this.$route.path
      const scrollableDiv = this.$refs.roomListContainer
      const spesificRoom = ['unread-only', 'locked-only', 'locked-by-me']
      if (spesificRoom.some(room => path.includes(room))) {
        const { offset, numOfResults } = this.getFilterSpesificChat
        if (this.list.length < numOfResults && offset < numOfResults && !this.getLoadingChatLoading) {
          const remainingOffset = numOfResults - offset
          if (scrollableDiv.scrollTop + scrollableDiv.clientHeight >= scrollableDiv.scrollHeight - 1) {
            if (remainingOffset >= 10) {
              await this.changeSpecificFilterRoom({ offset: offset + 10 })
            } else { await this.changeSpecificFilterRoom({ offset: offset + remainingOffset }) }
          }
        }
      } else {
        const { offset, numOfResults } = this.getFilterChatRoom

        const remainingOffset = numOfResults - offset
        if (this.list.length < numOfResults && offset < numOfResults && !this.getLoadingChatLoading) {
          if (scrollableDiv.scrollTop + scrollableDiv.clientHeight >= scrollableDiv.scrollHeight - 1) {
            if (remainingOffset >= 10) {
              await this.changeFilterChatRoom({ offset: offset + 10 })
            } else { await this.changeFilterChatRoom({ offset: offset + remainingOffset }) }
          }
        }
      }
    },
    handleSelectedType (item) {
      this.isShowModalType = false
      this.searchPlaceholder = item.placeholder
      this.searchParams.type = item.value
    },

    getOldHistory (callback) {
      const condition = true
      const interval = setInterval(() => {
        if (!condition) {
          clearInterval(interval)
          callback()
        }
      }, 500)
    },
    scrollToBubbleMessage (id) {
      const container = document.getElementById('main-conversation')
      const scrollToBubble = document.getElementById(`card-${id}`)

      scrollToBubble.classList.add('animation--ping')
      const elementTop = scrollToBubble.offsetTop
      const scrollPosition = elementTop - 350
      container.scrollTo({
        top: scrollPosition
      })
      setTimeout(() => {
        scrollToBubble.classList.remove('animation--ping')
      }, 5000)
    },
    async findMessageInHistory () {
      let listHistory

      let foundObject = null
      let totalPage = this.getFilterChatHistory.totalPage
      let page = this.getFilterChatHistory.page

      while (!foundObject && page < totalPage) {
        await this.changeFilterChatHistory({ page: page + 1 })
        while (this.getLoadingHistory) {
          await new Promise(resolve => setTimeout(resolve, 100))
        }
        listHistory = this.getConversation.chatHistory
        const message = this.searchParams.keyword
        foundObject = listHistory.find(obj => obj.message === message)
        totalPage = this.getFilterChatHistory.totalPage
        page = this.getFilterChatHistory.page
      }

      return foundObject
    },
    waitAndScroll (callback, id) {
      const interval = setInterval(() => {
        if (!this.getLoadingHistory) {
          clearInterval(interval)
          callback(id)
        }
      }, 500)
    },
    setUnlocked (roomUid) {
      this.$adminSocket.emit('unlock_room', roomUid, () => {})
    },
    onRefresh () {
      this.resetChatData()
      this.$emit('refresh')
    }

  }
}
</script>

<style lang="scss" scoped>
*{
    margin: 0px;
    padding: 0px;
}
.wrapper__chat__list{
    width: 100%;
    border-right: 1px solid #DCEEEA;
    background-color: #ffff;
    border-radius: 15px;

}
.header__chat__list{
  border-radius: 15px;

}
.filter__wrapper{
    height: 52px !important;
    background-color: #EBFEFA;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top-left-radius: 15px;

}
.flex__center{
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 0 20px;

}
.text__title{
    font-size: 18px;
    color:#2D2D2D;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.filter{
  position: relative;
    font-size: 14px;
    color: #08A081;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
    padding-right: 20px;
}
.input__search{
    outline: 2px solid transparent;
    border: 1px solid #C5E4DF;

    border-radius: 6px;
    height: 38px;
    width: 100%;
    padding-left: 36px;
    font-size: 12px;

}
.search__filter{
  display: flex;
  margin: 12px 20px;
  gap: 12px;
}
.search__option__wrapper{
  border: 1px solid #C5E4DF;
  border-radius: 8px;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  width: max-content;
  height: max-content;
  z-index: 99;
}
.search__chat{
    position: relative;

    width: 100%;
}
.search__type__btn{
  cursor: pointer;
  padding: 11px 10px;
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}
.search__icon{
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
}
.modal__type{
  position: absolute;
  top: calc( 100% + 11px) ;
  background-color: white;
  box-shadow: 0 14px 23px rgba(28, 37, 44, 0.08);
}
.card__list__wrapper{
  padding-top: 1rem !important;
  padding: 0 20px 20px;
  overflow-y: scroll;
  width: 340px;
  height: calc(100% - 66px);
}
.card__list__wrapper  > * + *{
  margin-top: 12px;
}

.animation--ping{
  animation: ping 2s infinite;
 }
 .action__header{
  display: flex;
  align-items: center;
  gap: 12px;
 }
.refresh__btn {
  margin: 0;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: middle;
  transition: transform 500ms cubic-bezier(0.4, 0, 0.2, 1);
  transform-origin: center center;
  height: 16px;
  width: 16px;
}
.rotate--180 {
  transform: rotate(180deg);
}

 @keyframes ping {
   0%, 100% {
     opacity: 1;
   }
   50% {
     opacity: .7;
   }
 }
</style>
