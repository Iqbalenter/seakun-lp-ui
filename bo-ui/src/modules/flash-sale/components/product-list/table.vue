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
                Product
              </th>
              <th scope="col">
                Package
              </th>
              <th scope="col">
                Normal Price
              </th>
              <th scope="col">
                Discount
              </th>
              <th scope="col">
                Promo Price
              </th>
              <th scope="col">
                Sold
              </th>
              <th scope="col">
                Quota Left
              </th>
              <th scope="col">
                Created Date
              </th>
              <th scope="col">
                Status
              </th>
              <th scope="col">
                Action
              </th>
            </tr>
          </thead>
          <template v-if="!isLoading">
            <tbody v-if="data.list && data.list.length > 0">
              <tr v-for="(flashSale,cusId) in data.list" :key="cusId">
                <td>{{ tableNumber(cusId, data.pagination.currentPage,data.pagination.perPages) }}</td>
                <td>
                  <div>
                    {{ flashSale.packageVariantDetail.providerName }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ flashSale.packageVariantDetail.packageName }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ toRupiah(flashSale.packageVariantDetail.grandTotal) }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ flashSale.flashSaleVariant.discount }}%
                  </div>
                </td>
                <td>
                  <div>
                    {{ toRupiah(flashSale.flashSaleVariant.price) }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ flashSale.flashSaleVariant.quotaSold }}  / {{ flashSale.flashSaleVariant.quotaLimit }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ flashSale.flashSaleVariant.quotaLimit - flashSale.flashSaleVariant.quotaSold }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ normalizeDate(flashSale.flashSaleVariant.createdAt,{withTime:false}) }}
                  </div>
                </td>
                <td>
                  <div>
                    <Toggle
                      v-model="flashSale.flashSaleVariant.isActive"
                      name="active"
                      :label="flashSale.flashSaleVariant.isActive === 1? 'On' : 'Off'"
                      :true-value="1"
                      :false-value="0"
                      :checked="flashSale.flashSaleVariant.isActive === 1"
                      @change="changeProductStatus($event,flashSale, cusId)"
                    />
                  </div>
                </td>
                <td>
                  <div>
                    <Dropdown
                      class="ml-4"
                      :dropdown-data="menuDropdown"
                      @onClickOption="(menu)=>onClickOptionDropdownMenu(menu,flashSale)"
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
                  <NotFound description="Product Not Found" />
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
import Dropdown from 'components/dropdown'
import Kebab from 'components/icon/kebab-vertical.vue'
import NotFound from 'components/illustration/not-found.vue'
import { toRupiah } from 'shared/helper/utils/currency'
import Toggle from 'components/input/togle'

export default {
  name: 'TableCustomer',
  components: {
    Table,
    Row,
    Column,
    Shimmer,
    Dropdown,
    Kebab,
    NotFound,
    Toggle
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
        name: 'orderList',
        label: 'Order List',
        emit: 'click-order-list',
        isActive: true
      },
      {
        name: 'edit',
        label: 'Edit',
        emit: 'click-edit',
        isActive: true
      }]
    }
  },
  methods: {
    normalizeDate,
    tableNumber,
    toRupiah,
    onClickOptionDropdownMenu (menu, flashSaleData) {
      const isEdit = menu.emit === 'click-edit'
      this.$emit(menu.emit, { ...flashSaleData, isEdit })
    },
    changeProductStatus (isActive, data, id) {
      const params = { ...data, setToActive: isActive, index: id }
      this.$emit('changeProductStatus', params)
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

</style>
