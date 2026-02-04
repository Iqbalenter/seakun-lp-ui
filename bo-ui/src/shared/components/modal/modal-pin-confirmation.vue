<template>
  <Modal :is-show="isShow" :title="title" @onClose="$emit('onClose')">
    <Field
      v-model="authenticationPin"
      :value="authenticationPin"
      label="Authentication Pin"
      type="text"
      name="authenticationPin"
    />

    <template #modal-footer class="button__wrapper">
      <Button variant="secondary" @click="$emit('onClose')">
        Cancel
      </Button>
      <Button :is-loading="isLoading" @click="onConfirmation">
        Confirm
      </Button>
    </template>
  </Modal>
</template>

<script>
import { Field } from 'components/field'
import Button from 'components/button'
import { Modal } from '../../../shared/components/modal'
import { authPin } from '../../../shared/constant/constant'

export default {
  components: {
    Modal,
    Field,
    Button
  },
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    isActive: {
      type: Number,
      default: 0
    },
    title: {
      type: String,
      default: ''
    },
    data: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      authPin,
      authenticationPin: ''
    }
  },

  methods: {
    onConfirmation () {
      if (this.authenticationPin === authPin.L2) {
        this.$emit('onConfirmation', this.data)
      } else {
        this.$notifier.showMessage({ content: 'Wrong pin', color: 'bg-danger', title: 'Error' })
      }
    }
  }

}
</script>
<style scoped>
.button__wrapper{
  display: flex;
  border-top: 1px solid #dee2e6;
  padding-top: 20px;
  justify-content: end;
  gap: 20px;
  margin-top: 32px;
}
.description{
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 500;
  height: 50px;
}
</style>
