<template>
  <Modal :is-show="showModal" title="Edit Order" @onClose="onCloseModalEdit">
    <ValidationObserver v-slot="{ handleSubmit }">
      <div class="pb-2">
        <Row class="">
          <Column class="">
            <Field
              v-model="dataOrderDetail.phoneNumber"
              :value="dataOrderDetail.phoneNumber"
              type="text"
              label="Phone Number"
              name="phoneNumber"
              rules="required"
            />
            <Field
              v-model="dataOrderDetail.email"
              :value="dataOrderDetail.email"
              type="text"
              label="Email"
              name="email"
              rules="required"
            />
            <Field
              v-model="dataOrderDetail.shippingAddress"
              :value="dataOrderDetail.shippingAddress"
              type="text"
              label="Shipping Address"
              name="shippingAddress"
              rules="required"
            />
            <Field
              v-model="dataOrderDetail.orderPrice"
              :value="dataOrderDetail.orderPrice"
              type="text"
              label="Order Price"
              name="orderPrice"
              rules="required"
            />
            <Field
              v-model="dataOrderDetail.shippingCost"
              :value="dataOrderDetail.shippingCost"
              type="text"
              label="Shipping Cost"
              name="shippingCost"
              rules="required"
            />
            <SelectOptions
              v-model="dataOrderDetail.courier"
              :init-value="dataOrderDetail.courier"
              :data-list="dataCouriers"
              label="Courier"
              name="courier"
            />
            <Field
              v-model="dataOrderDetail.receiptNumber"
              class="mt-3"
              :value="dataOrderDetail.receiptNumber"
              type="text"
              label="Receipt Number"
              name="receiptNumber"
            />
            <Field
              v-model="dataOrderDetail.notes"
              :value="dataOrderDetail.notes"
              type="text"
              label="Notes"
              name="notes"
            />
          </Column>
        </Row>
      </div>
      <div class="modal-footer justify-content-between">
        <Button
          :disabled="isLoading"
          @click="onCloseModalEdit"
        >
          Close
        </Button>
        <Button
          type="button"
          variant="primary"
          :is-loading="isLoading"
          @click="handleSubmit(onSubmitUpdateOrder)"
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
import { required, numeric } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal } from 'components/modal'
import { Field } from 'components/field'
import SelectOptions from 'components/input/select-options'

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
    SelectOptions
  },
  props: {
    showModal: {
      type: Boolean,
      default: false
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    dataOrder: {
      type: Object,
      default: () => {}
    },
    dataCouriers: {
      type: Array,
      default: () => []
    }
  },
  data: () => ({
    dataOrderDetail: {
      uid: '',
      phoneNumber: '',
      email: '',
      shippingAddress: '',
      notes: '',
      orderPrice: null,
      shippingCost: 0,
      courier: '',
      receiptNumber: ''
    }
  }),
  watch: {
    showModal (value) {
      if (value) {
        this.configValueForm()
      }
    }
  },
  methods: {
    onCloseModalEdit () {
      this.$emit('onCloseModalEdit')
    },
    onSubmitUpdateOrder () {
      const {
        dataOrderDetail: {
          uid,
          phoneNumber,
          email,
          shippingAddress,
          notes,
          orderPrice,
          shippingCost,
          courier,
          receiptNumber
        }
      } = this
      const payload = {
        uid,
        phoneNumber,
        email,
        shippingAddress,
        notes,
        orderPrice: parseInt(orderPrice),
        shippingCost: parseInt(shippingCost),
        courier,
        receiptNumber
      }
      this.$emit('onSubmitUpdateOrder', payload)
    },
    configValueForm () {
      if (this.dataOrder) {
        this.dataOrderDetail = {
          uid: this.dataOrder.uid,
          phoneNumber: this.dataOrder.customerPhone,
          email: this.dataOrder.customerEmail,
          shippingAddress: this.dataOrder.shippingAddress,
          notes: this.dataOrder.notes,
          orderPrice: this.dataOrder.payment.orderPrice,
          shippingCost: this.dataOrder.payment.shippingCost,
          courier: this.dataOrder.payment.courier,
          receiptNumber: this.dataOrder.payment.receiptNumber
        }
      }
    }
  }
}
</script>

<style>

</style>
