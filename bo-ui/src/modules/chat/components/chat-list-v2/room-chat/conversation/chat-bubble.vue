<template>
  <div :id="createIdForCard">
    <PreviewFile v-if="isShowPreviewFile" :preview-data="attachmentData" @onClose="isShowPreviewFile = false" />
    <PopupDeleteMessage v-if="isShowModalDelete" @onCancel="isShowModalDelete = false" @onDelete="deleteMessage(conversation)" />
    <!-- {{ conversation.uid }} -->
    <div v-if="isAdmin" class="buble__chat ">
      <div id="kebab-menu-modal" style="position:relative">
        <img :src="require(`images/icon/kebab-icon.svg`)" alt="menu" :class="[{'cursor--not-allowed': !isLockedByMe }]" class="bubble__menu" @click="isDeleted ? null:onClickKebabMenu()">
        <div v-if="isShowBubbleOpt" class="kebab__option--admin">
          <p class="option reply__option" @click="onClickChatOption">
            Balas
          </p>
          <p class="option delete__option" @click="onClickChatOption('delete')">
            Hapus
          </p>
        </div>
      </div>
      <div v-if="isDeleted" class="buble__text__admin--right bubble__text--admin tooltip__customer  ">
        <div class="bubble__text-admin--pading deleted__message">
          <img
            :src="require(`images/icon/deleted-message.svg`)"
            alt="menu"
            class="deleted"
            style="padding-top: 3px;"
          >
          <p>
            {{ conversation.modifiedBy }}  deleted this message.
          </p>
        </div>
        <div class="bubble__time bubble__time--white bubble__text-admin--pading" style="display: flex; justify-content: end; gap:4px; align-items: center;">
          <p>
            {{ formattedTime }}
          </p>
          <img :src="require('images/icon/unread.svg')" alt="chat" class="toggle">
        </div>
      </div>
      <div v-else class="  buble__text__admin--right bubble__text--admin tooltip__customer">
        <p class="admin__senderName">
          {{ conversation.senderName }}
        </p>
        <p class="show__tooltip--admin" />
        <div>
          <div v-if="conversation && conversation.repliedChat" class="conversation__reply__id cursor--pointer limited__width" @click="scrollToReplyMessage">
            <p>{{ conversation.repliedChat.senderName }}</p>
            <p>{{ conversation.repliedChat.caption ? conversation.repliedChat.caption: conversation.repliedChat.message }}</p>
          </div>
          <!-- preview file -->

          <div v-if="conversation.type == 'file'" class="bubble__text-admin--pading">
            <div v-if="isImage" class="relative max__width--176">
              <img :src="conversation.message" alt="image message" class="message__image" @click="onShowPreviewAttachment(conversation)">
              <img :src="require('images/icon/download-file.svg')" alt="chat" class="download__attachment" @click="onDownload">
            </div>
            <div v-if="isVideo" class="icon__wrapper ">
              <div class="icon__mp4__wrapper relative">
                <img :src="require(`images/icon/mp-4.svg`)" alt="chat" class="icon__mp4" @click="onShowPreviewAttachment(conversation)">
                <img :src="require('images/icon/download-file.svg')" alt="chat" class="download__attachment" @click="onDownload">
              </div>
              <p style="padding-top: 5px;" class="limited__width">
                {{ conversation.otherMessage }}
              </p>
            </div>
            <div v-if="isPdf" class="relative file__pdf max__width--176">
              <img :src="require(`images/icon/pdf-logo.svg`)" alt="chat" class="logo__pdf" @click="onShowPreviewAttachment(conversation)">
              <div class="pdf__desc" @click="onShowPreviewAttachment(conversation)">
                <p>
                  Dokumen.pdf
                </p>
              </div>
              <img :src="require('images/icon/download-pdf.svg')" alt="chat" class="download__attachment--white" @click="onDownload">
            </div>
            <p style="padding-top: 8px;" class="limited__width">
              {{ conversation.caption }}
            </p>
          </div>
          <!-- preview file -->
          <p v-else class="bubble__text-admin--pading limited__width text__link--admin" v-html="processedText" />
        </div>
        <!-- formattedTime -->
        <div class="bubble__time bubble__time--white bubble__text-admin--pading" style="display: flex; justify-content: end; gap:4px; align-items: center;">
          <p>
            {{ formattedTime }}
          </p>
          <img :src="require('images/icon/unread.svg')" alt="chat" class="toggle">
        </div>
      </div>
      <!-- formattedTime -->

      <div class="bubble__profile bubble__profile--admin">
        {{ adminInitials(conversation.senderName) }}
      </div>
    </div>

    <!-- Bubble chat for customer -->
    <div v-else class="buble__chat ">
      <div class="bubble__profile bubble__profile--customer">
        {{ adminInitials(conversation.senderName) }}
      </div>
      <div v-if="isDeleted" class="buble__text buble__text--cutomer tooltip__customer deleted__mesage--customer">
        <p class="show__tooltip " />
        Pesan di hapus
      </div>
      <div v-else>
        <div class="buble__text buble__text--cutomer tooltip__customer">
          <p class="show__tooltip" />
          <div v-if="conversation && conversation.repliedChat" class="conversation__reply__id--customer cursor--pointer limited__width" @click="scrollToReplyMessage">
            <p>{{ conversation.repliedChat.senderName }}</p>
            <p>{{ conversation.repliedChat.caption ? conversation.repliedChat.caption: conversation.repliedChat.message }}</p>
          </div>
          <div v-if="conversation.type == 'file'" class="">
            <div v-if="isImage" class="relative max__width--176">
              <img :src="conversation.message" alt="image message" class="message__image" @click="onShowPreviewAttachment(conversation)">
              <img :src="require('images/icon/download-file.svg')" alt="chat" class="download__attachment" @click="onDownload">
            </div>
            <div v-if="isVideo" class="icon__wrapper max__width--176">
              <div class="icon__mp4__wrapper--customer relative">
                <img :src="require(`images/icon/mp-4-customer.svg`)" alt="chat" class="icon__mp4" @click="onShowPreviewAttachment(conversation)">
                <img :src="require('images/icon/download-file.svg')" alt="chat" class="download__attachment" @click="onDownload">
              </div>
              <p style="padding-top: 5px;">
                {{ conversation.otherMessage }}
              </p>
            </div>
            <div v-if="isPdf" class="relative file__pdf max__width--176">
              <img :src="require(`images/icon/pdf-logo.svg`)" alt="chat" class="logo__pdf" @click="onShowPreviewAttachment(conversation)">
              <div class="pdf__desc" @click="onShowPreviewAttachment(conversation)">
                <p>
                  Dokumen.pdf
                </p>
              </div>
              <img :src="require('images/icon/download-pdf.svg')" alt="chat" class="download__attachment--white" @click="onDownload">
            </div>
            <p style="padding-top: 8px;" class="limited__width">
              {{ conversation.caption }}
            </p>
          </div>
          <p v-else class="limited__width text__link--customer" v-html="processedText" />
          <p class="bubble__time bubble__time--gray">
            {{ formattedTime }}
          </p>
        </div>
      </div>
      <div v-if="!isDeleted" style="position: relative;">
        <div v-if="isShowBubbleOpt" class="kebab__option--customer">
          <p class="option reply__option" @click="onClickChatOption">
            Balas
          </p>
        </div>
        <img :src="require(`images/icon/kebab-icon.svg`)" alt="menu" class="bubble__menu" :class="[{'cursor--not-allowed': !isLockedByMe && !isUnlocked }]" @click="onClickKebabMenu">
      </div>
    </div>
  </div>
