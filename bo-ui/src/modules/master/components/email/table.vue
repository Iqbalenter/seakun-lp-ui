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
                Email
              </th>
              <th scope="col">
                Password
              </th>
              <th scope="col">
                Recovery Email
              </th>
              <th scope="col">
                Recovery Phone
              </th>
              <th scope="col">
                Phone Holder
              </th>
              <th scope="col">
                Created At
              </th>
              <th scope="col">
                Created By
              </th>
              <th scope="col">
                Modified At
              </th>
              <th scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <template v-if="!isLoadingEmail">
            <tbody v-if="emailList.list && emailList.list.length > 0">
              <tr v-for="(email,index) in emailList.list" :key="index">
                <td>{{ tableNumber(index,pagination.currentPage,pagination.perPages) }}</td>
                <td>{{ email.email }}</td>
                <td>{{ email.password }}</td>
                <td>{{ email.recoveryEmail }}</td>
                <td>{{ email.recoveryPhone }}</td>
                <td>{{ email.recoveryPhoneHolder }}</td>
                <!-- <td>
                  <ul>
                    <li v-for="(itemEmail,index) in email.usage" :key="index" :dataItem="item">
                      {{ itemEmail.providerName }}
                    </li>
                  </ul>
                </td> -->
                <td>{{ moment.unix(email.createdAt).format('YYYY-MM-DD') }}</td>
                <td>{{ email.createdBy }}</td>
                <td>
                  <span v-if="email.modifiedAt">{{ moment.unix(email.modifiedAt).format('YYYY-MM-DD (HH:mm)') }}</span>
                  <span v-else>-</span>
                </td>
                <td>
                  <Button
                    variant="primary"
                    size="sm"
                    @click="$emit('onClickUpdateEmail', email)"
                  >
                    <IconEdit color="white" />
                  </Button>
                  <!-- <Button
                    variant="danger"
                    size="sm"
                    class="ml-2"
                    @click="$emit('onClickRemoveEmail', email)"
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
          <template v-else-if="isLoadingEmail">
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
    <Row>
      <Column v-if="emailList.list && emailList.list.length > 0">
        <Pagination
          :page="pagination.currentPage"
          :length="pagination.numOfPages"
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
import Pagination from 'components/pagination'
import { toRupiah } from 'helper/utils/currency'
import { tableNumber } from 'helper/utils/tableNumber'
import Table from 'components/table'
import Shimmer from 'components/shimmer'
import Button from 'components/button'
import IconEdit from 'shared/components/icon/edit.vue'
import ListItemEmpty from './list-item-empty'

export default {
  name: 'TableCustomer',
  components: {
    Row,
    Column,
    Pagination,
    Table,
    Shimmer,
    Button,
    ListItemEmpty,
    IconEdit
  },
  props: {
    emailList: {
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
    isLoadingEmail: {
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
    toRupiah,
    tableNumber
  }

}
</script>

<style lang="scss" scoped>
  .card-header{
     background-color: #EDEDF6;
    color: #000000
  }
</style>
