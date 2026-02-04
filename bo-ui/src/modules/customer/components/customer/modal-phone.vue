<template>
  <Modal :is-show="showModalPhone" title="Edit Customer Phone Number" @onClose="onChangeModalPhone">
    <ValidationObserver v-slot="{ handleSubmit }">
      <div>
        <div v-if="!isLoadingEditPhone">
          <!-- <Field
            v-model="dataCustomerDetail.name"
            :value="dataCustomerDetail.name"
            label="Name"
            type="text"
            name="name"
            rules="required|min:3"
            disabled
          /> -->
          <label>Phone Number</label>
          <div>
            <Row class="form-row form-inline">
              <Column class="form-input col-6">
                <Field
                  v-model="dataCustomerDetail.phoneNumber"
                  :value="dataCustomerDetail.phoneNumber"
                  type="number"
                  name="phoneNumber"
                  rules="required"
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
          :disabled="isLoadingEditPhone"
          @click="onChangeModalPhone"
        >
          Close
        </Button>
        <Button
          type="button"
          variant="primary"
          :is-loading="isLoadingEditPhone"
          @click="handleSubmit(onSubmitUpdateCustomerPhone)"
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
    showModalPhone: {
      type: Boolean,
      default: false
    },
    isLoadingEditPhone: {
      type: Boolean,
      default: false
    },
    dataCustomer: {
      type: Object,
      default: () => {}
    },
    isEditPhone: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    dataCustomerDetail: {
      uid: '',
      customerUid: '',
      phoneNumber: '',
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
    showModalPhone (value) {
      this.configValueForm()
    }
  },
  mounted () {
    this.configValueForm()
  },
  methods: {
    onChangeModalPhone () {
      this.$emit('onChangeModalPhone')
    },
    onSubmitUpdateCustomerPhone () {
      const {
        dataCustomerDetail: {
          customerUid,
          uid,
          phoneNumber,
          isActive
        }
      } = this
      this.$emit('onSubmitUpdateCustomerPhone', { customerUid, uid, phoneNumber, isActive: isActive ? 1 : 0 })
    },
    configValueForm () {
      this.dataCustomerDetail = {
        uid: this.dataCustomer.uid,
        customerUid: this.dataCustomer.customerUid,
        phoneNumber: this.dataCustomer.phoneNumber,
        isActive: this.dataCustomer.isActive
      }
    }
  }
}
</script>

<style>

</style>