</template>

<script>
import moment from 'moment'
import { mapMutations, mapGetters, mapActions } from 'vuex'
import PopupDeleteMessage from '../popup-delete-message.vue'
import PreviewFile from './preview-file.vue'

export default {
  components: {
    PreviewFile,
    PopupDeleteMessage
  },
  props: {

    isAdmin: {
      type: Boolean,
      default: false
    },
    conversation: {
      type: Object,
      default: () => {}
    },
    history: {
      type: Array,
      default: () => []
    },
    customerData: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      isShowBubbleOpt: false,
      isShowModalDelete: false,
      isShowPreviewFile: false,
      attachmentData: null
    }
  },
  computed: {
    ...mapGetters({
      isUnlocked: 'chat/getConversationIsUnLocked',
      isLockedByMe: 'chat/getConversationIsLockedByMe',
      lockedByName: 'chat/getConversationLockedByName',
      getConversation: 'chat/getConversationData',
      getFilterChatHistory: 'chat/getFilterChatHistory',
      getLoadingHistory: 'chat/getLoadingHistory'
    }),
    createIdForCard () {
      return `card-${this.conversation.id}`
    },
    formattedTime () {
      return moment.unix(this.conversation.createdAt).format('HH:mm')
    },
    isImage () {
      return this.conversation.type === 'file' && ['jpg', '.jpeg', '.png', '.webp'].includes(this.conversation.format)
    },
    isVideo () {
      return this.conversation.type === 'file' && ['.mp4'].includes(this.conversation.format)
    },
    isPdf () {
      return this.conversation.type === 'file' && ['.pdf'].includes(this.conversation.format)
    },
    fomattedMessage () {
      return this.conversation.message.replace(/(?:\r\n|\r|\n)/g, '<br>')
    },
    findMessage () {
      const { replyId } = this.conversation
      return this.history.find(item => item.uid === replyId)
    },
    isDeleted () {
      return this.conversation.status === 'DELETED'
    },
    processedText () {
      return this.convertText(this.fomattedMessage)
    }

  },
  mounted () {
    this.checkOutsideClick()
  },
  methods: {
    ...mapMutations({
      SET_MESSAGE_UID_TO_REPLY: 'chat/SET_MESSAGE_UID_TO_REPLY'
    }),
    ...mapActions({
      changeFilterChatHistory: 'chat/changeFilterChatHistory'

    }),
    onShowPreviewAttachment (data) {
      this.attachmentData = data
      this.isShowPreviewFile = true
    },
    onClickKebabMenu () {
      if (this.isLockedByMe) {
        this.isShowBubbleOpt = !this.isShowBubbleOpt
      }
    },
    adminInitials (name) {
      return name?.charAt(0)?.toUpperCase()
    },
    onClickChatOption (opt) {
      const { uid } = this.conversation
      if (opt === 'delete') {
        this.isShowModalDelete = true
      } else {
        this.SET_MESSAGE_UID_TO_REPLY(uid)
        const input = document.getElementById('area-message')
        input.focus()
        this.isShowBubbleOpt = false
      }
    },
    onDownload () {
      // alert('ya')
    },
    deleteMessage (messageUid) {
      const email = this.$cookies.get('username')
      const ctx = { messageUid, deleteBy: email }
      this.$emit('onDeleteMessage', ctx)
      this.isShowModalDelete = false
    },
    checkOutsideClick () {
      document.addEventListener('click', (event) => {
        const box = document.getElementById(this.createIdForCard)
        if (
          this.isShowBubbleOpt &&
            !box.contains(event.target)

        ) {
          this.isShowBubbleOpt = false
        }
      })
    },
    async scrollToReplyMessage () {
      const findMessageByUid = this.getConversation.chatHistory.find(item => item.uid === this.conversation.replyId)
      if (findMessageByUid) {
        this.scrollTo(findMessageByUid.id)
      } else {
        const replyId = this.conversation.replyId
        const getFromOldMessage = await this.findMessageInHistory(replyId)

        if (getFromOldMessage) {
          this.scrollTo(getFromOldMessage.id)
        }
      }
    },
    scrollTo (id) {
      const container = document.getElementById('main-conversation')
      const scrollToBubble = document.getElementById(`card-${id}`)

      scrollToBubble.classList.add('animation--ping')
      const elementTop = scrollToBubble.offsetTop
      const scrollPosition = elementTop - 300

      container.scrollTo({
        top: scrollPosition,
        behavior: 'smooth'
      })
      setTimeout(() => {
        scrollToBubble.classList.remove('animation--ping')
      }, 5000)
    },
    async findMessageInHistory (replyId) {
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
        foundObject = this.getConversation.chatHistory.find(item => item.uid === replyId)
      }
      return foundObject
    },
    convertStarsToBold (text) {
      return text.replace(/\*(.*?)\*/g, '<b>$1</b>')
    },

    convertUrlsToLinks (text) {
      // eslint-disable-next-line no-useless-escape
      const urlRegex = /(?<!@)\b((https?:\/\/|www\.)[^\s<]+)/g
      return text.replace(urlRegex, (match) => {
        const isUrl = /^https?:\/\//i.test(match)
        const href = isUrl ? match : `http://${match}`

        return `<a href="${href}" target="_blank" class="text__link__chat"  rel="noopener noreferrer">${match}</a>`
      })
    },
    convertText (text) {
      let result = this.convertStarsToBold(text)
      result = this.convertUrlsToLinks(result)
      return result
    }
  }

}
</script>

