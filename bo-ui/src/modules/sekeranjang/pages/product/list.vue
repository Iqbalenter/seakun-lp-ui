<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6">
            <h1 class="m-0 text-dark">
              Sekeranjang Product
            </h1>
          </Column>
          <Column>
            <Button class="float-right" @click="onClickCreateProduct">
              <font-awesome-icon class="mr-1" icon="plus" />Add Product
            </Button>
          </Column>
        </Row>
        <Row class="mb-n4">
          <Column class="col-3">
            <InputSearch
              v-model="searchKeyword"
              placeholder="Search product id"
              @enterKey="onSearchProduct"
            />
          </Column>
          <Column class="col-2 px-1">
            <SelectOptions
              :init-value="filterProduct.isSeakun"
              variant="high"
              title="All Uploader"
              :data-list="uploaderList"
              @chooseOption="onClickOptionsUploader"
            />
          </Column>
          <Column class="col-2 px-1">
            <SelectOptions
              :init-value="filterProduct.isAvailable"
              variant="high"
              title="All Condition"
              :data-list="conditionList"
              @chooseOption="onClickOptionsCondition"
            />
          </Column>
        </Row>
      </Container>
    </div>

    <section class="content">
      <Container fluid>
        <Card>
          <template #card-header>
            <Row class="align-items-center">
              <Column>
                <Tabs>
                  <Tab :active="filterProduct.status == undefined" @click="onClickTab(undefined)">
                    All
                  </Tab>
                  <Tab :active="filterProduct.status === PRODUCT_STATUS.REGISTERED" @click="onClickTab(PRODUCT_STATUS.REGISTERED)">
                    Registered
                  </Tab>
                  <Tab :active="filterProduct.status === PRODUCT_STATUS.ACTIVE" @click="onClickTab(PRODUCT_STATUS.ACTIVE)">
                    Active
                  </Tab>
                  <Tab :active="filterProduct.status === PRODUCT_STATUS.INACTIVE" @click="onClickTab(PRODUCT_STATUS.INACTIVE)">
                    Inactive
                  </Tab>
                </Tabs>
              </Column>
              <Column class="col-3 text-right">
                <div class="">
                  Total Products: <span v-if="products.pagination && products.pagination.numOfResults"> {{ products.pagination.numOfResults }} </span> <span v-else>0</span>
                </div>
              </Column>
            </Row>
          </template>

          <template #card-body>
            <div class="product-grid">
              <template v-if="!products.loading">
                <template v-if="products.list && products.list.length > 0">
                  <ListItem
                    v-for="(item, id) in products.list"
                    :key="id"
                    :product="item"
                    @onClickUpdateProductStatus="onClickUpdateProductStatus"
                    @onClickOpenDetail="onClickOpenDetail"
                  />
                </template>
                <template v-else>
                  <ListItemEmpty class="grid-item-full" :is-default-state="isDefaultState" />
                </template>
              </template>
              <template v-else>
                <ListItemLoading />
                <ListItemLoading />
                <ListItemLoading />
                <ListItemLoading />
              </template>
            </div>

            <div v-if="products.list && products.list.length > 0">
              <Pagination
                :page="products.pagination.currentPage"
                :length="products.pagination.numOfPages "
                class="mt-5"
                @click="onClickPagination"
              />
            </div>
          </template>
        </Card>
      </Container>
    </section>

    <ModalConfirmation
      ref="modalConfirmation"
    />
  </div>
</template>

<script>
import Pagination from 'components/pagination'
import Card from 'components/card/card'
import { mapActions, mapGetters } from 'vuex'
import { Tabs, Tab } from 'components/tabs/'
import Button from 'components/button'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import { PRODUCT_STATUS, PRODUCT_SERVICE_REF_ID, PRODUCT, getProductStatusLabel } from 'sekeranjang/constant/referential'
import ListItem from 'sekeranjang/components/product/list/list-item.vue'
import ListItemLoading from 'sekeranjang/components/product/list/list-item-loading.vue'
import ListItemEmpty from 'sekeranjang/components/product/list/list-item-empty.vue'
import { ModalConfirmation } from 'components/modal'
import InputSearch from 'components/input/input-search'
import SelectOptions from 'components/input/select-options'

