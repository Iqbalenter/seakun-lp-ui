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
                Flash Sale Name
              </th>
              <th scope="col">
                Description
              </th>
              <th scope="col">
                Created Date
              </th>
              <th scope="col">
                Start Date
              </th>
              <th scope="col">
                End Date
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
                    {{ flashSale.name }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ flashSale.description }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ normalizeDate(flashSale.createdAt,{withTime:false}) }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ normalizeDate(flashSale.startDate) }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ normalizeDate(flashSale.endDate) }}
                  </div>
                </td>
                <td>
                  <div>
                    <Toggle
                      v-model="flashSale.isActive"
                      name="active"
                      :label="flashSale.isActive === 1? 'On' : 'Off'"
                      :true-value="1"
                      :false-value="0"
                      :checked="flashSale.isActive === 1"
                      @change="changeFlashSaleStatus($event,flashSale, cusId)"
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
                  <NotFound description="Flash Sale Not Found" />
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
import Dropdown from 'components/dropdown'
import Kebab from 'components/icon/kebab-vertical.vue'
import Toggle from 'components/input/togle'
import NotFound from 'components/illustration/not-found.vue'

export default {
  name: 'TableCustomer',
  components: {
    Table,
    Row,
    Column,
    Shimmer,
    Dropdown,
    Kebab,
    Toggle,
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
        name: 'productList',
        label: 'Product List',
        emit: 'click-product-list',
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
    onClickOptionDropdownMenu (menu, flashSaleData) {
      const isEdit = menu.emit === 'click-edit'
      this.$emit(menu.emit, { ...flashSaleData, isEdit })
    },
    changeFlashSaleStatus (isActive, data, id) {
      const params = { ...data, setToActive: isActive, index: id }
      this.$emit('changeFlashSaleStatus', params)
    }
  }

}
</script>

<style scoped>
.table__container{
  background-color: #ffff;
}
table {
  border: none !important;
  border-collapse: collapse !important;
  border-spacing: 0 !important;
}

table, tr, th, td, thead, tbody {
  border: none !important;

}

</style>