<style lang="scss" scoped>
*{
    padding: 0;
    margin: 0;
}

.buble__chat{
    display: flex;
    gap: 12px;
    font-size: 14px;
    align-items: start;

}

.buble__text{
    border-radius: 0 8px 8px 8px;
    padding: 7px 12px;
    min-width: 80px;
}
.buble__text__admin--right{
    border-radius: 8px 0 8px 8px  ;
    padding: 7px 0;
}
.bubble__text-admin--pading{
  padding: 8px 12px 0px;
}
.buble__text--cutomer{
    background-color: #EDFBF8;
}
.bubble__text--admin{
    background-color: #139B7E;
    color: #ffff !important;
    min-width: 80px;
}

.bubble__profile{
    min-width: 30px;
    min-height: 30px;
    background-color: #E3F9FA;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 100%;
}
.bubble__profile--admin{
    color: white;
    background-color: #08A081 !important;
    font-size: 14px;
    font-weight: 700;
}
.bubble__profile--customer{
    font-size: 14px;
    font-weight: 700;
}

.bubble__time{
    font-size: 10px;
    text-align: right;
    margin-top: -6px;

}
.bubble__time--gray{
   color: #66738F;
   margin-top: 4px;
}
.bubble__time--white{
    color: #fff;
}

.bubble__menu{
    margin-top: 5px;
    cursor: pointer;
}
.tooltip__customer .show__tooltip::after {
    content: " ";
    position: absolute;
    top: 0;
    right: 99%;
    border-width: 5px;
    border-style: solid;
    border-color: #EDFBF8  #EDFBF8 transparent transparent;
  }

