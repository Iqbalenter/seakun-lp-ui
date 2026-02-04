<template>
  <div>
    <Row>
      <Column>
        <Table>
          <thead>
            <tr>
              <th scope="col">
                No
              </th>
              <th scope="col">
                Holder Name
              </th>
              <th scope="col">
                Account Number
              </th>
              <th scope="col">
                Payment Bank
              </th>
              <th scope="col">
                Card Type
              </th>
              <th scope="col">
                Created At
              </th>
              <th scope="col">
                Modified At
              </th>
              <th scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <template v-if="!isLoadingGetListPayment">
            <tbody v-if="dataPayment.list && dataPayment.list.length > 0">
              <tr v-for="(payment,index) in dataPayment.list" :key="index">
                <td>{{ tableNumber(index,pagination.currentPage,pagination.perPages) }}</td>
                <td>{{ payment.bankAccountName }}</td>
                <td>{{ payment.bankAccountNumber }}</td>
                <td>{{ payment.bank.value }}</td>
                <td>
                  <div v-if="payment.cardType.value">
                    {{ payment.cardType.value }}
                  </div>
                  <div v-else>
                    -
                  </div>
                </td>
                <td>{{ moment.unix(payment.createdAt).format('YYYY-MM-DD') }}</td>
                <td>
                  <span v-if="payment.modifiedAt">{{ moment.unix(payment.modifiedAt).format('YYYY-MM-DD (HH:mm)') }}</span>
                  <span v-else>-</span>
                </td>
                <td>
                  <Button
                    variant="primary"
                    size="sm"
                    @click="$emit('onClickUpdatePayment', payment)"
                  >
                    <IconEdit color="white" />
                  </Button>
                  <!-- <Button
                    variant="danger"
                    size="sm"
                    class="ml-2"
                    @click="$emit('onClickRemovePayment', payment)"
                  >
                    <font-awesome-icon icon="trash" />
                  </Button> -->
                </td>
              </tr>
            </tbody>
            <tbody v-else>
              <tr>
                <td colspan="50%">
                  <ListItemEmpty />
                </td>
              </tr>
            </tbody>
          </template>
          <template v-else-if="isLoadingGetListPayment">
            <tbody>
              <tr>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
              </tr>
              <tr>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
              </tr>
              <tr>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
              </tr>
            </tbody>
          </template>
        </Table>
      </Column>
    </Row>
    <Row>
      <Column v-if="dataPayment.list && dataPayment.list.length > 0">
        <Pagination
          :page="pagination.currentPage"
          :length="pagination.numOfPages "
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
import Table from 'components/table'
import Pagination from 'components/pagination'
import Shimmer from 'components/shimmer'
import Button from 'components/button'
import { toRupiah } from 'helper/utils/currency'
import { tableNumber } from 'helper/utils/tableNumber'
import IconEdit from 'shared/components/icon/edit.vue'
import ListItemEmpty from './list-item-empty'

export default {
  name: 'TablePayment',
  components: {
    Table,
    Row,
    Column,
    Pagination,
    Shimmer,
    Button,
    ListItemEmpty,
    IconEdit
  },
  props: {
    dataPayment: {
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
    isLoadingGetListPayment: {
      type: Boolean,
      default: true
    },
    dataPaymentList: {
      type: Object,
      default: () => {}
    }
  },
  data: () => ({
    moment,
    toRupiah
  }),
  methods: {
    onClickPagination (page) {
      this.$emit('clickPagination', page)
    },
    tableNumber
  }

}
</script>

<style>

</style>
