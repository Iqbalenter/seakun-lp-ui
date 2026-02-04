<template>
  <div class="header__wrapper">
    <ModalEditCustomer v-if="isShowModalEditCustomer" :customer-uid="conversation.ownerUid" @onClose="isShowModalEditCustomer = false" />
    <div class="header__name">
      <p>{{ conversation.ownerName }}</p>
      <img :src="require(`images/icon/edit-name.svg`)" alt="edit" class="cursor--pointer" @click="isShowModalEditCustomer = !isShowModalEditCustomer">
      <div class="order__list" @click=" isLoading ? null : goToSearchList()">
        Order List
      </div>
      <div class="ml-2">
        <IconRefresh color="#08A081" @click="$emit('refreshChatHistory')" />
      </div>
    </div>

    <div class="header__option">
      <div v-if="conversation.isLocked == 1" class="header__locked">
        <img :src="require(`images/icon/lock.svg`)" alt="lock">
        <p>Locked by {{ lockedByName }}</p>
      </div>
      <!-- Toggle Button -->

      <label v-if="isUnlocked || isLockedByMe" class="switch ">
        <input type="checkbox" :checked="checkIsLocked || isLockedByMe" :disabled="checkIsLocked && !isLockedByMe" @click="handleSetLock">
        <span class="slider round " :class="[checkIsLocked && !isLockedByMe ? 'cursor--not-allowed' : 'cursor--pointer']" />
      </label>
      <div v-if="isUnlocked || isLockedByMe" class="read__toggle" @click="handleToggleRead">
        <img :src="require(`images/icon/${isUnread ? 'read' :'unread'}.svg`)" alt="chat" class="toggle">
        <p>{{ isUnread ? 'Mark as Read' :'Mark as Unread' }}</p>
      </div>
      <img :src="require(`images/icon/search-chat.svg`)" alt="chat" class="search__icon cursor--pointer" @click="isShowSearchInput = !isShowSearchInput">
      <SearchMessage v-if="isShowSearchInput" @onClose="isShowSearchInput = false" />
    </div>
  </div>
</template>

<script>
import { mapMutations, mapGetters } from 'vuex'
import IconRefresh from 'components/icon/refresh.vue'
import CustomerService from '../../../../../customer/services/index'
import SearchMessage from './search-message.vue'
import ModalEditCustomer from './modal-edit-customer.vue'
export default {
  components: {
    SearchMessage,
    ModalEditCustomer,
    IconRefresh
  },
  props: {
    conversation: {
      type: Object,
      default: () => {}
    },
    customerData: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      CustomerService,
      isLoading: false,
      isLocked: false,
      isShowSearchInput: false,
      isShowModalEditCustomer: false

    }
  },

  computed: {
    ...mapGetters({
      isUnlocked: 'chat/getConversationIsUnLocked',
      isLockedByMe: 'chat/getConversationIsLockedByMe',
      lockedByName: 'chat/getConversationLockedByName',
      getFilterSpesificChat: 'chat/getFilterSpesificChat'
    }),
    adminUid () {
      return this.$cookies.get('uid')
    },
    checkIsLocked () {
      const { conversation } = this
      if (conversation.isLocked === 1) {
        return conversation.lockedByUid !== this.$cookies.get('uid')
      }
      return false
    },
    isUnread () {
      const { conversation } = this
      return conversation.unread > 0
    }
  },
  watch: {
    conversation: {
      handler () {
        this.handleConversationStatus()
      },
      immediate: true
    }
  },
  created () {
    this.CustomerService = new CustomerService(this)
  },
  mounted () {
    const path = this.$route.path
    if (path.includes('/search-chat') && this.getFilterSpesificChat.type === 'message') {
      this.isShowSearchInput = true
    }
  },
  methods: {
    ...mapMutations({
      SET_CONVERSATION_IS_LOCKED_BY_ME: 'chat/SET_CONVERSATION_IS_LOCKED_BY_ME',
      SET_CONVERSATION_IS_UN_LOCKED: 'chat/SET_CONVERSATION_IS_UN_LOCKED',
      SET_CONVESATION_LOCKED_BY_NAME: 'chat/SET_CONVESATION_LOCKED_BY_NAME'
    }),
    handleLock (uid) {
      this.$emit('onLock', uid)
    },
    handleUnlock (uid) {
      this.$emit('onUnLock', uid)
    },
    handleSetLock () {
      const { conversation } = this
      if (this.isUnlocked) {
        this.handleLock(conversation.uid)
      } else if (this.isLockedByMe) {
        this.handleUnlock(conversation.uid)
      }
    },
    handleConversationStatus () {
      const { conversation } = this
      this.SET_CONVERSATION_IS_UN_LOCKED(conversation.isLocked === 0)
      this.SET_CONVERSATION_IS_LOCKED_BY_ME(conversation.isLocked === 1 && conversation.lockedByUid === this.$cookies.get('uid'))
      if (conversation.isLocked === 1) {
        this.SET_CONVESATION_LOCKED_BY_NAME(conversation.lockedByName)
      }
    },
    handleToggleRead () {
      const { conversation } = this
      const adminUid = conversation.uid
      if (this.isUnlocked) {
        this.handleLock(adminUid)
      }
      if (this.isUnread) {
        this.$emit('setReadChat', conversation)
      } else { this.$emit('setUnreadChat', conversation) }
    },
    async goToSearchList () {
      this.isLoading = true
      const id = this.conversation.ownerUid
      try {
        const customerRes = await this.CustomerService.getCustomerById(id)

        const { email } = customerRes.data.data
        const route = { path: '/order', query: { search: email } }
        const url = this.$router.resolve(route).href
        window.open(url, '_blank')
      } catch (error) {
        console.error(error)
      }
      this.isLoading = false
    }
  }
}
</script>

<style lang="scss" scoped>
*{
  padding: 0;
  margin: 0;
}
.header__wrapper{
  position: relative;
  background-color: #BCF3E8;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  padding: 0 20px;
  border-radius: 0 15px 0 0;
}
.header__name{
  display: flex;
  font-size: 16px;
  font-weight: 500;
  gap: 6px;
}
.header__option{
  display: flex;
  align-items: center;
  gap: 12px;

}

.header__locked{
  display: flex;
  align-items: center;
  gap: 4px;
  color: #08A081;
  font-size: 12px;
  font-weight: 500;
}

.search__icon{
  margin-left: 8px;
}

/* Toggle Button */
.switch {
  position: relative;
  display: inline-block;
  width: 46px;
  height: 24px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  -webkit-transition: .4s;
  transition: .4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 21px;
  width: 21px;
  left: 2px;
  bottom: 2px;
  background-color: white;
  -webkit-transition: .4s;
  transition: .4s;
}

input:checked + .slider {
  background-color: #FF6E79;
}

input:focus + .slider {
  box-shadow: 0 0 1px #FF6E79;
}

input:checked + .slider:before {
  -webkit-transform: translateX(22px);
  -ms-transform: translateX(22px);
  transform: translateX(22px);
}

.slider.round {
  border-radius: 34px;
}

.slider.round:before {
  border-radius: 50%;
}
/* Toggle Button */

.cursor--not-allowed{
  cursor: not-allowed !important;
}
.cursor--pointer{
  cursor: pointer !important;
}
.read__toggle{
  border: 1px solid #08A081;
  height: 34px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #474747;
  font-size: 12px !important;
  font-weight: 500 !important;
  border-radius: 5px;
  cursor: pointer;
  padding: 0 8px;
}
.order__list{
  background-color: #139B7E;
  color: #ffff !important;
  padding: 2px 12px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
}
</style>
