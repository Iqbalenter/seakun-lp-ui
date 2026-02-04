<template>
  <Modal :is-show="showModalNotes" size="xl" title="Notes" @onClose="$emit('onClose')">
    <p class="mb-0 break-words">
      {{ notes }}
    </p>
    <div class="d-flex justify-content-end w-100 mt-4">
      <Button variant="primary" class="w-50 float-right" @click="$emit('onClose')">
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
.break-words {
      word-break: break-word !important;
    }
</style>
