<template>
  <div class="flah-sale-container">
    <div class="breadcrums-wrapper">
      <Breadcrumbs :menus="menuLinks" />
    </div>
    <Header
      @search="onSearchProduct"
      @click-limit="onChangeLimit"
      @click-sort="onClickSort"
      @status-change="onChangeStatus"
    />
    <Table
      :data="orderData"
      :is-loading="isFetchingList"
      @click-delete="onClickDelete"
    />
    <div class="footer__wrapper">
      <PaginationNew :pagination="orderData.pagination" @goToPage="goToPage" />
    </div>
  </div>
</template>

<script>
import Breadcrumbs from 'components/navigation/Breadcrumbs.vue'
import PaginationNew from 'components/pagination/new.vue'
import Header from '../components/transaction-list/header.vue'
import Table from '../components/transaction-list/table.vue'
import MasterService from '../services'

export default {
  components: {
    Header,
    Table,
    PaginationNew,
    Breadcrumbs
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      MasterService,
      isFetchingList: true,
      orderData: {
        list: [],
        pagination: {}
      },
      getListParams: {
        flashSaleVariantUid: '',
        page: 1,
        limit: 10
      },
      menuLinks:
       [
         { label: 'Flash Sale', to: '/flash-sale' },
         { label: 'Transaction List' }
       ]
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
        flashSaleVariantUid: uid
      }
      this.getFlashSaleOrders()
    } else {
      this.$router.push('/flash-sale')
    }
  },
  methods: {
    async getFlashSaleOrders () {
      try {
        this.isFetchingList = true
        const getRes = await this.MasterService.getFlashSaleOrders(this.getListParams)
        const { data, pagination } = getRes?.data
        this.orderData = {
          list: data,
          pagination
        }
      } catch (error) {
        console.error(error)
      } finally {
        this.isFetchingList = false
      }
    },
    async deleteFlashSaleOrder (uid) {
      try {
        this.isFetchingList = true
        const getRes = await this.MasterService.deleteFlashSaleOrder(uid)
        if (getRes) {
          this.getFlashSaleOrders()
        }
      } catch (error) {
        console.error(error)
        this.isFetchingList = false
      }
    },
    onClickDelete (data) {
      this.deleteFlashSaleOrder(data.uid)
    },
    goToPage (pageNumber) {
      this.getListParams = {
        ...this.getListParams,
        page: pageNumber
      }
      this.getFlashSaleOrders()
    },
    onSearchProduct (keyword) {
      this.getListParams = {
        ...this.getListParams,
        page: 1,
        name: keyword
      }
      this.getFlashSaleOrders()
    },
    onChangeLimit (limit) {
      this.getListParams = {
        ...this.getListParams,
        limit
      }
      this.getFlashSaleOrders()
    },
    onClickSort (sort) {
      this.getListParams = {
        ...this.getListParams,
        sort
      }
      this.getFlashSaleOrders()
    },
    onChangeStatus (status) {
      this.getListParams = {
        ...this.getListParams,
        isValid: status
      }
      this.getFlashSaleOrders()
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
