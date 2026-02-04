<template>
  <div class="footer__conversation__wrapper">
    <ChatTemplate v-if="isShowChatTemplate" class="open__editor" @onSelectTemplate="handleTemplate" />
    <Emoticon id="emoticon" :show="isShowEmoticon" class="open__editor" @closeEmoticon="isShowEmoticon = false" @onClickEmoticon="handleClickEmoticon" />
    <PreviewAttachment v-if="getFileAttachment" class="open__editor" @resetFile="onResetFile" />
    <PreviewMessage v-if="getMessageUidToReply" :message-data="messageToReply" />

    <div class="footer__action">
      <div>
        <MessageEditor
          ref="messageEditor"
          @clickEmoticon="onClickEmoticon"
          @onClickTemplate="onClickTemplate"
          @onSendAttachment="(file)=>$emit('onSendAttachment',file)"
        />
      </div>
      <div class="send__btn__wrapper">
        <button v-if="lastMessage" class="last__message__btn" @click="clickCopyHandler(lastMessage)">
          Copy Last Message
        </button>
        <button class="send__button" @click="sendingChat">
          <img :src="require(`images/icon/send-message.svg`)" alt="chat">
          <p>Kirim</p>
        </button>
      </div>
    </div>
    <textarea
      id="area-message"
      ref="messageInput"
      v-model="chatInput"
      class="text__area"
      placeholder="Type here..."
      :disabled="!getChatRoomDetail"
      @keypress="onKeyDown"
      @input="onLockConversation"
      @paste="handlePaste"
    />
  </div>
</template>

<script>
import { mapGetters, mapMutations } from 'vuex'
import Emoticon from './emoticon.vue'
import MessageEditor from './message-editor.vue'
import PreviewAttachment from './preview-attachment.vue'
import PreviewMessage from './preview-message.vue'
import ChatTemplate from './chat-template.vue'

