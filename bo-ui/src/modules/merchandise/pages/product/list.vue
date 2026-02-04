<template>
  <div class="p-5">
    <h2 class="mb-3">
      Merchandise Product
    </h2>
    <div class="card">
      <header>
        <div class="card-header d-flex align-items-center">
          <div class="form-inline">
            <Input
              v-model="productFilter.keyword"
              placeholder="Search product"
              @enterKey="onSearchProduct"
            />
          </div>
          <Button variant="primary" size="md" class="ml-2" @click="onSearchProduct">
            Search
          </Button>
          <Button
            variant="primary"
            size="md"
            class="ml-2"
            @click="isShowCreatProductModal = !isShowCreatProductModal"
          >
            Add Product
          </Button>
        </div>
      </header>

      <div class="card-body">
        <Table
          :products="product.list"
          :pagination="product.pagination"
          :is-loading="isLoading"
          @onClickPage="onClickPage"
        />
      </div>
    </div>
    <AddProduct
      :is-show="isShowCreatProductModal"
      @onClose="isShowCreatProductModal = !isShowCreatProductModal"
      @refresh="onSearchProduct"
    />
  </div>
</template>

<script>
import Table from 'merchandise/components/product/table.vue'
import Input from 'components/input/input'
import Button from 'components/button'
import MasterService from 'merchandise/services/master'
import AddProduct from '../../components/modal/AddProduct.vue'
export default {
  name: 'ProductList',
  components: {
    Input,
    Table,
    Button,
    AddProduct

  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      MasterService,
      product: {
        list: [],
        pagination: {}
      },
      productFilter: {
        page: 1,
        limit: 10,
        keyword: ''
      },
      selectedProduct: {},
      isLoading: true,
      isShowCreatProductModal: false
    }
  },
  mounted () {
    this.MasterServices = new MasterService()
    this.getProductList()
  },
  methods: {
    onClickPage (page) {
      this.productFilter.page = page
      this.getProductList()
    },
    onSearchProduct () {
      this.getProductList()
    },

    async getProductList () {
      this.isLoading = true
      const { MasterServices, productFilter } = this

      try {
        const fetchProduct = await MasterServices.getProduct(productFilter)
        if (fetchProduct.data) {
          const { data, pagination } = fetchProduct.data
          this.product = {
            list: data,
            pagination
          }
        }
      } catch (error) {
        console.error(error)
      }
      this.isLoading = false
    }
  }
}
</script>

<style>

</style>
