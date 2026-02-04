<template>
  <Modal :is-show="showModalNotes" size="xl" title="Edit Notes" @onClose="$emit('onClose')">
    <div>
      <textarea
        v-model="notes"
        style="width: 100%"
        class="form-control my-2"
        name="notes"
        rows="6"
      />
    </div>
    <div class="d-flex w-100 mt-4">
      <Button variant="outline-primary" class="w-100 mr-2" @click="$emit('onClose')">
        Cancel
      </Button>
      <Button variant="primary" class="w-100" @click="onClickEditNotes">
        Save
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
    showModalNotes: {
      type: Boolean,
      default: false
    },
    dataOrder: {
      type: Object,
      default: () => ({})
    }
  },
  data: () => ({
    notes: ''
  }),
  watch: {
    dataOrder (val) {
      this.notes = val.notes
    }
  },
  methods: {
    onClickEditNotes () {
      const params = {
        orderUid: this.dataOrder.uid,
        notes: this.notes
      }
      this.$emit('onClickEditNotes', params)
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
