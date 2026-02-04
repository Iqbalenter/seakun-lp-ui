<template>
  <div class="table__container">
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
                Customer Name
              </th>
              <th scope="col">
                Provider
              </th>
              <th scope="col">
                Package
              </th>
              <th scope="col">
                Order Status
              </th>
              <th scope="col">
                Group
              </th>
              <th scope="col">
                Valid
              </th>
              <th scope="col">
                Action
              </th>
            </tr>
          </thead>
          <template v-if="!isLoading">
            <tbody v-if="data.list && data.list.length > 0">
              <tr v-for="(order,cusId) in data.list" :key="cusId">
                <td>{{ tableNumber(cusId, data.pagination.currentPage,data.pagination.perPages) }}</td>
                <td>
                  <div class="order-number-style" @click="onClickOrderNumber(order.orderDetail.orderNumber)">
                    {{ order.orderDetail.orderNumber }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ order.orderDetail.customerName }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ order.orderDetail.providerName }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ order.orderDetail.variantName }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ order.orderDetail.orderStatus.value || '-' }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ order.orderDetail.groupNumber || '-' }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ order.isValid == 1 ? 'Yes' : '-' }}
                  </div>
                </td>
                <td>
                  <div>
                    <Dropdown
                      class="ml-4"
                      :dropdown-data="menuDropdown"
                      @onClickOption="(menu)=>onClickOptionDropdownMenu(menu,order)"
                    >
                      <template #label>
                        <Kebab style="width: 5px" />
                      </template>
                    </Dropdown>
                  </div>
                </td>
              </tr>
            </tbody>
            <tbody v-else>
              <tr>
                <td colspan="50%" class="empty-style">
                  <NotFound description="Transaction Not Found" />
                </td>
              </tr>
            </tbody>
          </template>
          <template v-else>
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
                <td><Shimmer /></td>
              </tr>
            </tbody>
          </template>
        </Table>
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
import Shimmer from 'components/shimmer'
import { tableNumber } from 'shared/helper/utils/tableNumber'
import { normalizeDate } from 'shared/helper/utils/date'
import NotFound from 'components/illustration/not-found.vue'
import { toRupiah } from 'shared/helper/utils/currency'
import Kebab from 'components/icon/kebab-vertical.vue'
import Dropdown from 'components/dropdown'

export default {
  name: 'TableCustomer',
  components: {
    Table,
    Row,
    Column,
    Shimmer,
    Kebab,
    Dropdown,
    NotFound
  },
  props: {
    data: {
      type: Object,
      default: () => ({
        list: [],
        pagination: {}
      })
    },
    isLoading: {
      type: Boolean,
      default: true
    }
  },
  data () {
    return {
      menuDropdown: [{
        name: 'delete',
        label: 'Delete',
        emit: 'click-delete',
        isActive: true
      }]
    }
  },
  methods: {
    normalizeDate,
    tableNumber,
    toRupiah,
    onClickOrderNumber (ordNumber) {
      window.open(this.$router.resolve({ path: '/order', query: { search: ordNumber } }).href, '_blank')
    },
    onClickOptionDropdownMenu (menu, flashSaleData) {
      if ([1, 7, 5].includes(flashSaleData.orderDetail.orderStatus.refId)) {
        this.$emit(menu.emit, flashSaleData)
      } else {
        this.$notifier.showMessage({ content: 'Cannot delete other than Registered, WFU or Cancel order', color: 'bg-danger', title: 'Error' })
      }
    }
  }

}
</script>

<style scoped>
.table__container{
  background-color: #ffff;

}
.empty-style{
   background-color: #ffff;
  padding: 100px 0px;
}
.order-number-style{
  color:#08A081;
  font-weight: 600;
  cursor: pointer;
}

</style>
