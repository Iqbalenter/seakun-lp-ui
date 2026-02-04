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
                Type
              </th>
              <th scope="col">
                Price
              </th>
              <th scope="col">
                Location
              </th>
              <th scope="col">
                Sales Count
              </th>
              <th scope="col">
                Status
              </th>
              <th scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <template v-if="!isLoading">
            <tbody v-if="products && products.length > 0">
              <tr v-for="(product,id) in products" :key="id">
                <td>{{ tableNumber(id,pagination.currentPage,pagination.perPages) }}</td>
                <td role="button" @click="goToProductDetail(product)">
                  {{ product.name }}
                </td>
                <td>{{ product.type || '-' }}</td>
                <td>{{ toRupiah(product.price) }}</td>
                <td>{{ product.location }}</td>
                <td>{{ product.salesCount }}</td>
                <td>{{ product.isActive === 1 ? 'Active' : "Inactive" }}</td>
                <td>
                  <div>
                    <Button
                      variant="primary"
                      size="sm"
                      @click="goToProductDetail(product)"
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
          <template v-else-if="isLoading">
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
      <Column v-if="products && products.length > 0">
        <Pagination
          :page="pagination.currentPage"
          :length="pagination.numOfPages"
          @click="onClickPage"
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
import { toRupiah } from 'helper/utils/currency'
import { tableNumber } from 'helper/utils/tableNumber'
import IconEdit from 'shared/components/icon/edit.vue'
import Button from 'components/button'
import ListItemEmpty from './list-item-empty'

export default {
  components: {
    Row,
    Column,
    Table,
    Pagination,
    Shimmer,
    ListItemEmpty,
    IconEdit,
    Button
  },
  props: {
    products: {
      type: Array,
      default: () => []
    },
    pagination: {
      type: Object,
      default: () => {}
    },
    isLoading: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    onClickPage (page) {
      this.$emit('onClickPage', page)
    },
    goToProductDetail ({ uid }) {
      this.$router.push({ path: `/merchandise/product/${uid}` })
    },
    toRupiah,
    tableNumber
  }
}
</script>

<style>

</style>
