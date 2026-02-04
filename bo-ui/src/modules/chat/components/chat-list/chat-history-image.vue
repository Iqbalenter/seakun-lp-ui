<template>
  <Row class="message-container">
    <Column>
      <div class="d-flex" :class="[isAdmin ? 'justify-content-end':'']">
        <div class=" d-block">
          <div class="image-file">
            <img class="w-100 h-100" :src="image" alt="no image found">
          </div>
          <p class="time mt-1" :class="[isAdmin ? 'text-right' : '']">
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
    image: {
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
  &.chat-customer{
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
}
.image-file {
    border-radius: 15px;
    overflow: hidden;
    max-width: 18rem;
    max-height: 18rem;
}
.time {
    font-size: 10px;
    color: #A0A3BD;
}
</style>
