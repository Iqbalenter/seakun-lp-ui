<template>
  <div>
    <Modal :is-show="showModalCreate" title="Create User" @onClose="onCloseHandler">
      <ValidationObserver v-slot="{ handleSubmit }">
        <div>
          <Field
            v-model="dataUserDetail.username"
            :value="dataUserDetail.username"
            label="Username"
            type="email"
            name="username"
            rules="required|min:3"
            :disabled="isEdit"
          />
          <Field
            v-model="dataUserDetail.password"
            :value="dataUserDetail.password"
            label="Password"
            type="password"
            name="password"
            rules="required|min:5"
          />
          <Field
            v-model="dataUserDetail.retypePassword"
            :value="dataUserDetail.retypePassword"
            label="Re-type Password"
            type="password"
            name="retypePassword"
            rules="required|min:5|confirmed:password"
          />
          <Field
            v-model="pin"
            label="Enter Authentication Pin"
            name="pin"
            :rules="{required: true, min: 6, is: authPin.L2}"
            class="mt-2"
          />
        </div>
        <div class="modal-footer justify-content-between">
          <Button
            :disabled="isLoadingCreateUser"
            @click="onChangeModalCreate"
          >
            Close
          </Button>
          <Button
            v-if="isEdit"
            type="button"
            variant="primary"
            :is-loading="isLoadingCreateUser"
            @click="handleSubmit(onSubmitUpdateUser)"
          >
            Save changes
          </Button>
          <Button
            v-else
            type="button"
            variant="primary"
            :is-loading="isLoadingCreateUser"
            @click="handleSubmit(onSubmitCreateUser)"
          >
            Create User
          </Button>
        </div>
      </ValidationObserver>
    </Modal>
    <ModalConfirmation
      ref="modalConfirmation"
    />
  </div>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required, min, confirmed, is } from 'vee-validate/dist/rules'
import Button from 'components/button'
import Modal, { ModalConfirmation } from 'components/modal'
import { Field } from 'components/field'
import ObjectHelper from 'helper/utils/object'
import { authPin } from 'shared/constant/constant'

extend('min', {
  ...min,
  params: ['length'],
  message: 'The {_field_} field must have at least {length} characters'
})
extend('required', {
  ...required,
  message: 'This field is required'
})
extend('confirmed', {
  ...confirmed,
  message: 'This password must be the same with the above password'
})
extend('is', {
  ...is,
  message: 'Wrong pin'
})

export default {
  name: 'ModalCreate',
  components: {
    ValidationObserver,
    Field,
    Button,
    Modal,
    ModalConfirmation
  },
  props: {
    showModalCreate: {
      type: Boolean,
      default: false
    },
    isLoadingCreateUser: {
      type: Boolean,
      default: false
    },
    dataUser: {
      type: Object,
      default: () => {}
    },
    isEdit: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    authPin,
    dataUserDetail: {
      username: '',
      password: '',
      retypePassword: '',
      isCustomer: 0
    },
    dataDefaultModalCreate: {
      username: '',
      password: '',
      retypePassword: '',
      isCustomer: 0
    },
    pin: ''
  }),
  watch: {
    showModalCreate (value) {
      if (this.isEdit) {
        this.configValueForm()
      } else {
        this.dataUserDetail = { ...this.dataDefaultModalCreate }
      }
    }
  },
  methods: {
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    async onCloseHandler () {
      const { isEdit, dataDefaultModalCreate, dataUserDetail, dataUser } = this
      const formIsChange = !(isEdit ? ObjectHelper.isEquals(dataUserDetail, dataUser) : ObjectHelper.isEquals(dataUserDetail, dataDefaultModalCreate))
      if (formIsChange) {
        const confirmation = await this.$refs.modalConfirmation.show({
          title: 'Konfirmasi Batal',
          message: 'Apakah kamu yakin membatalkan menambahkan User? Data akan tidak tersimpan jika dibatalkan',
          okButton: 'Oke'
        })
        if (confirmation) {
          this.$emit('onChangeModalCreate')
        }
      } else {
        this.$emit('onChangeModalCreate')
      }
    },
    onSubmitCreateUser () {
      this.$emit('onSubmitCreateUser', this.dataUserDetail)
    },
    onSubmitUpdateUser () {
      this.$emit('onSubmitUpdateUser', this.dataUserDetail)
    },
    configValueForm () {
      if (this.isEdit) {
        const { dataUser } = this
        this.dataUserDetail = {
          username: dataUser.username,
          password: dataUser.password,
          retypePassword: dataUser.retypePassword,
          uid: dataUser.uid,
          isActive: dataUser.isActive,
          isCustomer: dataUser.isCustomer
        }
      }
    }
  }
}
</script>

<style>

</style>
