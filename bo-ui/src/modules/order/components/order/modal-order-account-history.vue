<template>
  <Modal :is-show="getOrderAccountHistory.showModal" title="History" @onClose="onClose">
    <div>
      <section v-for="(item, index) in getOrderAccountHistory.data.histories" :key="index">
        <p>
          🕒 Joined Group <span>{{ item.groupNumber }}</span> on <span>{{ formatUnixToDate(item.createdAt ) }}</span>
        </p>
      </section>
    </div>
  </Modal>
</template>

<script>
import { formatUnixToDate } from 'helper/utils/date'
import { Modal } from 'components/modal'
import { mapGetters, mapMutations } from 'vuex'
export default {
  components: {
    Modal

  },
  computed: {
    ...mapGetters({
      getOrderAccountHistory: 'order/getOrderAccountHistory'
    })
  },
  methods: {
    ...mapMutations({
      SET_DATA_ORDER_ACCOUNT_HISTORY: 'order/SET_DATA_ORDER_ACCOUNT_HISTORY'
    }),

    formatUnixToDate,
    onClose () {
      this.SET_DATA_ORDER_ACCOUNT_HISTORY({
        showModal: false,
        data: {}
      })
    }
  }
}
</script>
<style scoped>
span{
    font-weight: 600;
}

</style>
