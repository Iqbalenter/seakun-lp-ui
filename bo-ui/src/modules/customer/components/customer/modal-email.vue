<template>
  <Modal :is-show="showModalEmail" title="Edit Customer Email" @onClose="onChangeModalEmail">
    <ValidationObserver v-slot="{ handleSubmit }">
      <div>
        <div v-if="!isLoadingEditEmail">
          <!-- <Field
            v-model="dataCustomerDetail.name"
            :value="dataCustomerDetail.name"
            label="Name"
            type="text"
            name="name"
            rules="required|min:3"
            disabled
          /> -->
          <label>Email</label>
          <div>
            <Row class="form-row form-inline">
              <Column class="form-input col-6">
                <Field
                  v-model="dataCustomerDetail.email"
                  :value="dataCustomerDetail.email"
                  type="text"
                  name="email"
                  rules="required|min:3"
                />
              </Column>
              <Column class="form-input col-3">
                <Toggle
                  v-model="dataCustomerDetail.isActive"
                  name="active"
                  label="Active"
                  :true-value="1"
                  :false-value="0"
                  :checked="dataCustomerDetail.isActive === 1"
                />
              </Column>
            </Row>
          </div>
        </div>
      </div>
      <div class="modal-footer justify-content-between">
        <Button
          :disabled="isLoadingEditEmail"
          @click="onChangeModalEmail"
        >
          Close
        </Button>
        <Button
          type="button"
          variant="primary"
          :is-loading="isLoadingEditEmail"
          @click="handleSubmit(onSubmitUpdateCustomerEmail)"
        >
          Save changes
        </Button>
      </div>
    </ValidationObserver>
  </Modal>
</template>

<script>
import {
  Row,
  Column
} from 'components/grid/'
import { ValidationObserver, extend } from 'vee-validate'
import { required, min, numeric } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal } from 'components/modal'
import Toggle from 'components/input/togle'
import { Field } from 'components/field'
// import Column from '../../../../shared/components/grid/column.vue'

extend('min', {
  ...min,
  params: ['length'],
  message: 'The {_field_} field must have at least {length} characters'
})
extend('required', {
  ...required,
  message: 'This field is required'
})
extend('numeric', {
  ...numeric,
  message: 'This field must consist of positive numbers only'
})

export default {
  name: 'ModalCreat',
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
    showModalEmail: {
      type: Boolean,
      default: false
    },
    isLoadingEditEmail: {
      type: Boolean,
      default: false
    },
    dataCustomer: {
      type: Object,
      default: () => {}
    },
    isEditEmail: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    dataCustomerDetail: {
      uid: '',
      customerUid: '',
      email: '',
      isActive: false
    },
    dataCustomerUpdate: {
      uid: '',
      name: '',
      cusEmail: [{
        email: '',
        isActiveEmail: false
      }],
      cusPhone: [{
        phoneNumber: '',
        isActivePhone: false
      }]
    }
  }),
  watch: {
    showModalEmail (value) {
      this.configValueForm()
    }
  },
  mounted () {
    this.configValueForm()
  },
  methods: {
    onChangeModalEmail () {
      this.$emit('onChangeModalEmail')
    },
    onSubmitUpdateCustomerEmail () {
      const {
        dataCustomerDetail: {
          customerUid,
          uid,
          email,
          isActive
        }
      } = this
      this.$emit('onSubmitUpdateCustomerEmail', { customerUid, uid, email, isActive: isActive ? 1 : 0 })
    },
    configValueForm () {
      this.dataCustomerDetail = {
        uid: this.dataCustomer.uid,
        customerUid: this.dataCustomer.customerUid,
        email: this.dataCustomer.email,
        isActive: this.dataCustomer.isActive
      }
    }
  }
}
</script>

<style>

</style>
