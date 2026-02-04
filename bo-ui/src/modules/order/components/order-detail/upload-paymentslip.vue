<template>
  <div>
    <FileInput
      v-if="popFile == null ||popFile == undefined "
      accept=".jpg,.jpeg,.png"
      :max-size="2000"
      label="Payment Slip"
      @onUploadImage="onUploadImage"
    />
    <img v-if="popFile !== null" class="w-100" :src="`${ASSETS_URL}/${popFile}`">
  </div>
</template>

<script>
import FileInput from 'components/input/file-input'
import OrderServices from 'order/services'
import { ASSETS_URL } from 'shared/constant/api.constant'

export default {
  name: 'UploadPaymentSlip',
  components: {
    FileInput
  },
  props: {
    customerUid: {
      type: String,
      default: ''
    },
    email: {
      type: String,
      default: ''
    },
    orderUid: {
      type: String,
      default: ''
    },
    popFile: {
      type: String,
      default: null
    }
  },
  data: () => ({
    OrderServices,
    ASSETS_URL
  }),
  mounted () {
    this.OrderServices = new OrderServices(this)
  },
  methods: {
    onUploadImage (file) {
      const { fetchUploadImage } = this
      console.log(file)
      fetchUploadImage(file[0])
    },
    async fetchUploadImage (flie) {
      const { OrderServices, email, orderUid, customerUid } = this
      this.$loadingBar.showLoading()
      try {
        const fetchUploadImage = await OrderServices.uploadPaymentSlip({
          file: flie,
          email,
          orderUid,
          customerUid
        })
        if (fetchUploadImage.data.meta.status === 200) {
          const imageUrl = fetchUploadImage.data.meta.message
          this.$emit('onUploadImage', imageUrl)
        }
      } catch (error) {
        console.log(error)
      }
      this.$loadingBar.hideLoading()
    }
  }
}
</script>

<style>

</style>
