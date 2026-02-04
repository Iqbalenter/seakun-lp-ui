<template>
  <div>
    <Row class="px-3">
      <template v-if="!isLoading">
        <template v-if="dataReminderList && dataReminderList.length > 0">
          <ReminderCard
            v-for="(reminder, id) in dataReminderList"
            :id="`reminder-card-${id}`"
            :key="id"
            :data-reminder="reminder"
            :reminder-type="reminderType"
            @clickCopyHandler="clickCopyHandler"
            @onClickResendReminder="$emit('onClickResendReminder', reminder)"
            @onClickResendWhatsApp="$emit('onClickResendWhatsApp', reminder)"
            @onEditReminderStatus="onEditReminderStatus"
            @onClickEditReminder="$emit('onClickEditReminder',reminder)"
          />
        </template>
        <template v-else>
          <ListItemEmpty />
        </template>
      </template>
      <template v-else>
        <ListItemLoading />
      </template>
    </Row>

    <Row>
      <Column v-if="dataReminderList && dataReminderList.length > 0">
        <Pagination
          :page="pagination.currentPage"
          :length="pagination.numOfPages "
          class="mt-5"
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
import ReminderCard from 'newReminder/components/reminder-card'
import Pagination from 'components/pagination'
import ListItemLoading from './list-item-loading'
import ListItemEmpty from './list-item-empty'

export default {
  name: 'TableCustomer',
  components: {
    Row,
    Column,
    Pagination,
    ListItemLoading,
    ListItemEmpty,
    ReminderCard
  },
  props: {
    dataReminderList: {
      type: Array,
      default: () => []
    },
    pagination: {
      type: Object,
      default: () => ({
      })
    },
    isLoading: {
      type: Boolean,
      default: true
    },
    reminderType: {
      type: String,
      default: ''
    }
  },
  data: () => ({
  }),
  methods: {
    clickCopyHandler (value) {
      this.$emit('clickCopyHandler', value)
    },
    onEditReminderStatus (reminder) {
      this.$emit('onEditReminderStatus', reminder)
    },
    onClickPagination (page) {
      this.$emit('onClickPagination', page)
    }
  }

}
</script>

<style lang="scss" scoped>
</style>
