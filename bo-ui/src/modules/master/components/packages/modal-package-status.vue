<template>
  <Modal :is-show="showModalPackageStatus" size="xl" title="Authentication Pin" @onClose="$emit('onClose')">
    <p class="mb-0">
      You're about to Turn <span v-if="dataPackage.isActive === 1">On</span><span v-else>Off</span> Package {{ dataPackage.name }}. Please enter the authentication pin.
    </p>
    <div>
      <Input
        v-model="password"
        class="mb-2"
        name="password"
        :error="error"
      />
    </div>
    <div v-if="dataPackage.isActive === 1">
      <Toggle
        v-model="isSendNotif"
        name="isSendNotif"
        :label="isSendNotif === 1? 'Send push notif' : 'Don\'t send push notif'"
        :true-value="1"
        :false-value="0"
        :checked="isSendNotif === 1"
      />
    </div>
    <div class="d-flex w-100 mt-4">
      <Button variant="outline-primary" class="w-100 mr-2" @click="$emit('onClose')">
        Cancel
      </Button>
      <Button :is-loading="isLoading" variant="primary" class="w-100" @click="onClickEditStatus">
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
import Toggle from 'components/input/togle'

export default {
  name: 'ModalPackageStatus',
  components: {
    Button,
    Input,
    Modal,
    Toggle
  },
  props: {
    showModalPackageStatus: {
      type: Boolean,
      default: false
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    dataPackage: {
      type: Object,
      default: () => ({})
    }
  },
  data: () => ({
    authPin,
    password: '',
    error: '',
    isSendNotif: 1
  }),
  watch: {
    dataOrder (val) {
      this.notes = val.notes
    }
  },
  methods: {
    onClickEditStatus () {
      if (this.password === this.authPin.L1) {
        const { uid, providerUid, providerName, name } = this.dataPackage
        const payload = {
          uid,
          isActive: this.dataPackage.isActive,
          isSendPushNotif: 0,
          // isSendPushNotif: this.dataPackage.isActive === 1 ? this.isSendNotif : 0,
          isVariantAffected: 1,
          providerUid,
          providerName,
          packageName: name
        }
        this.$emit('onSubmitPackageStatus', payload)
      } else if (this.password === '') {
        this.error = 'This field is required'
      } else {
        this.error = 'Wrong password'
      }
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
