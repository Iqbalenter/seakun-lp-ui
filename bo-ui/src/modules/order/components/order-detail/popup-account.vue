<template>
  <Modal :is-show="showModal" title="Group Available" size="modal-xl" @onClose="onCloseModal">
    <AccountAvailable
      :data-order-detail="dataOrderDetail"
      :available-account-provider="availableAccountProvider"
      @onSelectAccount="onSelectAccount"
    />
  </Modal>
</template>

<script>
import { Modal } from 'components/modal'
import AccountAvailable from './account-available'

export default {
  name: 'ModalCreat',
  components: {
    Modal,
    AccountAvailable
  },
  props: {
    dataOrderDetail: {
      type: Object,
      default: () => ({})
    },
    showModal: {
      type: Boolean,
      default: false
    },
    availableAccountProvider: {
      type: Object,
      default: () => ({})
    }
  },
  data: () => ({
    name: '',
    suffix: '',
    isActive: false
  }),
  methods: {
    onCloseModal () {
      this.$emit('onCloseModal')
    },
    onSelectAccount (item, uid) {
      this.$emit('onSelectAccount', item, uid)
    }
  }
}
</script>

<style>

</style>
