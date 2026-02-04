<template>
  <div>
    <Row>
      <template v-if="!isLoading">
        <template v-if="dataReminderList && dataReminderList.length > 0">
          <ReminderCard
            v-for="(reminder, id) in dataReminderList"
            :id="`reminder-card-${id}`"
            :key="id"
            :data-reminder="reminder"
            :reminder-type="reminderType"
            @clickCopyHandler="clickCopyHandler"
            @onClickResendReminder="$emit('onClickResendReminder', id, reminder)"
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

    <div v-if="!isLoading && reminderType === 'r1' && !isDone && dataReminderList.length > 0" class="d-flex justify-content-end">
      <Button variant="primary" @click="$emit('confirmDoneReminding')">
        Confirm done reminding
      </Button>
    </div>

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
import ReminderCard from 'reminder/components/reminder-card'
import Pagination from 'components/pagination'
import Button from 'components/button'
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
    ReminderCard,
    Button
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
    isDone: {
      type: Boolean,
      default: false
    },
    reminderType: {
      type: String,
      default: 'r1'
    }
  },
  data: () => ({
  }),
  methods: {
    clickCopyHandler (value) {
      this.$emit('clickCopyHandler', value)
    },
    onClickPagination (page) {
      this.$emit('onClickPagination', page)
    }
  }

}
</script>

<style lang="scss" scoped>
</style>
