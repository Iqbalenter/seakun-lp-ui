<template>
  <Modal :is-show="showModalChatUser" title="Chat User" @onClose="onCloseModalUser">
    <Button variant="primary">
      Copy Text
    </Button>
    <Button variant="outline-primary">
      Chat User
    </Button>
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
    showModalChatUser: {
      type: Boolean,
      default: true
    }

  },
  data: () => ({
    name: '',
    suffix: '',
    isActive: false
  }),
  methods: {

  }
}
</script>

<style>

</style>
