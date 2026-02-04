<template>
  <div class="chat__card" :class="[cardStatus,isActiveCard]">
    <section style="width: 100%;" class="card__name" @click="handleClick(chat)">
      <p class="text__name">
        {{ chat.ownerName }}
      </p>
      <div v-if="chat.unread" class="chat__count" :style="{backgroundColor: lockedByMe ? '#2FCBAB' :'#FF6E79'}">
        <p>{{ chat.unread }}</p>
      </div>
    </section>

    <section style="width: 100%;" class="text__message" @click="handleClick(chat)">
      <p v-if="isDeleted" class="deleted__message text__truncate">
        {{ chat.chat.isEmployee === 1 ? chat.chat.modifiedBy : chat.chat.senderName }} deleted this message.
      </p>

      <div v-else>
        <p v-if="chat && chat.chat && chat.chat.type === 'file'" class="text__truncate">
          {{ chat.chat.caption || `${chat.chat.senderName} mengirim file` }}
        </p>
        <p v-else-if="chat && chat.chat" class="text__truncate">
          <span v-html="convertStarsToBold(chat.chat.message)" />
        </p>
      </div>
    </section>
    <section class="card__footer">
      <p v-if="chat.modifiedAt" style="width: 100%;" class="text__date" @click="handleClick(chat)">
        {{ displayLastHistoryTime(chat.modifiedAt) }}
      </p>
      <div v-if="chat.isLocked == 1" class="card__locked" :style="{color: lockedByMe ? '#5AB598':'red'}" @click="handleUnlock">
        <LockChat style="margin-bottom: 4px;" :color="lockedByMe ? '#5AB598':'#FF6E79'" />
        <p class="text__truncate" style="max-width: 80px;">
          {{ chat.lockedByName }}
        </p>
      </div>
    </section>
  </div>
</template>

<script>
import moment from 'moment'
import { mapGetters, mapMutations } from 'vuex'
import LockChat from 'components/icon/lock-chat.vue'
import { allowedUser } from '../../../../../shared/constant/allowed-user'

export default {
  components: {
    LockChat
  },
  props: {
    chat: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      allowedUser,
      imputMessage: null
    }
  },
  computed: {
    ...mapGetters({
      getLoadingHistory: 'chat/getLoadingHistory',
      isUnlocked: 'chat/getConversationIsUnLocked',
      isLockedByMe: 'chat/getConversationIsLockedByMe',
      getConversationData: 'chat/getConversationData',
      getSelectedChatUid: 'chat/getSelectedChatUid'
    }),
    isActiveCard () {
      const selectedUid = this?.getSelectedChatUid
      const chatUid = this?.chat?.uid
      if (selectedUid === chatUid) {
        return 'card__selected'
      } else { return '' }
    },
    isDeleted () {
      const { chat } = this
      return chat?.chat?.status === 'DELETED'
    },
    cardStatus () {
      const { chat } = this

      // is locked by me
      if (chat.isLocked === 1 && chat.lockedByUid === this.$cookies.get('uid')) {
        return 'chat__card--locked--byme'
      } else if (chat.isLocked === 1) {
        return 'chat__card--locked'
      } else if (chat.unread > 0) {
        return 'chat__card--unread'
      } else { return 'chat__card--default' }
    },
    lockedByMe () {
      const { chat } = this
      return chat.lockedByUid === this.$cookies.get('uid')
    }

  },

  methods: {
    ...mapMutations({
      SET_SELECTED_CHAT_UID: 'chat/SET_SELECTED_CHAT_UID',
      resetSelectedUid: 'chat/RESET_SELECTED_CHAT_UID'
    }),
    async handleClick (chat) {
      this.SET_SELECTED_CHAT_UID('')
      if (!this.getLoadingHistory) {
        this.$emit('onClick', chat)
        if (this.isUnlocked || this.isLockedByMe) {
          await this.waitForLoadingFalse()

          const focusInput = this.inputMessage
          if (focusInput) {
            focusInput.focus()
          }
        }
      }
    },
    async waitForLoadingFalse () {
      while (this.getLoadingHistory && !this.inputMessage) {
        this.inputMessage = document.getElementById('area-message')
        await new Promise(resolve => setTimeout(resolve, 500))
      }
    },
    handleUnlock () {
      const email = this.$cookies.get('username')
      if (email && this.allowedUser.includes(email)) {
        this.$emit('onUnLock', this.chat.uid)
      }
    },
    displayLastHistoryTime (time) {
      const formatDate = moment.unix(time)
      const dateNow = moment()

      const diffMinutes = dateNow.diff(formatDate, 'minutes')
      const diffHours = dateNow.diff(formatDate, 'hours')
      const diffDays = dateNow.diff(formatDate, 'days')
      const diffMonths = dateNow.diff(formatDate, 'months')
      const diffYears = dateNow.diff(formatDate, 'years')

      if (diffMinutes < 60) {
        return `${diffMinutes} m ago`
      } else if (diffHours < 24) {
        return `${diffHours} hours ago`
      } else if (diffDays < 30) {
        return `${diffDays} days ago`
      } else if (diffMonths < 12) {
        return `${diffMonths} months ago`
      } else {
        return `${diffYears} years ago`
      }
    },
    convertStarsToBold (text) {
      return text.replace(/\*(.*?)\*/g, '<b>$1</b>')
    }
  }

}
</script>

<style  scoped>
*{
    margin: 0;
    padding: 0;
}
.chat__card{
  position: relative;
    padding:12px;
    border-radius: 8px;
    cursor: pointer;
}
.chat__card--locked{
  border: 1px solid #fff3f3;
  background-color: #fff3f3;
}

.chat__card--locked--byme{
  border: 1px solid #F0FAF8;
  background-color: #F0FAF8 ;

}
.chat__card--unread{
  border: 1px solid #def9fd;
 background-color: #def9fd;
}
.chat__card--default{
  border: 1px solid #DADADA;
}

.card__name{
    display: flex;
    justify-content: space-between;
}
.text__name{
    font-weight: 700;
    font-size: 14px;
    color: #2D2D2D;
}
.chat__count{
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 4px;
    color: #ffff;
    font-size: 12px;
    font-weight: 700;
    width: 20px;
    height: 20px;
}

.text__message{
    color: #2D2D2D;
    padding-top: 4px;
    font-size: 14px;
    line-height: 20px;
    overflow: hidden;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 1;
}

.card__footer{
    display: flex;
    margin-top: 5px;
    justify-content: space-between;
    align-items: center;
}

.text__date{
    color: #66738F;
    font-size: 12px;
}
.card__locked{
    display: flex;
    align-items: center;
    gap: 4px;

    font-size: 12px;
    font-weight: 500;
    position: absolute;
    right: 12px;
    z-index: 11;
}

.deleted__message{
  font-size: 13px;
  color: #135648;
  font-style: italic;
  font-weight: 500;
}
.card__selected{
  border-color: #08A081!important;
}
.text__truncate{
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