export default {
  name: 'SekeranjangProduct',
  components: {
    Button,
    Tabs,
    Tab,
    Container,
    Row,
    Column,
    Card,
    ListItem,
    ListItemLoading,
    ListItemEmpty,
    Pagination,
    ModalConfirmation,
    InputSearch,
    SelectOptions
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      PRODUCT_STATUS,
      PRODUCT_SERVICE_REF_ID,
      getProductStatusLabel,
      PRODUCT,
      isDefaultState: true,
      searchKeyword: '',
      uploaderList: [
        {
          text: 'By Seakun',
          value: '1'
        },
        {
          text: 'By Customer',
          value: '0'
        }
      ],
      conditionList: [
        {
          text: 'Available',
          value: '1'
        },
        {
          text: 'Expired',
          value: '0'
        }
      ]
    }
  },
  computed: {
    ...mapGetters({
      productDetail: 'sekeranjangProduct/getProductDetail',
      products: 'sekeranjangProduct/getProducts',
      filterProduct: 'sekeranjangProduct/getFilterProduct'
    })
  },
  watch: {
    filterProduct () {
      this.setQueryFromUrlToFilterProduct()
    }
  },
  mounted () {
    this.getQueryFromUrlToFilterProduct()
  },
  methods: {
    ...mapActions({
      applyFilterProduct: 'sekeranjangProduct/applyFilterProduct',
      fetchProduct: 'sekeranjangProduct/fetchProduct',
      fetchProductByUid: 'sekeranjangProduct/fetchProductByUid',
      updateProductStatus: 'sekeranjangProduct/updateProductStatus'
    }),
    onSearchProduct () {
      this.applyFilterProduct({ ...this.filterProduct, keyword: this.searchKeyword, page: 1 })
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    onClickOptionsUploader (uploader) {
      this.applyFilterProduct({ ...this.filterProduct, isSeakun: uploader, page: 1 })
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    onClickOptionsCondition (condition) {
      this.applyFilterProduct({ ...this.filterProduct, isAvailable: condition, page: 1 })
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    getQueryFromUrlToFilterProduct () {
      const { page, limit, search, status } = this.$route.query || {}
      const queryUrl = this.$route.query
      const keys = Object.keys(queryUrl)
      if (keys.length === 0) {
        this.isDefaultState = true
      } else {
        this.isDefaultState = false
        this.applyFilterProduct({
          ...this.filterProduct,
          search: search || '',
          page: page || 1,
          limit: limit || 10,
          status: status ? parseInt(status) : undefined
        })
      }
    },
    setQueryFromUrlToFilterProduct () {
      const { page, limit, search, status } = this.filterProduct
      const objQuery = {}
      if (status && status !== '') {
        objQuery.status = status
      }
      if (page && page !== undefined) {
        objQuery.page = page
      }
      if (limit && limit !== undefined) {
        objQuery.limit = limit
      }
      if (search && search !== '') {
        objQuery.search = search
      }
      if (status) {
        objQuery.status = status
      }

      this.isDefaultState = objQuery === {}

      this.$router.push({ query: objQuery })
    },
    onClickTab (tab) {
      this.applyFilterProduct({ ...this.filterProduct, page: 1, status: tab, search: '' })
    },
    onClickPagination (page) {
      this.applyFilterProduct({ ...this.filterProduct, page })
    },
    onClickOpenDetail (uid) {
      this.$router.push(`/sekeranjang/product/detail/${uid}`)
    },
    onClickCreateProduct () {
      this.$router.push('/sekeranjang/product/create')
    },
    async onClickUpdateProductStatus (product, status) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Confirmation',
        message: `Apakah kamu yakin mengubah product : ${product.sekeranjangCode} menjadi ${this.getProductStatusLabel(status)}?`,
        isDanger: false
      })
      if (confirmation) {
        this.updateProductStatus({ uid: product.uid, status })
      }
    }
  }
}
</script>

<style>
.product-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
  gap: 20px;
}
.grid-item-full {
  grid-column: 1 / span 2;
}
</style>
