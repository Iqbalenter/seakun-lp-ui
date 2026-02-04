<template>
  <Modal :is-show="modalConfig.show" title="Create Product" @onClose="onClose">
    <ValidationObserver v-slot="{ handleSubmit }">
      <Field
        v-model="form.providerUid"
        :data-list="getProviderDropDown"
        input-type="SelectSearch"
        label="Provider"
        name="provider"
        rules="required"
        @onClickOption="onClickOptionsProvider"
      />

      <Field
        v-model="form.packageUid"
        :init-value="form.packageUid"
        :data-list="packageList"
        input-type="SelectSearch"
        label="Package"
        name="package"
        rules="required"
        @onClickOption="onClickOptionPackage"
      />
      <Field
        v-model="form.variantUid"
        :init-value="form.variantUid"
        :data-list="variantList"
        input-type="SelectSearch"
        label="Duration"
        name="variant"
        rules="required"
      />
      <Field
        v-model="form.discount"
        label="Discount"
        name="discount"
        type="number"
        rules="discountValue"
      />
      <Field
        v-model="form.flashSalePrice"
        label="Flash Sale Price"
        name="flashSalePrice"
        type="number"
        rules="required|minValue:1"
      />
      <Field
        v-model="form.quota"
        label="Quota"
        rules="required|minValue:1"
        name="quota"
        type="number"
      />
      <div class="d-flex justify-content-end block mt-4">
        <Button variant="secondary" version="new" size="sm" add-class="create-btn" @click="onClose">
          Cancel
        </Button>
        <Button version="new" size="sm" add-class="create-btn ml-4" @click="handleSubmit(onSubmit)">
          Save
        </Button>
      </div>
    </ValidationObserver>
  </Modal>
</template>

<script>
import { Modal } from 'components/modal'
import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import Button from 'components/button'
import Field from 'components/field/field.vue'
import { mapGetters } from 'vuex'
import MasterService from 'master/services'
import MasterOrderService from 'order/services/master'
import { toRupiah } from 'helper/utils/currency'
import FlashSaleService from '../../services'

extend('required', {
  ...required,
  message: 'This field is required'
})

extend('minValue', {
  validate (value) {
    return value >= 1
  },
  message: 'This field is required'
})
extend('discountValue', {
  validate (value) {
    return value >= 1 && value < 100
  },
  message: 'Discount must be between 1 and 99'
})

export default {
  components: {
    Modal,
    ValidationObserver,
    Button,
    Field
  },
  props: {
    modalConfig: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      MasterService,
      MasterOrderService,
      form: {
        providerUid: '',
        packageUid: '',
        quota: 0,
        discount: 0,
        flashSalePrice: 0,
        variantUid: ''
      },
      packageList: [],
      variantList: []
    }
  },
  computed: {
    ...mapGetters({
      getProviderDropDown: 'Provider/getProviderDropDown'
    })
  },
  watch: {
    modalConfig: {
      handler (config) {
        if (!config.show) {
          this.form = {
            providerUid: '',
            packageUid: '',
            quota: 0,
            discount: 0,
            flashSalePrice: 0,
            variantUid: ''
          }
          this.packageList = []
          this.variantList = []
        }
      }
    }
  },
  created () {
    this.MasterService = new MasterService(this)
    this.FlashSaleService = new FlashSaleService(this)
    this.MasterOrderService = new MasterOrderService(this)
  },
  methods: {
    toRupiah,
    async onSubmit () {
      try {
        this.$loadingBar.showLoading()
        const { variantUid, discount, quota, flashSalePrice } = this.form
        const { flashSaleUid } = this.modalConfig.data
        const payload = {
          flashSaleUid,
          packageVariantUid: variantUid,
          price: parseInt(flashSalePrice),
          discount: parseInt(discount),
          quotaLimit: parseInt(quota),
          maxPerUser: 1,
          isActive: 0
        }
        const res = await this.FlashSaleService.createFlashSaleProduct(payload)
        if (res.status === 201) {
          this.$notifier.showMessage({ content: 'Succesfully create new flash sale product', color: 'bg-success', title: 'Success' })
          this.$emit('refresh')
        }
      } catch (error) {
        const errorMessage = error?.response?.data?.message || 'Error Occured, please Try Again Later'
        this.$notifier.showMessage({ content: errorMessage, color: 'bg-danger', title: 'Error' })
        console.error({ error })
      } finally {
        this.$loadingBar.hideLoading()
      }
    },
    onClose () {
      this.$emit('close')
    },
    async onClickOptionsProvider (item) {
      try {
        if (item) {
          this.form.packageUid = ''
          this.packageList = []
          this.variantList = []
          this.packageList = await this.getPackageByUid(item.value)
        }
      } catch (error) {
        console.error(error)
      }
    },
    async getPackageByUid (uid) {
      try {
        this.$loadingBar.showLoading()
        const params = {
          limit: 10,
          page: 1,
          providerUid: uid
        }
        const fetchRes = await this.MasterService.getPackage(params)
        const data = fetchRes?.data?.data
        if (data) {
          const packageFormat = data.map(item => ({
            ...item,
            text: item?.name,
            key: `${item?.name} (${item.memberLimit} Member) `,
            value: item?.uid,
            slug: item?.providerSuffix
          }))
          return packageFormat
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.$loadingBar.hideLoading()
      }
    },
    async onClickOptionPackage (data) {
      try {
        this.$loadingBar.showLoading()
        const getRes = await this.MasterOrderService.getPackageVariant(data.uid)
        if (getRes.data.meta.code === 200) {
          const { data } = getRes.data
          const variantVormat = data.map(item => ({
            ...item,
            text: `${this.toRupiah(item?.grandTotal)} - ${item.duration} month`,
            key: `${this.toRupiah(item?.grandTotal)} - ${item.duration} month`,
            value: item?.uid
          }))
          this.variantList = variantVormat
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.$loadingBar.hideLoading()
      }
    }
  }
}
</script>
