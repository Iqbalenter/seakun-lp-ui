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
                Code
              </th>
              <th scope="col">
                Account Name
              </th>
              <th scope="col">
                Media
              </th>
              <th scope="col">
                Link Profile
              </th>
              <th scope="col">
                Status
              </th>
              <th scope="col">
                Active
              </th>
              <th scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <template v-if="!isLoadingGetListReferral">
            <tbody v-if="dataReferral && dataReferral.length > 0">
              <tr v-for="(referral,index) in dataReferral" :key="index">
                <td>{{ (index + 1) + (pagination.currentPage * pagination.perPages) - pagination.perPages }}</td>
                <td>
                  <nuxt-link :to="`/master/referral/${referral.uid}`">
                    {{ referral.name }}
                  </nuxt-link>
                </td>
                <td>
                  <div class="d-flex align-items-center justify-content-between h-100">
                    {{ referral.code }} <span class="text-primary" role="button" @click="$emit('copyUrlReferral', referral.code)"><font-awesome-icon :icon="['far', 'clone']" /></span>
                  </div>
                </td>
                <td>{{ referral.accountName }}</td>
                <td v-if="referral.media">
                  {{ referral.media.value }}
                </td>
                <td class="link-profile">
                  <a :href="referral.linkProfile" target="_blank">{{ referral.linkProfile }}</a>
                </td>
                <td>{{ referral.isEmployee === 1 ? 'Employee' : 'Customer' }}</td>
                <td>{{ referral.isActive === 1 ? 'Yes' : 'No' }}</td>
                <td>
                  <Button
                    variant="primary"
                    size="sm"
                    @click="$emit('onClickUpdateReferral', referral)"
                  >
                    <IconEdit color="white" />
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
          <template v-else-if="isLoadingGetListReferral">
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
      <Column v-if="dataReferral && dataReferral.length > 0">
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
    ListItemEmpty,
    IconEdit
  },
  props: {
    dataReferral: {
      type: Array,
      default: () => []
    },
    pagination: {
      type: Object,
      default: () => ({
      })
    },
    isLoadingGetListReferral: {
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
.link-profile {
  max-width: 250px;
}
</style>
