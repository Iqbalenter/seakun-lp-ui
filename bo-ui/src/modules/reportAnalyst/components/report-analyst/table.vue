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
                Report Type
              </th>
              <th scope="col">
                Provider
              </th>
              <th scope="col">
                Start Date
              </th>
              <th scope="col">
                End Date
              </th>
              <th scope="col">
                Total
              </th>
              <th scope="col">
                Requested By
              </th>
              <th scope="col">
                Requested At
              </th>
              <th scope="col">
                Status
              </th>
              <th scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <template v-if="!isLoadingListReport">
            <tbody v-if="dataReport.list && dataReport.list.length > 0">
              <tr v-for="(report,index) in dataReport.list" :key="index">
                <td>{{ tableNumber(index,pagination.currentPage,pagination.perPages) }}</td>
                <td role="button" @click="$emit('onShow',report)">
                  {{ report.reportTypeName }}
                </td>
                <td v-if="report.providerName">
                  {{ report.providerName }}
                </td>
                <td v-else>
                  All
                </td>
                <td>{{ moment.unix(report.startDate).format('DD MMM YYYY') }}</td>
                <td>{{ moment.unix(report.endDate).format('DD MMM YYYY') }}</td>
                <td>{{ report.total }}</td>
                <td>{{ report.creatorUsername }}</td>
                <td>{{ moment.unix(report.createdAt).format('DD MMM YYYY (HH:mm:ss)') }}</td>
                <td>{{ report.status }}</td>
                <td>
                  <Button
                    variant="primary"
                    size="sm"
                    :disabled="report.status !== 'Success'"
                    @click="$emit('onClickDownloadReport', report.file)"
                  >
                    <DownloadIcon color="white" />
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
          <template v-else-if="isLoadingListReport">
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
      <Column v-if="dataReport.list && dataReport.list.length > 0">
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
import { tableNumber } from 'helper/utils/tableNumber'
import DownloadIcon from 'shared/components/icon/download.vue'
import ListItemEmpty from './list-item-empty'

export default {
  name: 'TableReportAnalyst',
  components: {
    Table,
    Row,
    Column,
    Pagination,
    Shimmer,
    Button,
    ListItemEmpty,
    DownloadIcon
  },
  props: {
    dataReport: {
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
    isLoadingListReport: {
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

  <style>

  </style>
