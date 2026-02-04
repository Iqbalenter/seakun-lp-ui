<template>
  <Modal :is-show="showModalRemove" title="Confirm Deactivate User" @onClose="onChangeModalRemove">
    <div class="text-center">
      Confirm to deactivate this user?
    </div>
    <div class="modal-footer justify-content-between">
      <Button
        @click="onChangeModalRemove"
      >
        Cancel
      </Button>
      <Button
        type="button"
        variant="primary"
        :is-loading="isLoadingRemoveUser"
        @click="onSubmitRemoveUser"
      >
        Confirm
      </Button>
    </div>
  </Modal>
</template>

<script>
import Button from 'components/button'
import Modal from 'components/modal'

export default {
  name: 'ModalRemove',
  components: {
    Button,
    Modal
  },
  props: {
    dataUser: {
      type: Object,
      default: () => {}
    },
    showModalRemove: {
      type: Boolean,
      default: false
    },
    isLoadingRemoveUser: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    dataUserDetail: {
      uid: ''
    }
  }),
  mounted () {
    this.configValueForm()
  },
  methods: {
    onChangeModalRemove () {
      this.$emit('onChangeModalRemove')
    },
    onSubmitRemoveUser () {
      this.$emit('onSubmitRemoveUser', this.dataUserDetail)
    },
    configValueForm () {
      const { dataUser } = this
      this.dataUserDetail = dataUser
      console.log(this)
    }
  }
}
</script>

<style>

</style>
