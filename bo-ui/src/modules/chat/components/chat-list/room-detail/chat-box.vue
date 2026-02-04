<template>
  <div class="chat-input">
    <label for="upload-image" class="m-0">
      <span role="button">
        <font-awesome-icon :icon="['fa', 'plus-circle']" size="2x" class="text-primary" />
      </span>
    </label>
    <textarea v-model="chatInput" :disabled="!checkIsLocked()" @keydown="onKeyDown" />
    <span role="button" @click="sendingChat">
      <font-awesome-icon :icon="['fa', 'paper-plane']" size="2x" class="text-primary" />
    </span>
    <div>
      <input id="upload-image" type="file" style="display: none !important;" accept=".pdf, .mp4, image/jpeg, image/jpg, image/png" @change="onUploadFile">
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
export default {
  props: {
    chatUser: {
      type: Object,
      default: () => ({})
    }
  },
  data: () => ({
    chatInput: ''
  }),
  methods: {
    ...mapActions({
      setInputChat: 'chat/setInputChat'
    }),
    onKeyDown (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        this.sendingChat()
      }
    },
    sendingChat () {
      if (this.chatUser.lockedByUid === this.$cookies.get('uid')) {
        this.$emit('sendMessage', this.chatInput)
        this.chatInput = ''
      }
    },
    checkIsLocked () {
      const { chatUser } = this
      if (chatUser.isLocked === 1) {
        return chatUser.lockedByUid === this.$cookies.get('uid')
      }
      return false
    },
    onUploadFile (e) {
      if (this.chatUser.lockedByUid === this.$cookies.get('uid')) {
        const file = e.target.files[0]
        this.$emit('onSendFile', file)
      }
    }
  }
}
</script>

  <style lang="scss" scoped>
  .chat-input{
      background: #FFFFFF;
      box-shadow: 0px 0px 1px rgba(62, 79, 102, 0.14), 0px 2px 2px rgba(97, 128, 168, 0.25);
      padding: 10px 16px;
      border-top: 1px solid #eeee;
      width: 100%;
      border-bottom-right-radius: 2rem;
      display: flex;
      align-items: center !important;
      gap: 20px;
      .chat-attach{
          margin-right: 20px;
          img{
              width: 32px;
              height: auto;
          }
      }
      .chat-send{
          img{
              width: 32px;
              height: auto;
          }
      }
      textarea{
          flex: 1;
          border: 1px solid #CCCCCC;
          box-sizing: border-box;
          border-radius: 8px;
          resize: none;
          padding: 8px 12px;
          font-size: 12px;
      }

  }

  </style>
