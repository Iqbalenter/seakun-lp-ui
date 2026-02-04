<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <Modal :is-show="showModal" title="Update Shipping Data" @onClose="onClose">
      <div>
        <Field
          v-model="shippingCompany"
          :value="shippingCompany"
          input-type="SelectOptions"
          :data-list="COURIER_COMPANY"
          label="Courier Company"
          name="shippingCompany"
        />
        <Field
          v-model="shippingType"
          label="shippingType"
          type="text"
          name="shippingType"
          rules="required"
        />
        <Field
          v-model="shippingCost"
          label="shippingCost"
          type="text"
          name="shippingCost"
          rules="required|numeric"
        />
        <Field
          v-model="senderName"
          label="senderName"
          type="text"
          name="senderName"
          rules="required"
        />
        <Field
          v-model="trackingNumber"
          label="trackingNumber"
          type="text"
          name="trackingNumber"
          rules="required"
        />
        <Field
          v-model="paymentDate"
          :value="paymentDate"
          label="Payment Date"
          input-type="DatePicker"
          name="paymentDate"
          rules="required"
        />
        <Field
          v-model="shippingDate"
          :value="shippingDate"
          label="Shipping Date"
          input-type="DatePicker"
          name="shippingDate"
          rules="required"
        />
        <Field
          v-if="!receiptFile"
          v-model="receiptFile"
          name="image"
          accept="image/*"
          label="Upload receipt"
          placeholder="Add image"
          input-type="InputFile"
          variant="long"
          :max="1"
          rules="required"
          @onUploadFile="onUploadImage"
        />
        <div v-if="receiptFile && imageUrl">
          <p>Receipt</p>
          <img class="receipt-img" :src="imageUrl" alt="receipt image">
        </div>
      </div>
      <template #modal-footer>
        <div class="w-100 d-flex justify-content-between">
          <Button
            :disabled="isLoading"
            @click="onClose"
          >
            Close
          </Button>
          <Button
            variant="primary"
            :is-loading="isLoading"
            @click="handleSubmit(onSubmitShippingData)"
          >
            Submit
          </Button>
        </div>
      </template>
    </Modal>
  </ValidationObserver>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required, numeric } from 'vee-validate/dist/rules'
import Modal from 'components/modal'
import { Field } from 'components/field'
import Button from 'components/button'
import { COURIER_COMPANY } from 'merchandise/constant/referential'
import moment from 'moment'

extend('required', {
  ...required,
  message: 'This field is required'
})

extend('numeric', {
  ...numeric,
  message: 'This field must consist of positive numbers only'
})

export default {
  components: {
    ValidationObserver,
    Modal,
    Field,
    Button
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
    }
  },
  data () {
    return {
      COURIER_COMPANY,
      shippingCompany: '',
      shippingType: '',
      shippingCost: null,
      shippingDate: moment().format('YYYY-MM-DD HH:mm:ss'),
      paymentDate: moment().format('YYYY-MM-DD HH:mm:ss'),
      senderName: '',
      trackingNumber: '',
      receiptFile: null,
      imageUrl: null
    }
  },
  methods: {
    onUploadImage (e) {
      const file = e.target.files[0]
      this.receiptFile = file
      this.imageUrl = URL.createObjectURL(file)
    },
    onClose () {
      this.resetForm()
      this.$emit('onClose')
    },
    resetForm () {
      this.shippingCompany = ''
      this.shippingType = ''
      this.shippingCost = null
      this.shippingDate = null
      this.paymentDate = null
      this.senderName = ''
      this.trackingNumber = ''
      this.receiptFile = null
      this.imageUrl = null
    },
    onSubmitShippingData () {
      const shippingDate = moment(this.shippingDate, 'YYYY-MM-DD HH:mm:ss').unix()
      const paymentDate = moment(this.paymentDate, 'YYYY-MM-DD HH:mm:ss').unix()
      this.$emit('onSubmitShippingData', this.dataOrder, {
        shippingCompany: this.shippingCompany,
        shippingType: this.shippingType,
        shippingCost: this.shippingCost,
        shippingDate,
        paymentDate,
        senderName: this.senderName,
        trackingNumber: this.trackingNumber,
        receiptFile: this.receiptFile
      })
    }
  }
}
</script>

<style>
.receipt-img {
  width: 200px;
  height: 200px;
  border-radius: 10px;
  object-fit: cover;
  object-position: center;
  overflow: hidden;
}
</style>
