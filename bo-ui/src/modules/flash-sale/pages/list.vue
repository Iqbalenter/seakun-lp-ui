<template>
  <div class="flah-sale-container">
    <Header
      @search="onSearchFlashSale"
      @click-limit="onChangeLimit"
      @click-sort="onClickSort"
    />
    <Table
      :data="flashSaleData"
      :is-loading="isFetchingList"
      @click-product-list="handleAction"
      @click-edit="handleAction"
      @changeFlashSaleStatus="onChangeFlashSaleStatus"
    />
    <div class="footer__wrapper">
      <PaginationNew :pagination="flashSaleData.pagination" @goToPage="goToPage" />
    </div>
  </div>
</template>

<script>
import PaginationNew from 'components/pagination/new.vue'
import Header from '../components/flash-sale-list/header.vue'
import Table from '../components/flash-sale-list/table.vue'
import MasterService from '../services'
export default {
  components: {
    Header,
    Table,
    PaginationNew
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      MasterService,
      flashSaleData: {
        list: [],
        pagination: {}
      },
      getListParams: {
        page: 1,
        limit: 10,
        sort: ''
      },
      isFetchingList: true

    }
  },
  created () {
    this.MasterService = new MasterService(this)
  },
  mounted () {
    this.getFlashSaleList()
  },
  methods: {
    async getFlashSaleList () {
      try {
        this.isFetchingList = true
        const getRes = await this.MasterService.getFlashSaleList(this.getListParams)
        const { data, pagination } = getRes?.data
        this.flashSaleData = {
          list: data,
          pagination
        }
      } catch (error) {
        this.flashSaleData = {
          list: [],
          pagination: {}
        }
        console.error(error)
      } finally {
        this.isFetchingList = false
      }
    },
    goToPage (pageNumber) {
      this.getListParams = {
        ...this.getListParams,
        page: pageNumber
      }
      this.getFlashSaleList()
    },
    handleAction (data) {
      const path = data.isEdit ? '/flash-sale/form' : 'flash-sale/product-list'
      this.$router.push({
        path,
        query: {
          uid: data.uid
        }
      })
    },
    async onChangeFlashSaleStatus (data) {
      try {
        const { uid } = data
        const params = {
          uid,
          payload: { isActive: data.setToActive }
        }
        const editRes = await this.MasterService.editFlashSale(params)
        if (editRes.status === 200) {
          this.$notifier.showMessage({ content: 'Flash sale status has been successfully updated.', color: 'bg-success', title: 'Success' })
        }
      } catch (error) {
        this.$set(this.flashSaleData.list, data.index, {
          ...this.flashSaleData.list[data.index],
          isActive: data.isActive
        })
        this.$notifier.showMessage({ content: 'Failed to update flash sale status. Please try again.', color: 'bg-danger', title: 'Error' })

        console.error(error)
      }
    },
    onSearchFlashSale (keyword) {
      this.getListParams = {
        ...this.getListParams,
        page: 1,
        name: keyword
      }
      this.getFlashSaleList()
    },
    onChangeLimit (limit) {
      this.getListParams = {
        ...this.getListParams,
        limit
      }
      this.getFlashSaleList()
    },
    onClickSort (sort) {
      this.getListParams = {
        ...this.getListParams,
        sort
      }
      this.getFlashSaleList()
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

</style>