.tooltip__customer .show__tooltip--admin::after {
    content: " ";
    position: absolute;
    top: 0;
    left: 99%;
    border-width: 5px;
    border-style: solid;
    border-color:   #139B7E transparent  transparent #139B7E;
  }

  .tooltip__customer {
    position: relative;
    display: inline-block;
  }
.blank__profile{
  min-width: 30px;
  min-height: 30px;
}
.message__image{
  width: 176px;
  height: 100px;
  object-fit: cover;
  cursor: pointer;
  border: 1px solid #fff;
  border-radius: 6px;
  margin: 0 auto;
  padding: 1px;
}
.bubble__footer{
  display: flex;
  align-items: center;
  gap: 20px
}

.icon__wrapper{

  font-size: 14px;
}
.icon__mp4{
  width: 40px;
  height: 40px;
}
.icon__mp4__wrapper{
  background-color: #EBFEFA;
  padding: 8px 12px;
  border-radius: 6px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 176px;
  height: 100px;
  cursor: pointer;
}
.icon__mp4__wrapper--customer{
  background-color: #139B7E;
  padding: 8px 12px;
  border-radius: 6px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 176px;
  height: 100px;
  cursor: pointer;

}
.admin__senderName{
  border-bottom: 1px solid rgba(255, 255, 255, 0.20);
  min-width: 100px;
  padding: 0 12px 8px ;
  font-size: 14px;
  font-weight: 500;
  color: #ffff;
}

