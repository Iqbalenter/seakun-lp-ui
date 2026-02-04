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
                Is Host
              </th>
              <th scope="col">
                Wishlist
              </th>
              <th scope="col">
                Modified At
              </th>
              <th scope="col">
                Status
              </th>
              <!-- <th scope="col">
                Actions
              </th> -->
            </tr>
          </thead>
          <template v-if="!isLoadingGetPackageList">
            <tbody v-if="dataPackage.list && dataPackage.list.length > 0">
              <tr v-for="(packageData,index) in dataPackage.list" :key="index">
                <td>{{ tableNumber(index,pagination.currentPage,pagination.perPages) }}</td>
                <td>{{ packageData.name }}</td>
                <td>{{ packageData.notes }}</td>
                <td>{{ packageData.isHost === 1 ? 'Yes' : '-' }}</td>
                <td>{{ packageData.wishlistCount }}</td>
                <td>
                  <span v-if="packageData.modifiedAt">{{ moment.unix(packageData.modifiedAt).format('YYYY-MM-DD') }}</span>
                  <span v-else>-</span>
                </td>
                <td>
                  <div @click="onChangeStatusPackage(packageData, index)">
                    <Toggle
                      v-model="packageData.isActive"
                      name="active"
                      :label="packageData.isActive === 1? 'On' : 'Off'"
                      :true-value="1"
                      :false-value="0"
                      :checked="packageData.isActive === 1"
                    />
                  </div>
                </td>
                <!-- <td>
                  <Button
                    variant="primary"
                    size="sm"
                    @click="$emit('onClickUpdatePackage', packageData)"
                  >
                    <font-awesome-icon icon="edit" />
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    class="ml-2"
                    @click="$emit('onClickRemovePackage', packageData)"
                  >
                    <font-awesome-icon icon="trash" />
                  </Button>
                </td> -->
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
          <template v-else-if="isLoadingGetPackageList">
            <tbody>
              <tr>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <!-- <td><Shimmer /></td> -->
              </tr>
              <tr>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <!-- <td><Shimmer /></td> -->
              </tr>
              <tr>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <td><Shimmer /></td>
                <!-- <td><Shimmer /></td> -->
              </tr>
            </tbody>
          </template>
        </Table>
      </Column>
    </Row>
    <Row>
      <Column v-if="dataPackage.list && dataPackage.list.length > 0">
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
import Toggle from 'components/input/togle'
import { toRupiah } from 'helper/utils/currency'
import { tableNumber } from 'helper/utils/tableNumber'
import ListItemEmpty from './list-item-empty'

export default {
  name: 'TablePackage',
  components: {
    Table,
    Row,
    Column,
    Pagination,
    Shimmer,
    Button,
    Toggle,
    ListItemEmpty
  },
  props: {
    dataPackage: {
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
    isLoadingGetPackageList: {
      type: Boolean,
      default: true
    }
  },
  data: () => ({
    moment
  }),
  methods: {
    onClickPagination (page) {
      this.$emit('clickPagination', page)
    },
    onChangeStatusPackage (data, id) {
      const params = { data, id }
      this.$emit('onChangeStatusPackage', params)
    },
    toRupiah,
    tableNumber
  }

}
</script>

<style>

</style>
