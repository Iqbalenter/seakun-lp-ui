<template>
  <Modal :is-show="showModalNotes" size="xl" title="Order Notes" @onClose="$emit('onClose')">
    <div>
      <p>{{ notes }}</p>
    </div>
    <div class="float-right w-50 mt-2">
      <Button variant="outline-primary" class="w-100 mr-2" @click="$emit('onClose')">
        Close
      </Button>
    </div>
  </Modal>
</template>
<script>
import Button from 'components/button'
import { Modal } from 'components/modal'

export default {
  name: 'ModalNotes',
  components: {
    Button,
    Modal
  },
  props: {
    showModalNotes: {
      type: Boolean,
      default: false
    },
    notes: {
      type: String,
      default: ''
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
