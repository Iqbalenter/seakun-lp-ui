<template>
  <Modal :is-show="data.isShow" title="History" @onClose="onClose">
    <div v-if="data.isFetchingHistory ">
      <div class="shimmer" style="width: 180px; height: 20px;" />
      <div class="shimmer" style="width: 100px; height: 20px; display:block" />

      <div class="shimmer" style="width: 180px; height: 20px; display:block; margin-top:20px" />
      <div class="shimmer" style="width: 100px; height: 20px; display:block; margin-top:10px" />
    </div>
    <div v-else class="list__wrapper">
      <section v-for="(item, index) in data.data" :key="index">
        <template v-if="item && item.historyData && item.historyData.histories && item.historyData.histories.length > 0">
          <div
            v-for="(history, id) in item.historyData.histories"
            :key="id"
            class="d-flex mt-1"
          >
            <p>🕒</p>
            <p class="text__desc">
              Order <span>{{ history.orderNumber }}</span> was created by
              <span>{{ history.createdBy }}</span> on
              <span>{{ formatUnixToDate(history.createdAt) }}</span>
            </p>
          </div>
        </template>
        <template v-else>
          <p>No history available</p>
        </template>
      </section>
    </div>
  </Modal>
</template>

<script>
import { Modal } from 'components/modal'
import { formatUnixToDate } from 'helper/utils/date'

export default {
  components: {
    Modal
  },
  props: {
    data: {
      type: Object,
      default: () => {}
    }
  },
  methods: {
    formatUnixToDate,
    onClose () {
      this.$emit('onClose')
    }
  }
}
</script>
<style scoped>
*{
  margin: 0px;
  padding: 0px;
}
.member__name{
  font-weight: 700;
  font-size: 18px;
  color: #08A081 ;
}
span{
  font-weight: 500;
}
.text__desc{
  font-size: 14px;
  margin-left: 8px;
}
.list__wrapper > * + * {
  margin-top: 16px;
}
</style>
