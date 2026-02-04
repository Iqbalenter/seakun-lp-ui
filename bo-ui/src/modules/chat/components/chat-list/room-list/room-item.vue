<template>
  <div
    class="chat-item"
    :class="`{'is-active': getSelectedChatUid===chatUser.uid} ${getSelectedChatUid === chatUser.uid ? 'is-active' : ''} ${chatUser.isLocked === 0 ? '' : chatUser.lockedByUid === $cookies.get('uid') ? 'locked-by-me' : 'locked-by-others'}`"
    @click="$emit('click',chatUser.uid)"
  >
    <div class="chat-item-top d-flex justify-content-between align-items-center">
      <p class="font-weight-bolder">
        {{ chatUser.ownerName }}
      </p>
      <Labels v-if="chatUser.unread > 0" :text="`${chatUser.unread}`" size="sm" />
    </div>
    <div class="chat-item-bottom d-flex justify-content-between align-items-end">
      <div v-if="isImage" class="d-flex align-items-center">
        <span>
          <font-awesome-icon :icon="['fa', 'camera']" size="sm" class="text-primary" />
        </span>
        <p class="ml-1 text-sm">
          Media
        </p>
      </div>
      <p v-else class="two-lines text-sm">
        {{ chatUser.lastMessage }}
      </p>
    </div>

    <div class="d-flex justify-content-between align-items-center">
      <small class="text-muted">{{ displayLastHistoryTime(chatUser.modifiedAt) }}</small>
      <div v-if="chatUser.isLocked === 1" class="d-flex align-items-center">
        <span>
          <font-awesome-icon :icon="['fa', 'lock']" size="sm" class="text-primary" role="button" />
        </span>
        <p class="ml-1 text-sm">
          {{ chatUser.lockedByName }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import Labels from 'components/label'
import moment from 'moment'
import { mapGetters } from 'vuex'

export default {
  components: {
    Labels
  },
  props: {
    chatUser: {
      type: Object,
      default: () => ({})
    }
  },
  computed: {
    ...mapGetters({
      getSelectedChatUid: 'chat/getSelectedChatUid'
    }),
    isImage () {
      return this.chatUser?.lastMessage?.includes('storage.googleapis.com')
    }
  },
  methods: {
    displayLastHistoryTime (time) {
      const formatDate = moment.unix(time)
      const dateNow = moment()

      if (formatDate.diff(dateNow, 'days') === 0) {
        return formatDate.format('HH:mm')
      }
      return formatDate.format('DD/MM/YY')
    }
  }

}
</script>

  <style lang="scss" scoped>
  .chat-item {
      background: #FFFFFF;
      width: 88%;
      box-sizing: border-box;
      margin: 10px 20px;
      padding: 8px 12px;
      margin-left: 0;
      box-shadow: 0px 0px 1px rgba(62, 79, 102, 0.14), 0px 2px 2px rgba(97, 128, 168, 0.25);
      border-radius: 10px;
      cursor: pointer;
      p {
          margin: 0;
      }

      .chat-item-top{
          margin-bottom: 6px;
      }
      &.is-active{
        background: #F4F9F8;
        color: #4BAC99;
      }

      &.locked-by-me {
        border: 2px solid #4BAC99;
      }

      &.locked-by-others {
        border: 2px solid tomato;
      }
  }

  </style>
