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
                Code
              </th>
              <th scope="col">
                Voucher Type
              </th>
              <th scope="col">
                Discount
              </th>
              <th scope="col">
                Created At
              </th>
              <th scope="col">
                Modified At
              </th>
              <th scope="col">
                Status
              </th>
              <th scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <template v-if="!isLoadingGetListVoucher">
            <tbody v-if="dataVoucher.list && dataVoucher.list.length > 0">
              <tr v-for="(voucher,index) in dataVoucher.list" :key="index">
                <td>{{ index + 1 }}</td>
                <td>{{ voucher.code }}</td>
                <td>{{ voucher.voucherType }}</td>
                <td>{{ toRupiah(voucher.discount) }}</td>
                <td>{{ moment.unix(voucher.createdAt).format('YYYY-MM-DD') }}</td>
                <td>
                  <span v-if="voucher.modifiedAt">{{ moment.unix(voucher.modifiedAt).format('YYYY-MM-DD (HH:mm)') }}</span>
                  <span v-else>-</span>
                </td>
                <td>{{ voucher.isActive ? 'Active' : 'Inactive' }}</td>
                <td>
                  <Button
                    variant="primary"
                    size="sm"
                    @click="$emit('onClickUpdateVoucher', voucher)"
                  >
                    <IconEdit color="white" />
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    class="ml-2"
                    @click="$emit('onClickRemoveVoucher', voucher)"
                  >
                    <IconDelete color="white" />
                  </Button>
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
          <template v-else-if="isLoadingGetListVoucher">
            <tbody>
              <tr>
                <td><Shimmer /></td>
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
                <td><Shimmer /></td>
              </tr>
            </tbody>
          </template>
        </Table>
      </Column>
    </Row>
    <Row>
      <Column v-if="dataVoucher.list && dataVoucher.list.length > 0">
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
import IconEdit from 'shared/components/icon/edit.vue'
import IconDelete from 'shared/components/icon/delete.vue'
import ListItemEmpty from './list-item-empty'

export default {
  name: 'TableVoucher',
  components: {
    Table,
    Row,
    Column,
    Pagination,
    Shimmer,
    Button,
    ListItemEmpty,
    IconEdit,
    IconDelete
  },
  props: {
    dataVoucher: {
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
    isLoadingGetListVoucher: {
      type: Boolean,
      default: true
    },
    dataVoucherList: {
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
    }
  }

}
</script>

<style>

</style>
