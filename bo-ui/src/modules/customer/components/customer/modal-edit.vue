<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <Modal :is-show="showModalEdit" title="Edit Customer" @onClose="onChangeModalEdit">
      <div>
        <Row class="">
          <Column class="">
            <Field
              v-model="dataCustomerDetail.name"
              :value="dataCustomerDetail.name"
              type="text"
              label="Name"
              name="name"
              rules="required"
            />
            <Field
              v-model="dataCustomerDetail.email"
              :value="dataCustomerDetail.email"
              type="text"
              label="Email"
              name="email"
              rules="required"
            />
            <Field
              v-model="dataCustomerDetail.phoneNumber"
              :value="dataCustomerDetail.phoneNumber"
              type="text"
              label="Phone Number"
              name="phoneNumber"
              rules="required"
            />
            <Toggle
              v-model="dataCustomerDetail.blocked"
              name="blacklisted"
              label="Black-listed"
              :true-value="1"
              :false-value="0"
              :checked="dataCustomerDetail.blocked === 1"
            />
          </Column>
        </Row>
      </div>
      <div v-if="dataUser">
        <hr>
        <p>Login Attempt: {{ dataUser.loginAttempt }}</p>
        <p>Reason: {{ dataUser.loginAttemptReason }}</p>
      </div>
      <template #modal-footer>
        <div class="w-100 d-flex justify-content-between">
          <Button
            :disabled="isLoadingEditCustomer || !dataUser"
            @click="$emit('onResetLoginAttempt', dataUser.uid)"
          >
            Reset Login Attempt
          </Button>
          <Button
            type="button"
            variant="primary"
            :is-loading="isLoadingEditCustomer"
            @click="handleSubmit(onSubmitUpdateCustomer)"
          >
            Save changes
          </Button>
        </div>
      </template>
    </Modal>
  </ValidationObserver>
</template>

<script>
import {
  Row,
  Column
} from 'components/grid/'
import { ValidationObserver, extend } from 'vee-validate'
import { required, numeric } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal } from 'components/modal'
import Toggle from 'components/input/togle'
import { Field } from 'components/field'

extend('required', {
  ...required,
  message: 'This field is required'
})
extend('numeric', {
  ...numeric,
  message: 'This field must consist of positive numbers only'
})

export default {
  name: 'ModalEdit',
  components: {
    ValidationObserver,
    Row,
    Column,
    Field,
    Button,
    Modal,
    Toggle
  },
  props: {
    showModalEdit: {
      type: Boolean,
      default: false
    },
    isLoadingEditCustomer: {
      type: Boolean,
      default: false
    },
    dataCustomer: {
      type: Object,
      default: () => {}
    },
    dataUser: {
      type: Object,
      default: () => {}
    }
  },
  data: () => ({
    dataCustomerDetail: {
      uid: '',
      name: '',
      blocked: 0,
      email: '',
      phoneNumber: '',
      user: null
    }
  }),
  watch: {
    showModalEdit (value) {
      this.configValueForm()
    }
  },
  mounted () {
    this.configValueForm()
  },
  methods: {
    onChangeModalEdit () {
      this.$emit('onChangeModalEdit')
    },
    onSubmitUpdateCustomer () {
      const {
        dataCustomerDetail: {
          uid,
          name,
          blocked,
          email,
          phoneNumber
        }
      } = this
      const payload = {
        uid,
        name,
        blocked,
        email,
        phoneNumber
      }
      this.$emit('onSubmitUpdateCustomer', payload)
    },
    configValueForm () {
      this.dataCustomerDetail = {
        uid: this.dataCustomer.uid,
        name: this.dataCustomer.name,
        email: this.dataCustomer.email,
        phoneNumber: this.dataCustomer.phoneNumber,
        blocked: this.dataCustomer.isBlocked
      }
    }
  }
}
</script>

<style>

</style>
