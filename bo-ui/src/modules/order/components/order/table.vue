<template>
  <div>
    <Row>
      <template v-if="!isLoadingOrderList">
        <template v-if="dataOrder.list && dataOrder.list.size > 0">
          <OrderCard
            v-for="(item,index) of dataOrder.list.values()"
            :key="index"
            :data-item="item"
            @onClickItem="onClickItem"
            @onClickChangeStatus="onClickChangeStatus"
            @onClickExtendOrder="onClickExtendOrder"
            @onOpenPaymentSlip="onOpenPaymentSlip"
            @onOpenChatUser="onOpenChatUser"
            @clickCopyHandler="clickCopyHandler"
            @onClickAssignGroup="onClickAssignGroup"
            @onClickEditNotes="onClickEditNotes"
            @onClickFollowUp="onClickFollowUp"
          />
        </template>
        <template v-else>
          <ListItemEmpty :is-default-state="isDefaultState" />
        </template>
      </template>
      <template v-else>
        <ListItemLoading />
        <ListItemLoading />
      </template>
    </Row>
    <Row>
      <Column v-if="dataOrder.list && dataOrder.list.size > 0">
        <Pagination
          :page="pagination.currentPage"
          :length="pagination.numOfPages "
          class="mt-4"
          @click="onClickPagination"
        />
      </Column>
    </Row>
  </div>
</template>

<script>
import moment from 'moment'
import {
  Row,
  Column
} from 'components/grid/'
import Pagination from 'components/pagination'
import { toRupiah } from 'helper/utils/currency'
import OrderCard from './order-card'
import ListItemLoading from './list-item-loading'
import ListItemEmpty from './list-item-empty'

export default {
  name: 'TableCustomer',
  components: {
    Row,
    Column,
    Pagination,
    ListItemLoading,
    ListItemEmpty,
    OrderCard
  },
  props: {
    dataOrder: {
      type: Object,
      default: () => ({
        list: [],
        pagination: {}
      })
    },
    pagination: {
      type: Object,
      default: () => ({
      })
    },
    isLoadingOrderList: {
      type: Boolean,
      default: false
    },
    isDefaultState: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    moment
  }),
  methods: {
    onClickPagination (page) {
      this.$emit('clickPagination', page)
    },
    onClickItem (uid) {
      this.$emit('onClickItem', uid)
    },
    onClickChangeStatus (order, orderStatus) {
      this.$emit('onClickChangeStatus', order, orderStatus)
    },
    onClickExtendOrder (order) {
      const payload = {
        orderUid: order.uid,
        orderNumber: order.orderNumber
      }
      this.$emit('onClickExtendOrder', payload)
    },
    onClickAssignGroup (order, orderStatus) {
      this.$emit('onClickAssignGroup', order, orderStatus)
    },
    onOpenChatUser (order) {
      this.$emit('onOpenChatUser', order)
    },
    onOpenPaymentSlip (order) {
      this.$emit('onOpenPaymentSlip', order)
    },
    clickCopyHandler (value) {
      this.$emit('clickCopyHandler', value)
    },
    onClickFollowUp (order) {
      this.$emit('onClickFollowUp', order)
    },
    onClickEditNotes (order) {
      this.$emit('onClickEditNotes', order)
    },
    toRupiah
  }

}
</script>

<style lang="scss" scoped>
  .card-header{
     background-color: #EDEDF6;
    color: #000000
  }
</style>
