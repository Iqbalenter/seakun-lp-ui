<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6">
            <h1 class="m-0 text-dark">
              Sekeranjang Order
            </h1>
          </Column>
        </Row>
      </Container>
    </div>

    <section class="content">
      <Container fluid>
        <Card>
          <template #card-header>
            <Tabs>
              <Tab :active="filterOrder.status == undefined" @click="onClickTab(undefined)">
                All
              </Tab>
              <Tab :active="filterOrder.status === ORDER_STATUS.WAITING_FOR_FOLLOWUP" @click="onClickTab(ORDER_STATUS.WAITING_FOR_FOLLOWUP)">
                Waiting For Follow-up
              </Tab>
              <Tab :active="filterOrder.status === ORDER_STATUS.REGISTERED" @click="onClickTab(ORDER_STATUS.REGISTERED)">
                Registered
              </Tab>
              <Tab :active="filterOrder.status === ORDER_STATUS.WAITING_FOR_CONFIRMATION" @click="onClickTab(ORDER_STATUS.WAITING_FOR_CONFIRMATION)">
                Waiting For Confirmation
              </Tab>
              <Tab :active="filterOrder.status === ORDER_STATUS.ORDERING" @click="onClickTab(ORDER_STATUS.ORDERING)">
                Ordering
              </Tab>
              <Tab :active="filterOrder.status === ORDER_STATUS.SHIPPING" @click="onClickTab(ORDER_STATUS.SHIPPING)">
                Shipping
              </Tab>
              <Tab :active="filterOrder.status === ORDER_STATUS.COMPLETE" @click="onClickTab(ORDER_STATUS.COMPLETE)">
                Complete
              </Tab>
              <Tab :active="filterOrder.status === ORDER_STATUS.CANCEL" @click="onClickTab(ORDER_STATUS.CANCEL)">
                Cancel
              </Tab>
              <Tab :active="filterOrder.status === ORDER_STATUS.REFUND" @click="onClickTab(ORDER_STATUS.REFUND)">
                Refund
              </Tab>
            </Tabs>
          </template>

          <template #card-body>
            <Row class="my-n3">
              <Column class="col-sm-4">
                <div class="">
                  <InputSearch
                    v-model="inputSearchOrder"
                    variant="border"
                    add-class="mt-0"
                    placeholder="Search email, phone, order id"
                    @enterKey="onSearchOrder"
                  />
                </div>
              </Column>
              <Column class="col-8 float-right py-4 text-right">
                <div class="mt-3">
                  Total Orders: <span v-if="orders.pagination && orders.pagination.numOfResults"> {{ orders.pagination.numOfResults }} </span> <span v-else>0</span>
                </div>
              </Column>
            </Row>
            <div class="mt-3">
              <template v-if="!orders.loading">
                <template v-if="orders.list && orders.list.length > 0">
                  <ListItem
                    v-for="(item, id) in orders.list"
                    :key="id"
                    :order="item"
                    @onClickEditOrder="onClickEditOrder"
                    @onClickModalNotes="onClickModalNotes"
                    @onClickUpdateOrderStatus="onClickUpdateOrderStatus"
                    @clickCopyHandler="clickCopyHandler"
                    @onClickDotMenu="onClickDotMenu"
                    @onClickUpdateStatus="onClickUpdateStatus"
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

            <div v-if="orders.list && orders.list.length > 0">
              <Pagination
                :page="orders.pagination.currentPage"
                :length="orders.pagination.numOfPages "
                class="mt-5"
                @click="onClickPagination"
              />
            </div>
          </template>
        </Card>
      </Container>
    </section>

    <ModalEditOrder
      :is-loading="isLoadingEdit"
      :show-modal="isShowModalEdit"
      :data-couriers="courierList"
      :data-order="currentOrder"
      @onCloseModalEdit="onCloseModalEdit"
      @onSubmitUpdateOrder="onSubmitUpdateOrder"
    />

    <ModalConfirmation
      ref="modalConfirmation"
    />

    <ModalNotes :show-modal-notes="isShowModalNotes" :notes="currentOrder.notes" @onClose="onCloseModalNotes" />
  </div>
</template>

<script>
import Pagination from 'components/pagination'
import Card from 'components/card/card'
import { mapActions, mapGetters } from 'vuex'
import { Tabs, Tab } from 'components/tabs/'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import { ORDER_STATUS, PRODUCT_SERVICE_REF_ID, PRODUCT, getOrderStatusLabel } from 'sekeranjang/constant/referential'
import ListItem from 'sekeranjang/components/order/list/list-item.vue'
import ListItemLoading from 'sekeranjang/components/order/list/list-item-loading.vue'
import ListItemEmpty from 'sekeranjang/components/order/list/list-item-empty.vue'
import ModalEditOrder from 'sekeranjang/components/order/list/modal-edit-order.vue'
import ModalNotes from 'sekeranjang/components/order/list/modal-notes.vue'
import { ModalConfirmation } from 'components/modal'
import InputSearch from 'components/input/input-search'

