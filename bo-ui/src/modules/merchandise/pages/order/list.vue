<template>
  <div class="p-5">
    <h2 class="mb-3">
      Merchandise Order
    </h2>
    <div class="bg-white px-4 py-1 border">
      <Tabs>
        <Tab :active="orderFilter.status == undefined" @click="onClickTab(undefined)">
          All
        </Tab>
        <Tab :active="orderFilter.status === MERCH_ORDER_STATUS.REGISTERED" @click="onClickTab(MERCH_ORDER_STATUS.REGISTERED)">
          Registered
        </Tab>
        <Tab :active="orderFilter.status=== MERCH_ORDER_STATUS.PAID" @click="onClickTab(MERCH_ORDER_STATUS.PAID)">
          Paid
        </Tab>
        <Tab :active="orderFilter.status=== MERCH_ORDER_STATUS.ON_PROCESS" @click="onClickTab(MERCH_ORDER_STATUS.ON_PROCESS)">
          On Process
        </Tab>
        <Tab :active="orderFilter.status=== MERCH_ORDER_STATUS.SHIPPING" @click="onClickTab(MERCH_ORDER_STATUS.SHIPPING)">
          Shipping
        </Tab>
        <Tab :active="orderFilter.status=== MERCH_ORDER_STATUS.DELIVERED" @click="onClickTab(MERCH_ORDER_STATUS.DELIVERED)">
          Delivered
        </Tab>
        <Tab :active="orderFilter.status=== MERCH_ORDER_STATUS.COMPLETE" @click="onClickTab(MERCH_ORDER_STATUS.COMPLETE)">
          Complete
        </Tab>
        <Tab :active="orderFilter.status=== MERCH_ORDER_STATUS.CANCEL" @click="onClickTab(MERCH_ORDER_STATUS.CANCEL)">
          Cancel
        </Tab>
      </Tabs>
    </div>
    <div v-if="isLoadingGetOrders" class="mt-3">
      <OrderCardLoading v-for="(counter, id) in [1,2,3,4,5]" :key="id" />
    </div>
    <div v-else-if="orders.list.length === 0">
      <EmptyCard />
    </div>
    <template v-else>
      <OrderCard
        v-for="(order, id) in orders.list"
        :key="id"
        :order="order"
        class="mt-3"
        @onClickProcess="onClickUpdateOrderStatus"
        @onClickShipping="onClickShipping"
        @onClickDelivered="onClickSetToDelivered"
      />
    </template>

    <div v-if="!isLoadingGetOrders && orders && orders.list && orders.list.length > 0" class="">
      <Pagination
        :page="orders.pagination.currentPage"
        :length="orders.pagination.numOfPages "
        class="pt-4"
        @click="onClickPagination"
      />
    </div>

    <ModalEditShipping
      :show-modal="isShowModalShipping"
      :data-order="selectedOrder"
      :is-loading="isLoadingUpdate"
      @onClose="isShowModalShipping = false"
      @onSubmitShippingData="updateOrderShipping"
    />

    <ModalEditDelivered
      :show-modal="isShowModalDelivered"
      :data-order="selectedOrder"
      :is-loading="isLoadingUpdate"
      @onClose="isShowModalDelivered = false"
      @onSubmitSetStatusDelivered="updateOrderDelivered"
    />

    <ModalConfirmation
      ref="modalConfirmation"
    />
  </div>
</template>

<script>
import OrderService from 'merchandise/services'
import OrderCard from 'merchandise/components/order/order-card.vue'
import EmptyCard from 'merchandise/components/order/empty-card.vue'
import OrderCardLoading from 'merchandise/components/order/order-card-loading.vue'
import ModalEditDelivered from 'merchandise/components/order/modal-edit-delivered.vue'
import ModalEditShipping from 'merchandise/components/order/modal-edit-shipping.vue'
import { ModalConfirmation } from 'components/modal'
import { Tabs, Tab } from 'components/tabs/'
import Pagination from 'components/pagination'
import { getMerchOrderStatusLabel, MERCH_ORDER_STATUS } from 'merchandise/constant/referential.js'

export default {
  name: 'Merchandise',
  components: {
    OrderCard,
    OrderCardLoading,
    ModalConfirmation,
    ModalEditDelivered,
    ModalEditShipping,
    Tabs,
    Tab,
    Pagination,
    EmptyCard
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      OrderService,
      MERCH_ORDER_STATUS,
      orderFilter: {
        page: 1,
        limit: 10,
        status: undefined
      },
      orders: {
        list: [],
        pagination: {}
      },
      selectedOrder: {},
      isLoadingGetOrders: true,
      isShowModalShipping: false,
      isShowModalDelivered: false,
      isLoadingUpdate: false
    }
  },
  mounted () {
    this.OrderServices = new OrderService()
    this.getOrders()
  },
  methods: {
    onClickTab (tab) {
      this.orderFilter.status = tab
      this.getOrders()
    },
    onClickPagination (page) {
      this.orderFilter.page = page
      this.getOrders()
    },
    onClickShipping (order) {
      this.selectedOrder = order
      this.isShowModalShipping = true
    },
    onClickSetToDelivered (order) {
      this.selectedOrder = order
      this.isShowModalDelivered = true
    },
    async getOrders () {
      this.isLoadingGetOrders = true
      try {
        const response = await this.OrderServices.getOrder(this.orderFilter)
        if (response.data) {
          const { data, pagination } = response.data
          this.orders = {
            list: data,
            pagination
          }
        } else {
          throw new Error('Failed to fetch orders')
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingGetOrders = false
    },
    async onClickUpdateOrderStatus (order, status) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Confirmation',
        message: `Apakah kamu yakin mengubah order : ${order.orderNumber} menjadi ${this.getMerchOrderStatusLabel(status)}?`
      })
      if (confirmation) {
        this.updateOrderStatus({ uid: order.uid, status })
      }
    },
    async updateOrderStatus (payload) {
      this.isLoadingUpdate = true
      try {
        const response = await this.OrderServices.updateOrderStatus(payload.uid, payload)
        if (response.data) {
          this.getOrders()
        } else {
          throw new Error('Failed to update order status')
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingUpdate = false
    },
    async updateOrderShipping (order, payload) {
      this.isLoadingUpdate = true
      const formData = new FormData()
      formData.append('shippingCompany', payload.shippingCompany)
      formData.append('shippingType', payload.shippingType)
      formData.append('shippingCost', payload.shippingCost)
      formData.append('senderName', payload.senderName)
      formData.append('shippingTrackingNumber', payload.trackingNumber)
      formData.append('paymentDate', payload.paymentDate)
      formData.append('shippingDate', payload.shippingDate)
      formData.append('file', payload.receiptFile)
      try {
        const response = await this.OrderServices.updateOrderShipment(order.uid, formData)
        if (response.data) {
          this.getOrders()
        } else {
          throw new Error('Failed to update order status shipping')
        }
      } catch (error) {
        console.log(error)
      }
      this.isShowModalShipping = false
      this.isLoadingUpdate = false
    },
    async updateOrderDelivered (payload) {
      this.isLoadingUpdate = true
      try {
        const response = await this.OrderServices.updateOrderDelivered(payload.uid, payload)
        if (response.data) {
          this.getOrders()
        } else {
          throw new Error('Failed to update order status')
        }
      } catch (error) {
        console.log(error)
      }
      this.isShowModalDelivered = false
      this.isLoadingUpdate = false
    },
    getMerchOrderStatusLabel
  }
}
</script>

<style>

</style>