export default {
  components: {
    MessageEditor,
    Emoticon,
    PreviewAttachment,
    PreviewMessage,
    ChatTemplate
  },

  data () {
    return {
      isShowEmoticon: false,
      chatInput: null,
      selectedAttachment: null,
      messageToReply: null,
      isShowChatTemplate: false,
      pasteFile: null,
      lastMessage: ''
    }
  },
  computed: {
    ...mapGetters({
      getFileAttachment: 'chatWidget/getFileAttachment',
      getMessageUidToReply: 'chatWidget/getMessageUidToReply',
      // getChatBySelectedUid: 'chat/getChatBySelectedUid',
      // getConversationData: 'chat/getConversationData',
      getChatRoomDetail: 'chatWidget/getChatRoomDetail',
      getChatHistory: 'chatWidget/getChatHistory',
      getTemplateChat: 'chatWidget/getTemplateChat',
      getOrderDetail: 'chatWidget/getOrderDetail',
      getChatWidgetConfig: 'chatWidget/getChatWidgetConfig'
    }),
    isLocked () {
      return this?.getChatRoomDetail?.isLocked === 1 || false
    },
    isLockedByMe () {
      return this.getChatRoomDetail?.lockedByUid === this.$cookies.get('uid')
    }
  },
  watch: {
    getMessageUidToReply: {
      immediate: true,
      handler () {
        this.getMessageToReply()
      }
    },
    getTemplateChat: {
      handler (newVal) {
        if (newVal && this.getChatWidgetConfig) {
          const isAutoFill = this.getChatWidgetConfig?.autoFillTemplate === 1
          if (isAutoFill) {
            this.chatInput = newVal.whatsappTemplate
            this.$emit('onLock', this.getChatRoomDetail.uid)
          }
          this.$nextTick(() => {
            this.adjustHeight()
          })
        }
      },
      immediate: true
    }
  },
  mounted () {
    document.addEventListener('click', this.checkOutsideClick)
  },
  beforeDestroy () {
    document.removeEventListener('click', this.checkOutsideClick)
  },
  methods: {
    ...mapMutations({
      SET_ATTACHMENT_FILE: 'chatWidget/SET_ATTACHMENT_FILE'
    }),
    onLockConversation () {
      if (this.chatInput.length > 0 && this.getChatRoomDetail?.isLocked === 0) {
        this.$emit('onLock', this.getChatRoomDetail.uid)
      }
      this.$nextTick(() => {
        this.adjustHeight()
      })
    },
    handlePreview (file) {
      this.selectedAttachment = file
    },
    onKeyDown (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        this.sendingChat()
      }
    },
    sendingChat () {
      if (this.getFileAttachment !== null) {
        const ctx = {
          file: this.getFileAttachment,
          fileName: this.getFileAttachment.name,
          caption: this.chatInput,
          replyId: this.getMessageUidToReply,
          chatUid: this.getChatRoomDetail.uid
        }
        this.$emit('onSendAttachment', ctx)
        this.lastMessage = this.chatInput
        this.chatInput = null
      } else {
        const ctx = {
          message: this.chatInput,
          chatUid: this.getChatRoomDetail.uid
        }
        this.$emit('sendMessage', ctx)
        this.lastMessage = this.chatInput
        this.chatInput = null
      }
      this.$nextTick(() => {
        this.adjustHeight()
      })
    },
    handleClickEmoticon (emoticon) {
      if (this.chatInput) {
        this.chatInput += emoticon
        this.$refs.messageInput.focus()
      } else {
        this.chatInput = ''
        this.chatInput += emoticon
      }
    },
    handleTemplate (template) {
      this.isShowChatTemplate = false
      if (this.chatInput) {
        this.chatInput += template.message
      } else {
        this.chatInput = ''
        this.chatInput += template.message
      }
      this.$nextTick(() => {
        this.adjustHeight()
      })
      this.$refs.messageInput.focus()
    },
    getMessageToReply () {
      if (this.getMessageUidToReply !== null) {
        this.messageToReply = this.getChatHistory.find(obj => obj.uid === this.getMessageUidToReply)
      }
    },
    checkOutsideClick (event) {
      const box = document.getElementById('template-chat')
      const btn = document.getElementById('template-chat-btn')

      if (this.isShowChatTemplate && box && btn && !box.contains(event.target) && !btn.contains(event.target)) {
        this.isShowChatTemplate = false
      }
    },
    adjustHeight () {
      const textarea = this.$el.querySelector('textarea')
      textarea.style.height = 'auto'
      textarea.style.height = `${textarea.scrollHeight}px`
      this.height = textarea.scrollHeight
    },
    onClickEmoticon () {
      this.isShowEmoticon = !this.isShowEmoticon
      if (this.getChatRoomDetail?.isLocked === 0) {
        this.$emit('onLock', this.getChatRoomDetail.uid)
      }
    },
    onClickTemplate () {
      this.isShowChatTemplate = !this.isShowChatTemplate
      if (this.getChatRoomDetail?.isLocked === 0) {
        this.$emit('onLock', this.getChatRoomDetail.uid)
      }
    },
    handlePaste (event) {
      const items = event.clipboardData.items
      const currentText = this.chatInput
      for (let i = 0; i < items.length; i++) {
        const item = items[i]
        if (item.type.includes('image')) {
          event.preventDefault()
          const file = item.getAsFile()
          this.SET_ATTACHMENT_FILE(file)
          this.chatInput = currentText
          break
        }
      }
    },
    clickCopyHandler (text) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(
          () => {
            this.$notifier.showMessage({
              content: 'Copied to clipboard',
              color: 'bg-success',
              title: 'Success'
            })
          }

        )
      } else {
        this.fallbackCopyText(text)
      }
    },
    onResetFile () {
      const messageEditor = this.$refs.messageEditor
      if (messageEditor) {
        messageEditor.resetFile()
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
.footer__conversation__wrapper{
  border-top: 1px solid #DCEEEA;
  padding: 19px 24px;

  z-index: 50;
  background-color: #ffff;
  max-height: calc(100vh - 140px);
  flex-shrink: 0;

}
.footer__action{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.text__area{
  border:  1px solid #C5E4DF;
  width: 100%;
  margin-top: 10px;
  border-radius: 8px;
  outline: 2px solid transparent;
  resize: none;
  padding: 8px 12px;
  max-height: calc(100vh - 500px) !important;
  min-height: 70px;
}
.send__button{
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  border: none;
  background-color: #08A081;
  color: #ffff;
  width: 91px;
  height: 36px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
}
.cursor--not-allowed{
  cursor: not-allowed !important;
}
.open__editor{
  margin-bottom: 10px;
}
.last__message__btn{
   display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background-color: #08A081;
  color: #ffff;
  height: 36px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  padding-right: 12px;
  padding-left: 12px;
}
.send__btn__wrapper{
  display: flex;
  align-items: center;
  gap:8px;
}
</style>
