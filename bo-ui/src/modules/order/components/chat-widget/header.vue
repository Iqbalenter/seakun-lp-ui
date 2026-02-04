<template>
  <div class="header__widget">
    <div class="flex__center gap--2">
      <p class="header__name">
        {{ ownerName }}
      </p>
      <IconRefresh color="#ffff" @click="onRefresh" />
    </div>
    <div class="flex__center gap--2">
      <section v-if="isLocked" class="flex__center gap--1">
        <IconLockChat color="#ffff" class="mb-1" />
        <p>{{ lockedByName }}</p>
      </section>
      <label v-if="isUnlock || isLockedByMe" class="switch ">
        <input type="checkbox" :checked=" isLockedByMe && isLocked" :disabled="isLocked && !isLockedByMe" @click="handleSetLock">
        <span class="slider round " :class="[isLocked && !isLockedByMe ? 'cursor--not-allowed' : 'cursor--pointer']" />
      </label>

      <IconClose class="cursor--pointer" color="#ffff" @click="onClose" />
    </div>
  </div>
</template>

<script>
import IconClose from 'components/icon/close.vue'
import { mapActions, mapGetters, mapMutations } from 'vuex'
import IconLockChat from 'components/icon/lock-chat.vue'
import IconRefresh from 'components/icon/refresh.vue'

export default {
  components: {
    IconClose,
    IconLockChat,
    IconRefresh
  },
  computed: {
    ...mapGetters({
      getChatRoomDetail: 'chatWidget/getChatRoomDetail'
    }),
    ownerName () {
      return this.getChatRoomDetail?.ownerName ? this.getChatRoomDetail.ownerName : '--'
    },
    isLocked () {
      return this.getChatRoomDetail?.isLocked === 1
    },
    isLockedByMe () {
      return this.getChatRoomDetail?.lockedByUid === this.$cookies.get('uid')
    },
    lockedByName () {
      return this.getChatRoomDetail?.lockedByName ? this.getChatRoomDetail?.lockedByName : ''
    },
    isUnlock () {
      return this.getChatRoomDetail?.isLocked === 0
    }
  },
  methods: {
    ...mapMutations({
      SET_IS_SHOW_CHAT_WIDGET: 'chatWidget/SET_IS_SHOW_CHAT_WIDGET'

    }),
    ...mapActions({
      getChatHistory: 'chatWidget/getChatHistory',
      resetChatHistory: 'chatWidget/resetChatHistory'
    }),
    onClose () {
      this.SET_IS_SHOW_CHAT_WIDGET(false)
    },
    handleSetLock () {
      const { getChatRoomDetail } = this
      if (this.isUnlock) {
        this.$emit('onLock', getChatRoomDetail.uid)
      } else if (this.isLockedByMe) {
        this.$emit('onUnLock', getChatRoomDetail.uid)
      }
    },
    async onRefresh () {
      this.$loadingBar.showLoading()
      this.resetChatHistory()
      await this.getChatHistory()
      this.$loadingBar.hideLoading()
    }
  }

}
</script>

<style scoped>
*{
    margin: 0px;
    padding: 0px;
    font-size: 14px;
    color: #ffff;
}

.header__widget{
    background-color: #139B7E;
    width: 100%;
    height: 50px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px;
    border-top-left-radius: 12px;
    border-top-right-radius: 12px;
    flex-shrink: 0;
}
.header__name{
  font-weight: 600;
}
.flex__center{
  display: flex;
  align-items: center;
}
.gap--2{
  gap: 8px;
}
.gap--1{
  gap: 4px;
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

</style>
