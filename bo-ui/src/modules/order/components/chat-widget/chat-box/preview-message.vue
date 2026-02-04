<template>
  <div class="preview__container">
    <div class="message__wrapper">
      <div>
        <p class="name">
          {{ messageData.senderName }}
        </p>
        <p class="message">
          {{ messageData.message }}
        </p>
      </div>
      <!-- close btn -->
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style="cursor:pointer"
        @click="handleDelete"
      >
        <path d="M5.83398 5.83398L14.1673 14.1673M5.83398 14.1673L14.1673 5.83398" stroke="#B1AEAE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>
  </div>
</template>

<script>
import { mapMutations } from 'vuex'
export default {
  props: {
    messageData: {
      type: Object,
      default: () => {}
    }
  },
  mounted () {
    document.addEventListener('keydown', this.handleEscapeKey)
  },
  beforeDestroy () {
    document.removeEventListener('keydown', this.handleEscapeKey)
  },
  methods: {
    ...mapMutations({
      SET_MESSAGE_UID_TO_REPLY: 'chatWidget/SET_MESSAGE_UID_TO_REPLY'
    }),
    handleDelete () {
      this.SET_MESSAGE_UID_TO_REPLY(null)
    },
    handleEscapeKey (event) {
      if (event.key === 'Escape' || event.key === 'Esc') {
        this.handleDelete()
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

.message__wrapper{
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    border: 1px solid #00BA88;
    border-radius: 5px;
    background-color: #EDFFFA;
    margin-bottom: 20px;
}
.name{
    font-size: 14px;
    color: #00BA88;
    font-weight: 700;
}
.message{
    font-size: 14px;
    color: #2D2D2D;
    padding-top: 4px;
}

</style>
