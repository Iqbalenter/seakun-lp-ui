<template>
  <div>
    <div class="chat-content-header d-flex">
      <p class="chat-user-name">
        {{ chatUser.ownerName }}
      </p>
      <div class="chat-user-action">
        <span v-if="isUnlocked">
          <font-awesome-icon :icon="['fa', 'unlock-alt']" size="1x" class="text-white" />
        </span>
        <span v-else @click="$emit(`setLocked`,chatUser.uid)">
          <font-awesome-icon :icon="['fa', 'lock']" size="1x" class="text-white" />
        </span>
        <button v-if="isUnlocked" variant="outline-primary" class="bg" @click="$emit(`setLocked`,chatUser.uid)">
          Lock
        </button>
        <button v-else-if="chatUser.lockedByUid === this.$cookies.get('uid')" variant="outline-primary" class="bg" @click="$emit(`setUnlocked`,chatUser.uid)">
          Unlock
        </button>
        <template v-if="chatUser.lockedByUid === this.$cookies.get('uid')">
          <button v-if="chatUser.unread > 0" variant="outline-primary" class="bg" @click="$emit(`setReadChat`,chatUser.uid)">
            Read
          </button>
        </template>
        <span @click="isSearch = !isSearch">
          <font-awesome-icon :icon="['fa', 'search']" size="1x" class="text-white" role="button" />
        </span>
      </div>
    </div>
    <div v-if="isSearch" class="px-5">
      <HeaderSearch />
    </div>
  </div>
</template>

<script>
import Button from 'components/button'
import HeaderSearch from './header-search.vue'

export default {
  components: {
    HeaderSearch,
    Button
  },
  props: {
    chatUser: {
      type: Object,
      default: () => ({})
    }
  },
  data () {
    return {
      isSearch: false
    }
  },
  computed: {
    checkIsLocked () {
      const { chatUser } = this
      if (chatUser.isLocked === 1) {
        return chatUser.lockedByUid !== this.$cookies.get('uid')
      }
      return false
    },
    isUnlocked () {
      const { chatUser } = this
      return chatUser.isLocked === 0
    },
    isLockedByMe () {
      const { chatUser } = this
      return chatUser.isLocked === 1 && chatUser.lockedByUid === this.$cookies.get('uid')
    }
  }
}
</script>

  <style lang="scss" scoped>
  .chat-content-header {
      width: 100%;
      padding: 16px 24px;
      background: #8DCABE;
      display: flex;
      justify-content: space-between;
      align-items: center;
      /* Elevation/1 */
      border-top-right-radius:2rem ;
      box-shadow: 0px 0px 1px rgba(62, 79, 102, 0.14), 0px 2px 2px rgba(97, 128, 168, 0.25);
      .chat-user-name {
          color: #FFFFFF;
          font-weight: bold;
          font-size: 16px;
          padding: 0;
          flex: 1;
          margin: 0;
      }
  }
  .chat-user-action{
      display: flex;
      gap: 15px;
      align-items: center;
      img {
          margin: 0 12px ;
          width: 20px;
          height: auto;
      }
  }
  </style>
