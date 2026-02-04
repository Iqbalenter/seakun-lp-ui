<template>
  <Modal :is-show="showModalConfirmationPin" size="xl" title="Authentication Pin" @onClose="$emit('onClose')">
    <p class="mb-0">
      Please enter the authentication pin.
    </p>
    <div>
      <Input
        v-model="password"
        class="mb-2"
        name="password"
        :error="error"
      />
    </div>
    <div class="d-flex w-100 mt-4">
      <Button variant="outline-primary" class="w-100 mr-2" @click="$emit('onClose')">
        Cancel
      </Button>
      <Button variant="primary" class="w-100" @click="onClickConfirmPin">
        Confirm
      </Button>
    </div>
  </Modal>
</template>
<script>
import Button from 'components/button'
import Input from 'components/input/input'
import { Modal } from 'components/modal'
import { authPin } from 'shared/constant/constant'

export default {
  name: 'ModalPackageStatus',
  components: {
    Button,
    Input,
    Modal
  },
  props: {
    showModalConfirmationPin: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    authPin,
    password: '',
    error: ''
  }),
  methods: {
    onClickConfirmPin () {
      if (this.password === this.authPin.L1) {
        this.$emit('onSubmitConfirmPin')
      } else if (this.password === '') {
        this.error = 'This field is required'
      } else {
        this.error = 'Wrong pin'
      }
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
