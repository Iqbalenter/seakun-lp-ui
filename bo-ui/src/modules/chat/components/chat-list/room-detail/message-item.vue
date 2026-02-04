<template>
  <Row class="message-container">
    <Column>
      <div class="d-flex" :class="[isAdmin ? 'justify-content-end':'']">
        <div v-if="chat.type === 'text'" class="chat-message" :class="[isAdmin ? 'chat-admin':'']">
          <p v-if="isAdmin" class="text-primary font-weight-bolder mb-1">
            {{ chat.senderName }}
          </p>
          <p class="message text-sm" v-html="fomattedMessage" />
          <p v-if="time" class="time">
            {{ moment.unix(time).format('HH:mm') }}
          </p>
        </div>
        <div v-else-if="isImage" class="image-message" :class="[isAdmin ? 'chat-admin':'']">
          <p v-if="isAdmin" class="text-primary font-weight-bolder mb-1 sender-name text-sm">
            {{ chat.senderName }}
          </p>
          <img :src="chat.message" alt="image message" class="w-100 border-top border-bottom">
          <p v-if="time" class="time">
            {{ moment.unix(time).format('HH:mm') }}
          </p>
        </div>
        <div v-else-if="isVideo || isPdf" class="chat-message" :class="[isAdmin ? 'chat-admin':'']">
          <p v-if="isAdmin" class="text-primary font-weight-bolder mb-1 sender-name text-sm">
            {{ chat.senderName }}
          </p>
          <div class="d-flex align-items-center justify-content-between">
            <div class="d-flex align-items-center border rounded px-2 py-1" style="min-width: 75px;">
              <span v-if="isVideo">
                <font-awesome-icon :icon="['fa', 'play']" size="1x" class="text-primary" />
              </span>
              <span v-else>
                <font-awesome-icon :icon="['fa', 'file']" size="1x" class="text-primary" />
              </span>
              <p class="ml-1">
                {{ chat.otherMessage }}
              </p>
            </div>
            <div class="ml-2">
              <a :href="chat.message" target="_blank">
                <span>
                  <font-awesome-icon :icon="['fa', 'download']" size="1x" class="text-primary" />
                </span>
              </a>
            </div>
          </div>
          <p v-if="time" class="time">
            {{ moment.unix(time).format('HH:mm') }}
          </p>
        </div>
      </div>
    </Column>
  </Row>
</template>

<script>
import {
  Row,
  Column
} from 'components/grid/'
import moment from 'moment'

export default {
  name: 'ChatMessage',
  components: {
    Row,
    Column
  },
  props: {
    message: {
      type: String,
      default: ''
    },
    chat: {
      type: Object,
      default: () => {}
    },
    isAdmin: {
      type: Boolean,
      default: false
    },
    time: {
      type: [Number, null],
      default: null
    }
  },
  data: () => ({
    moment
  }),
  computed: {
    isImage () {
      return this.chat.type === 'file' && ['jpg', '.jpeg', '.png', '.webp'].includes(this.chat.format)
    },
    isVideo () {
      return this.chat.type === 'file' && ['.mp4'].includes(this.chat.format)
    },
    isPdf () {
      return this.chat.type === 'file' && ['.pdf'].includes(this.chat.format)
    },
    fomattedMessage () {
      return this.message.replace(/(?:\r\n|\r|\n)/g, '<br>')
    }
  }
}
</script>

  <style lang="scss" scoped>
  .message-container{
      margin:20px 0px;
  }
  .chat-message {
    background: #F4F9F8;
    border-radius: 10px;
    font-size: 14px;
    padding: 10px;
    min-width: 100px;
    max-width: 340px;
    width: auto;
    p {
        margin : 0
    }
    &.chat-admin{
        border: 1px solid #8DCABE;
        box-sizing: border-box;
        border-radius: 10px;
        background: #FFFFFF;
    }
    .message {
       font-size: 14px;
       color: #2D2D2D;
    }
    .time {
      font-size: 10px;
      color: #A0A3BD;
    }

  }
  .image-message {
    max-width: 300px;
    padding: 10px 0;
    border-radius: 10px;
    background: #F4F9F8;
    &.chat-admin{
        border: 1px solid #8DCABE;
        box-sizing: border-box;
        border-radius: 10px;
        background: #FFFFFF;
    }
    .time {
      margin-top: 5px;
      margin-bottom: 0;
      font-size: 10px;
      color: #A0A3BD;
      padding: 0 10px;
    }
    .sender-name {
      padding: 0 10px;
    }
  }

  </style>
