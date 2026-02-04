<template>
  <div
    v-if="!isFetchingProductDetails && product"
    class="product__container"
  >
    <ProductPreview
      :product-images="product.productImages"
      :product-uid="productUid"
      :product-variants="product.productVariants"
      @getProduct="getProductDetails"
      @onRefresh="getProductDetails"
    />

    <ProductDetails :product-details="product" />
  </div>
</template>

<script>
import MasterService from 'merchandise/services/master'
import ProductPreview from '../../components/details/ProductPreview.vue'
import ProductDetails from '../../components/details/ProductDetails.vue'

export default {
  components: {
    ProductPreview,
    ProductDetails

  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      MasterService,
      productUid: null,
      product: {},
      isFetchingProductDetails: true
    }
  },
  mounted () {
    this.MasterService = new MasterService()
    const { id } = this.$route.params
    if (id) {
      this.productUid = id
      this.getProductDetails()
      // this.getProductDetails = await this.getProductDetails()
    }
  },
  methods: {
    async getProductDetails () {
      try {
        this.isFetchingProductDetails = true
        const { MasterService, productUid } = this

        const getRes = await MasterService.getProductByUid(productUid)

        if (getRes) {
          const { data } = getRes.data

          if (data) {
            this.product = data
          }
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error({ error })
      }
      this.isFetchingProductDetails = false
    }
  }
}
</script>
<style scoped>
.product__container{
  padding: 24px 32px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 40px;
}
</style>
