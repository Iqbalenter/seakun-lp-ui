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
                Notes
              </th>
              <th scope="col">
                Price
              </th>
              <th scope="col">
                Admin Fee
              </th>
              <th scope="col">
                Grand Total
              </th>
              <th scope="col">
                Is Host
              </th>
              <th scope="col">
                Status
              </th>
              <th scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <tbody v-if="variantList && variantList.length > 0">
            <tr v-for="(variant,index) in variantList" :key="index">
              <td>{{ index + 1 }}</td>
              <td>{{ variant.name }}</td>
              <td>{{ variant.notes }}</td>
              <td>{{ toRupiah(parseInt(variant.price)) }}</td>
              <td>{{ toRupiah(parseInt(variant.adminFee)) }}</td>
              <td>{{ toRupiah(variant.grandTotal ? parseInt(variant.grandTotal) : (parseInt(variant.price) + parseInt(variant.adminFee))) }}</td>
              <td>{{ variant.isHost === 1 ? 'Yes' : '-' }}</td>
              <td>{{ variant.isActive ? 'Active' : 'Inactive' }}</td>
              <td>
                <Button
                  variant="primary"
                  size="sm"
                  @click="$emit('onClickUpdateVariant', index,variant)"
                >
                  <IconEdit color="white" />
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  class="ml-2"
                  @click="$emit('onClickRemoveVariant', index,variant)"
                >
                  <IconDelete color="white" />
                </Button>
              </td>
            </tr>
          </tbody>
        </Table>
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
import Shimmer from 'components/shimmer'
import Button from 'components/button'
import { toRupiah } from 'helper/utils/currency'
import IconEdit from 'shared/components/icon/edit.vue'
import IconDelete from 'shared/components/icon/delete.vue'

export default {
  name: 'TablePackage',
  components: {
    Table,
    Row,
    Column,
    Shimmer,
    Button,
    IconEdit,
    IconDelete
  },
  props: {
    variantList: {
      type: Array,
      default: () => ([])
    },
    pagination: {
      type: Object,
      default: () => ({
      })
    }
  },
  data: () => ({
    moment
  }),
  methods: {
    toRupiah
  }

}
</script>

<style>

</style>
