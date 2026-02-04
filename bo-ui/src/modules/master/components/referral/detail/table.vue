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
                Order Number
              </th>
              <th scope="col">
                Provider
              </th>
              <th scope="col">
                Package
              </th>
              <th scope="col">
                Order Active Date
              </th>
            </tr>
          </thead>
          <template v-if="!isLoadingGetListTransaction">
            <tbody v-if="dataTransaction && dataTransaction.length > 0">
              <tr v-for="(transaction,index) in dataTransaction" :key="index">
                <td>{{ (index + 1) + (pagination.currentPage * pagination.perPages) - pagination.perPages }}</td>
                <td>
                  <nuxt-link target="_blank" :to="`/order?search=${transaction.orderNumber}`">
                    {{ transaction.orderNumber }}
                  </nuxt-link>
                </td>
                <td>{{ transaction.providerName }}</td>
                <td>{{ transaction.packageName }}</td>
                <td>{{ moment.unix(transaction.createdAt).format('DD-MM-YYYY') }}</td>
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
          <template v-else-if="isLoadingGetListTransaction">
            <tbody>
              <tr>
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
              </tr>
              <tr>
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
      <Column v-if="dataTransaction && dataTransaction.length > 0">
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
import ListItemEmpty from './list-item-empty'

export default {
  name: 'TableReferral',
  components: {
    Table,
    Row,
    Column,
    Pagination,
    Shimmer,
    Button,
    ListItemEmpty
  },
  props: {
    dataTransaction: {
      type: Array,
      default: () => []
    },
    pagination: {
      type: Object,
      default: () => ({
      })
    },
    isLoadingGetListTransaction: {
      type: Boolean,
      default: true
    }
  },
  data: () => ({
    moment,
    toRupiah
  }),
  methods: {
    onClickPagination (page) {
      this.$emit('clickPagination', page)
    }
  }

}
</script>

<style>

</style>