.kebab__option--admin{
  padding: 8px 12px;
  border-radius: 8px;
  border-top-right-radius: 0px;
  border: 1px solid rgba(160, 163, 189, 0.2);
  background-color: #ffff;
  position: absolute;
  top: 0;
  right: calc( 100% + 8px);
  background-color: #ffff;
  min-width: 130px;
}
.kebab__option--customer{
  padding: 8px 12px;
  border-radius: 8px;
  border-top-left-radius: 0px;
  border: 1px solid rgba(160, 163, 189, 0.2);
  background-color: #ffff;
  position: absolute;
  top: 0;
  left: calc( 100% + 8px);
  background-color: #ffff;
  min-width: 130px;
}
.kebab__option--admin> * + *{
  margin-top: 4px;
}

.option{
  padding:8px 12px;
  border-radius: 4px;
  cursor: pointer;
  height: 34px;
  font-size: 14px;
  color: #66738F;
}
.option:hover{
  opacity: 70%;
}
.reply__option {
 background-color: rgba(182, 184, 205, 0.2);
}
.delete__option{
 background-color:  rgba(255, 110, 121, 0.2)
}

.conversation__reply__id{
  background-color: #EDFFFA;
  margin: 8px 12px 0px;
  border-radius: 5px;
  font-size: 12px;
  padding: 12px;
  border: 1px solid #98F4DB;

}
.conversation__reply__id > p:first-child{
  color: #00BA88;
  font-weight: 700;
  padding-bottom: 4px;
}
.conversation__reply__id > p:nth-child(2){
  color: #2D2D2D;
  padding-bottom: 2px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;

}
.conversation__reply__id--customer{
  background-color: #139B7E;
  margin: 8px 12px 12px;
  border-radius: 5px;
  font-size: 12px;
  padding: 12px;
  color: #ffff;
  border: 1px solid #98F4DB;
}
.conversation__reply__id--customer > p:first-child{

  font-weight: 700;
  padding-bottom: 4px;
}
.conversation__reply__id--customer > p:nth-child(2){

  padding-bottom: 2px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;

}
.file__pdf{
  background-color: #ffff;
  border: 1px solid #ffff;
  border-radius: 6px;
}
.logo__pdf{
  width: 40px;
  height: 40px;
  margin: 15px auto;
  display: block;
  cursor: pointer;

}

.pdf__desc{
  color: #ffff;
  background-color: #2C8875;
  font-size: 11px !important;
  border-bottom-left-radius: 6px;
  border-bottom-right-radius: 6px;
  width: 126px;
  height: 40px;
  display: flex;
  align-items: center;
  padding-left: 8px;
  cursor: pointer;
  width: 176px;
}
.deleted__message{
  display: flex;
  align-items: start;
  gap:4px;
  font-size: 14px !important;
  color: #eff545 !important;
  font-style: italic
}
.cursor--pointer{
  cursor: pointer;
}
.cursor--not-allowed{
cursor: not-allowed !important;
}
.relative{
  position: relative;
}
.download__attachment{
  position: absolute;
  right: 6px;
  bottom: 6px;
  cursor: pointer;
}
.download__attachment--white{
  position: absolute;
  right: 8px;
  bottom: 8px;
  cursor: pointer;

}
.max__width--176{
  width: 176px;
}
.limited__width {
  max-width: 500px;
  word-wrap: break-word;
}

.deleted__mesage--customer{
  font-style: italic !important;
  color: rgb(134, 129, 129) !important;
  font-weight: 500 !important;
}

.layer__animation{
  min-width: 100%;
  animation: ping 2s forwards;
}

@keyframes ping {
  0%, 100% {
    background-color: #fff;
  }
  50% {
    background-color: #edd483;
  }
}

</style>
