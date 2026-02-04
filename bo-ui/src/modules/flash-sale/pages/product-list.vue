<template>
  <div class="flah-sale-container">
    <div class="breadcrums-wrapper">
      <Breadcrumbs :menus="menuLinks" />
    </div>
    <Header
      @search="onSearchProduct"
      @click-limit="onChangeLimit"
      @click-create-product="onClickCreateProduct"
      @click-sort="onClickSort"
    />
    <Table
      :data="productData"
      :is-loading="isFetchingList"
      @click-order-list="onClickOrderList"
      @click-edit="onClickEdit"
      @changeProductStatus="onChangeProductStatus"
    />
    <div class="footer__wrapper">
      <PaginationNew :pagination="productData.pagination" @goToPage="goToPage" />
    </div>
    <CreateModal
      :modal-config="createModalConfig"
      @close="onCloseModal"
      @refresh="onRefresh"
    />
    <EditModal
      :modal-config="editModalConfig"
      @close="onCloseModal"
      @refresh="onRefresh"
    />
  </div>
</template>

<script>
import Breadcrumbs from 'components/navigation/Breadcrumbs.vue'
import PaginationNew from 'components/pagination/new.vue'
import Header from '../components/product-list/header.vue'
import Table from '../components/product-list/table.vue'
import CreateModal from '../components/product-list/create-modal.vue'
import MasterService from '../services'
import EditModal from '../components/product-list/edit-modal.vue'

export default {
  components: {
    Header,
    Table,
    PaginationNew,
    CreateModal,
    EditModal,
    Breadcrumbs
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      MasterService,
      isFetchingList: true,
      productData: {
        list: [],
        pagination: {}
      },
      defaultList: [],
      getListParams: {
        flashSaleUid: '',
        page: 1,
        limit: 20
      },
      createModalConfig: {
        showCreateModal: false,
        data: {}
      },
      editModalConfig: {
        show: false,
        data: {}
      },
      menuLinks:
       [
         { label: 'Flash Sale', to: '/flash-sale' },
         { label: 'Product List' }
       ]
    }
  },
  computed: {
    flashSaleUid () {
      return this.$route?.query?.uid ?? ''
    }
  },
  created () {
    this.MasterService = new MasterService(this)
  },
  mounted () {
    const { uid } = this.$route.query
    if (uid) {
      this.getListParams = {
        ...this.getListParams,
        flashSaleUid: uid
      }
      this.getFlashSaleProducts()
    } else {
      this.$router.push('/flash-sale')
    }
  },
  methods: {
    async getFlashSaleProducts () {
      try {
        this.isFetchingList = true
        const getRes = await this.MasterService.getFlashSaleProducts(this.getListParams)
        const { data, pagination } = getRes?.data
        this.productData = {
          list: data,
          pagination
        }
        this.defaultList = data
      } catch (error) {
        console.error(error)
      } finally {
        this.isFetchingList = false
      }
    },
    onClickCreateProduct () {
      this.createModalConfig = {
        show: true,
        data: {
          flashSaleUid: this.flashSaleUid
        }
      }
    },
    goToPage (pageNumber) {
      this.getListParams = {
        ...this.getListParams,
        page: pageNumber
      }
      this.getFlashSaleProducts()
    },
    onCloseModal () {
      this.createModalConfig = {
        show: false,
        data: {}
      }
      this.editModalConfig = {
        show: false,
        data: {}
      }
    },
    onRefresh () {
      this.onCloseModal()
      this.getFlashSaleProducts()
    },
    async onChangeProductStatus (data) {
      try {
        const params = {
          uid: data.flashSaleVariant.uid,
          payload: { isActive: data.setToActive }
        }

        const editRes = await this.MasterService.editFlashSaleVariant(params)
        if (editRes.status === 200) {
          this.$notifier.showMessage({ content: 'Product status has been successfully updated.', color: 'bg-success', title: 'Success' })
        }
      } catch (error) {
        const current = this.productData.list[data.index]

        this.$set(this.productData.list, data.index, {
          ...current,
          flashSaleVariant: {
            ...(current.flashSaleVariant || {}),
            isActive: data.isActive
          }
        })
        this.$notifier.showMessage({ content: 'Failed to update product status. Please try again.', color: 'bg-danger', title: 'Error' })

        console.error(error)
      }
    },
    onSearchProduct (keyword) {
      const name = keyword.trim().toLowerCase()

      if (!name) {
        this.productData.list = this.defaultList
        return
      }

      this.productData.list = this.defaultList.filter(item =>
        item.packageVariantDetail.providerName
          .toLowerCase()
          .includes(name)
      )
    },
    onChangeLimit (limit) {
      this.getListParams = {
        ...this.getListParams,
        limit
      }
      this.getFlashSaleProducts()
    },
    onClickSort (sort) {
      this.getListParams = {
        ...this.getListParams,
        sort
      }
      this.getFlashSaleProducts()
    },
    onClickOrderList (data) {
      const { uid } = data.flashSaleVariant
      this.$router.push({
        path: '/flash-sale/product-list/transaction-list',
        query: {
          uid
        }
      })
    },
    onClickEdit (data) {
      this.editModalConfig = {
        show: true,
        data
      }
    }
  }
}
</script>

<style scoped>
*{
  padding: 0px;
  margin: 0px;
}
.flah-sale-container{
  background-color: #E3F6F3;
  min-width: 100%;
  min-height: 100vh;
  padding: 57px 28px;
}
.footer__wrapper{
  background-color: #DBEFEC;
  height: 60px;
  width: 100%;
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
  display: flex;
  justify-content: center;
  padding: 0px 20px;
   margin-top: -17px;
}
.breadcrums-wrapper{
  margin-bottom: 20px;
}

</style>
