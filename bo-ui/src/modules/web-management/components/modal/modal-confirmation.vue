<template>
  <Modal :is-show="isShow" :title="title" @onClose="$emit('onClose')">
    <p>{{ description }}</p>

    <template #modal-footer class="button__wrapper">
      <Button variant="secondary" @click="$emit('onClose')">
        Cancel
      </Button>
      <Button :is-loading="isLoading" @click="onConfirmation">
        Save
      </Button>
    </template>
  </Modal>
</template>

<script>
import Button from 'components/button'
import { Modal } from '../../../../shared/components/modal'
export default {
  components: {
    Modal,
    Button
  },
  props: {
    isLoading: {
      type: Boolean,
      default: false
    },
    title: {
      type: String,
      default: ''
    },
    description: {
      type: String,
      default: ''
    },
    isShow: {
      type: Boolean,
      default: false
    },

    data: {
      type: Object,
      default: () => {}
    }
  },
  methods: {
    onConfirmation () {
      this.$emit('onConfirmation', this.data)
    }
  }
}
</script>
