<template>
  <Modal :is-show="isShow" title="Delete Testimony" @onClose="$emit('onClose')">
    <p>{{ description }}</p>

    <template #modal-footer class="button__wrapper">
      <Button variant="secondary" @click="$emit('onClose')">
        Cancel
      </Button>
      <Button :is-loading="isLoading" @click="onConfirmation">
        Delete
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
    isShow: {
      type: Boolean,
      default: false
    },

    data: {
      type: Object,
      default: () => {}
    }
  },
  computed: {
    description () {
      if (this.data) {
        const { name } = this.data
        return `Are you sure you want to delete this testimony: ${name}`
      }
      return ''
    }
  },
  methods: {
    onConfirmation () {
      this.$emit('delete', this.data)
    }
  }
}
</script>
