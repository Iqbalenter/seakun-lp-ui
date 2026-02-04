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
                Name
              </th>
              <th scope="col">
                Email
              </th>
              <th scope="col">
                Phone Number
              </th>
              <th scope="col">
                Total Saving
              </th>
              <th scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <template v-if="!isLoadingCustomerList">
            <tbody v-if="dataCustomer.list && dataCustomer.list.length > 0">
              <tr v-for="(customer,cusId) in dataCustomer.list" :key="cusId">
                <td>{{ tableNumber(cusId,pagination.currentPage,pagination.perPages) }}</td>
                <td>
                  <div>
                    {{ customer.name }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ customer.email }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ customer.phoneNumber }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ toRupiah(customer.orderSaving) }}
                  </div>
                </td>
                <td>
                  <div>
                    <Button
                      variant="primary"
                      size="sm"
                      @click="$emit('onClickUpdateCustomer', customer)"
                    >
                      <IconEdit color="white" />
                    </Button>
                  </div>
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
          <template v-else-if="isLoadingCustomerList">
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
      <Column v-if="dataCustomer.list && dataCustomer.list.length > 0">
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
import {
  Row,
  Column
} from 'components/grid/'
import Table from 'components/table'
import Pagination from 'components/pagination'
import Shimmer from 'components/shimmer'
import Button from 'components/button'
import { tableNumber } from 'helper/utils/tableNumber'
import IconEdit from 'shared/components/icon/edit.vue'
import ListItemEmpty from './list-item-empty'
import { toRupiah } from '~/shared/helper/utils/currency'

export default {
  name: 'TableCustomer',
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
    dataCustomer: {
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
    isLoadingCustomerList: {
      type: Boolean,
      default: true
    }
  },
  data: () => ({
  }),
  mounted () {
  },
  methods: {
    onClickPagination (page) {
      this.$emit('clickPagination', page)
    },
    onClickUpdateCustomer (customer) {
      this.$emit('onClickUpdateCustomer', customer)
    },
    tableNumber,
    toRupiah
  }

}
</script>

<style>

</style>
