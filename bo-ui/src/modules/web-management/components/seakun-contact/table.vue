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
                Platform
              </th>
              <th scope="col">
                Value
              </th>
              <th scope="col">
                Redirect URL
              </th>
              <th scope="col">
                Status
              </th>
              <th scope="col">
                Actions
              </th>
            </tr>
          </thead>
          <template v-if="!isLoadingContactList">
            <tbody v-if="dataContact.list && dataContact.list.length > 0">
              <tr v-for="(contact,contactId) in dataContact.list" :key="contactId">
                <td>{{ tableNumber(contactId, pagination.currentPage ,pagination.perPages) }}</td>
                <td>
                  <div>
                    {{ contact.platform == 'wa' ? 'whatsapp' : contact.platform }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ contact.value }}
                  </div>
                </td>
                <td>
                  <div>
                    {{ contact.redirectUrl }}
                  </div>
                </td>
                <td>
                  <div>
                    <p v-if="contact.isActive == 1" class="text-success">
                      Active
                    </p>
                    <p v-else class="text-danger">
                      Not Active
                    </p>
                  </div>
                </td>
                <td>
                  <div>
                    <Button
                      variant="primary"
                      size="sm"
                      @click="$emit('onClickUpdateContact', contact)"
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
          <template v-else-if="isLoadingContactList">
            <tbody>
              <tr>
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
              </tr>
              <tr>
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
      <Column v-if="dataContact.list && dataContact.list.length > 0">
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
import {
  Row,
  Column
} from 'components/grid/'
import Table from 'components/table'
import Pagination from 'components/pagination'
import Shimmer from 'components/shimmer'
import Button from 'components/button'
import { tableNumber } from 'helper/utils/tableNumber'
import IconEdit from 'shared/components/icon/edit.vue'
import ListItemEmpty from './list-item-empty'

export default {
  name: 'TableContact',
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
    dataContact: {
      type: Object,
      default: () => ({
        list: [],
        pagination: {}
      })
    },
    pagination: {
      type: Object,
      default: () => ({})
    },
    isLoadingContactList: {
      type: Boolean,
      default: true
    }
  },
  methods: {
    onClickPagination (page) {
      this.$emit('clickPagination', page)
    },
    tableNumber
  }

}
</script>