export default {
  name: 'SekeranjangOrder',
  components: { Tabs, Tab, Container, Row, Column, Card, ListItem, ListItemLoading, ListItemEmpty, Pagination, ModalConfirmation, ModalEditOrder, ModalNotes, InputSearch },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      ORDER_STATUS,
      PRODUCT_SERVICE_REF_ID,
      getOrderStatusLabel,
      PRODUCT,
      isDefaultState: true,
      currentOrder: {},
      isShowModalNotes: false,
      inputSearchOrder: ''
    }
  },
  computed: {
    ...mapGetters({
      referentials: 'sekeranjangOrder/getReferentials',
      orderDetail: 'sekeranjangOrder/getOrderDetail',
      orders: 'sekeranjangOrder/getOrders',
      filterOrder: 'sekeranjangOrder/getFilterOrder',
      filterReferential: 'sekeranjangOrder/getFilterOrder',
      isLoadingEdit: 'sekeranjangOrder/getLodingEdit',
      isShowModalEdit: 'sekeranjangOrder/getShowModalEdit'
    }),
    courierList () {
      let couriers = []
      if (this.referentials.list.length > 0) {
        couriers = this.referentials.list.map((item) => {
          const obj = {
            text: item.value,
            value: item.uid
          }
          return obj
        })
      }
      return couriers
    }
  },
  watch: {
    filterOrder () {
      this.setQueryFromUrlToFilterOrder()
    }
  },
  mounted () {
    this.getQueryFromUrlToFilterOrder()
    this.getCourierList()
  },
  methods: {
    ...mapActions({
      applyFilterReferential: 'sekeranjangOrder/applyFilterReferential',
      fetchReferential: 'sekeranjangOrder/fetchReferential',
      applyFilterOrder: 'sekeranjangOrder/applyFilterOrder',
      fetchOrder: 'sekeranjangOrder/fetchOrder',
      fetchOrderByUid: 'sekeranjangOrder/fetchOrderByUid',
      updateOrder: 'sekeranjangOrder/updateOrder',
      updateOrderStatus: 'sekeranjangOrder/updateOrderStatus',
      updateShowModalEdit: 'sekeranjangOrder/updateShowModalEdit'
    }),
    getCourierList () {
      this.applyFilterReferential({
        ...this.filterReferential,
        keyword: 'courier',
        sort: 'sequence',
        order: 'asc'
      })
    },
    getQueryFromUrlToFilterOrder () {
      const { page, limit, keyword, status } = this.$route.query || {}
      const queryUrl = this.$route.query
      const keys = Object.keys(queryUrl)
      if (keys.length === 0) {
        this.isDefaultState = true
      } else {
        this.isDefaultState = false
        this.applyFilterOrder({
          ...this.filterOrder,
          keyword: keyword || '',
          page: page || 1,
          limit: limit || 10,
          status: status ? parseInt(status) : undefined
        })
      }
    },
    setQueryFromUrlToFilterOrder () {
      const { page, limit, keyword, status } = this.filterOrder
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
      if (keyword && keyword !== '') {
        objQuery.keyword = keyword
      }
      if (status) {
        objQuery.status = status
      }

      this.isDefaultState = objQuery === {}

      this.$router.push({ query: objQuery })
    },
    onSearchOrder () {
      this.applyFilterOrder({ ...this.filterOrder, keyword: this.inputSearchOrder, page: 1 })
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    onClickTab (tab) {
      this.applyFilterOrder({ ...this.filterOrder, page: 1, status: tab, keyword: '' })
    },
    onClickPagination (page) {
      this.applyFilterOrder({ ...this.filterOrder, page })
    },
    onClickDotMenu (option, order) {
      if (option.name === 'editOrder') {
        this.currentOrder = order
        this.updateShowModalEdit(true)
      }
    },
    onClickEditOrder (order) {
      this.currentOrder = order
      this.updateShowModalEdit(true)
    },
    async onClickUpdateStatus (order, status) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Confirmation',
        message: `Apakah kamu yakin mengubah order : ${order.orderCode} menjadi ${this.getOrderStatusLabel(status)}?`,
        isDanger: false
      })
      if (confirmation) {
        this.updateOrderStatus({ uid: order.uid, status })
      }
    },
    onCloseModalEdit () {
      this.updateShowModalEdit(false)
    },
    onCloseModalNotes () {
      this.isShowModalNotes = false
    },
    onClickModalNotes (order) {
      this.currentOrder = order
      this.isShowModalNotes = true
    },
    onSubmitUpdateOrder (data) {
      this.updateOrder({ uid: data.uid, param: data })
    },
    clickCopyHandler (value) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(value).then(
          () => {
            this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
          },
          err => console.error(err)
        )
      } else {
        this.fallbackCopyText(value)
      }
    },
    fallbackCopyText (value) {
      const textArea = document.createElement('textarea')
      textArea.value = value

      // Avoid scrolling to bottom
      textArea.style.top = '0'
      textArea.style.left = '0'
      textArea.style.position = 'fixed'

      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()

      try {
        const successful = document.execCommand('copy')
        if (successful) {
          this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
        }
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err)
      }
      document.body.removeChild(textArea)
    }
  }
}
</script>

<style>
</style>
