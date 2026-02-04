<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6">
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb">
                <li class="breadcrumb-item">
                  <a href="/order">Order</a>
                </li>
                <li class="breadcrumb-item">
                  <a href="#">Detail </a>
                </li>
              </ol>
            </nav>
          </Column>
        </Row>
        <Row>
          <Column class="col-sm-6">
            <h1 class="m-0 text-dark">
              Order
            </h1>
          </Column>
          <Column class="col-sm-6" />
        </Row>
      </Container>
    </div>
    <Container v-if="isLoadingOrderData" fluid>
      <OrderDetailLoading />
    </Container>
    <Container v-else fluid>
      <GeneralInformation
        :data-order="dataOrder"
        :is-loading-order-data="isLoadingOrderData"
        @onSubmitUpdateStatus="onSubmitUpdateStatus"
      />
      <FormDetailOrder
        v-if="dataOrder.status.value !== 'Registered'"
        :data-order-detail="dataOrder"
        :is-loading-order-data="isLoadingOrderData"
        :available-account-provider="availableAccountProvider"
        :seakun-bank-list="seakunBankList"
        @onCLickPaginationAvailableProvider="availableAccountProvider"
        @onSubmitFormOrder="onSubmitFormOrder"
      />
    </Container>
    <!-- <Loading
      :is-show="true"
    /> -->
  </div>
</template>

<script>
import {
  Container,
  Row,
  Column
} from 'components/grid/'

import OrderServices from 'order/services'
import MasterServices from 'master/services'
import moment from 'moment'
import GeneralInformation from 'order/components/order-detail/general-information'
import FormDetailOrder from 'order/components/order-detail/form'
import OrderDetailLoading from 'order/components/order-detail/order-detail-loading'

export default {
  name: 'Package',
  components: {
    Container,
    Row,
    Column,
    GeneralInformation,
    FormDetailOrder,
    OrderDetailLoading
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data: () => ({
    OrderServices,
    MasterServices,
    activeTab: 'ALL',
    dataOrder: {},
    availableAccountProvider: {},
    seakunBankList: [],
    paramAccountProvider: {
      limit: 5,
      page: 1
    },
    showModalCreate: false,
    isLoadingOrderData: true,
    moment
  }),
  created () {
    this.OrderServices = new OrderServices(this)
    this.MasterServices = new MasterServices(this)
    this.getSeakunBank()
    this.getOrderbyId()
  },
  methods: {
    async getOrderbyId () {
      this.isLoadingOrderData = true
      const { OrderServices } = this
      try {
        const fetchOrderList = await OrderServices.getOrderById(this.$route.params.id)
        if (fetchOrderList.data) {
          const { data } = fetchOrderList.data
          this.dataOrder = {
            ...data
          }
          this.$loadingBar.showLoading()
          // await this.getDataPackage(data.packageUid)
          await this.getAvailableAccountByProvider()
          this.$loadingBar.hideLoading()
        } else {
          throw new Error(fetchOrderList)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error Occured, Please Try Again Later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingOrderData = false
    },
    async getAvailableAccountByProvider () {
      const { MasterServices, dataOrder, paramAccountProvider } = this
      try {
        const fetchAvailableAccount = await MasterServices.getAvailableAccountByProvider(dataOrder.package.providerUid, paramAccountProvider.page)
        if (fetchAvailableAccount.data) {
          this.availableAccountProvider = fetchAvailableAccount.data
        }
      } catch (error) {

      }
    },
    async getSeakunBank () {
      const { MasterServices } = this
      try {
        const fetchSeakunBank = await MasterServices.getPaymentBankSeakun(1, 100)
        if (fetchSeakunBank.data) {
          const { data } = fetchSeakunBank.data
          this.seakunBankList = data?.map(value => ({ ...value, value: value.uid, text: value.value }))
        }
      } catch (error) {
        console.log(error)
      }
    },
    onCllickPagination ({ page }) {
      this.paramAccountProvider = { ...this.paramAccountProvider, page }
      this.getAvailableAccountByProvider()
    },
    async onSubmitFormOrder (dataOrder) {
      const { OrderServices } = this
      try {
        // const { expiredAt, reminderAt, status, price, discount, subscriptionDuration, popFile, account, accountUid } = dataOrder
        const fetchUpdateOrder = await OrderServices.updateOrder(this.$route.params.id, dataOrder)
        if (fetchUpdateOrder.data) {
          const metaMessage = fetchUpdateOrder.data.meta
          if (metaMessage.status === 200) {
            this.$notifier.showMessage({ content: 'Order updated successfully', color: 'bg-success', title: 'Succes' })
            this.getOrderbyId()
          } else {
            this.$notifier.showMessage({ content: metaMessage.message, color: 'bg-danger', title: 'Error' })
          }
        }
        console.log(fetchUpdateOrder)
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.log(error)
      }
      console.log(dataOrder)
    },
    async getDataPackage (uid) {
      const { MasterServices, dataOrder } = this
      try {
        const fetchPackagebyId = await MasterServices.getPackageById(uid)
        if (fetchPackagebyId.data?.data) {
          const dataPackage = fetchPackagebyId.data?.data
          this.dataOrder = {
            ...dataOrder,
            packageUid: uid,
            isHost: dataPackage.isHost
          }
        }
      } catch (error) {
        console.log(error)
      }
    },
    async onSubmitUpdateStatus () {
      const { OrderServices } = this
      try {
        await OrderServices.updateOrderStatus(this.$route.params.id, 2)
        this.$notifier.showMessage({ content: 'Status updated successfully', color: 'bg-success', title: 'Success' })
        this.getOrderbyId()
      } catch (err) {
        console.log(err)
        this.$notifier.showMessage({ content: 'Failed to update Status Order, Please try again later', color: 'bg-danger', title: 'Error' })
      }
    }
  }
}
</script>

<style>

</style>
