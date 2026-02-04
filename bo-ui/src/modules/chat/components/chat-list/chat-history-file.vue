<template>
  <Row class="message-container">
    <Column>
      <div class="d-flex" :class="[isAdmin ? 'justify-content-end':'']">
        <div class="chat-message" :class="[isAdmin ? 'chat-admin':'']">
          <div class="d-flex align-items-center">
            <img :src="require(`images/icon/file.svg`)" alt="#">
            <div>
              <p class="message">
                {{ fileName }}
              </p>
              <p class="size">
                Size: {{ size }}
              </p>
            </div>
          </div>
          <p class="time">
            12:00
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
export default {
  name: 'ChatFile',
  components: {
    Row,
    Column
  },
  props: {
    fileName: {
      type: String,
      default: ''
    },
    size: {
      type: String,
      default: ''
    },
    isAdmin: {
      type: Boolean,
      default: true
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
  border-radius: 20px;
  font-size: 14px;
  padding: 16px;
  max-width: 240px;
  width: auto;
  p {
      margin : 0
  }
  &.chat-admin{
      border: 1px solid #8DCABE;
      box-sizing: border-box;
      border-radius: 20px;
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
  .size {
    font-size: 10px;
    font-weight: 500;
    color: #A0A3BD;
    }
}
</style>
