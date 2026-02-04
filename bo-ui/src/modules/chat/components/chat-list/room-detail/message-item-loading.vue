<template>
  <div class="chat-message">
    {{ message }}
    <p>12:00</p>
  </div>
</template>

<script>
export default {
  name: 'ChatMessage',
  props: {
    message: {
      type: String,
      default: ''
    },
    isUser: {
      type: Boolean,
      default: true
    }
  }

}
</script>

  <style lang="scss" scoped>
  .chat-message {
    background: #F4F9F8;
    border-radius: 20px;
    font-size: 14px;
    padding: 16px;
  }
  </style>
