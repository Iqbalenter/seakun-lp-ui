<template>
  <Modal
    :is-show="showModal"
    size="xl"
    title="Resend Message"
    @onClose="$emit('onClose')"
  >
    <div>
      <p>Failed to send message to:</p>
      <p class="data-order">
        Order: <b>{{ dataMessage.orderNumber }}</b>
      </p>
      <p class="data-order">
        Phone: <b>{{ dataMessage.phone }}</b>
      </p>
    </div>
    <div class="d-flex w-100 mt-4">
      <Button
        variant="outline-primary"
        class="w-100 mr-2"
        @click="$emit('onClose')"
      >
        Cancel
      </Button>
      <Button
        variant="primary"
        class="w-100"
        @click="onClickResendMessage(dataMessage)"
      >
        Resend
      </Button>
    </div>
  </Modal>
</template>
<script>
import Button from 'components/button'
import { Modal } from 'components/modal'

export default {
  name: 'ModalChatUser',
  components: {
    Button,
    Modal
  },
  props: {
    showModal: {
      type: Boolean,
      default: false
    },
    dataMessage: {
      type: Object,
      default: () => ({})
    }
  },
  methods: {
    onClickResendMessage (data) {
      this.$emit('onClickResendMessage', data)
    }
  }
}
</script>

<style lang="scss" scoped>
.data-order {
  margin: 0;
  line-height: 26px;
}
</style>
