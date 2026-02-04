<template>
  <div :class="`mr-2 rounded-pill btn btn-${color} pl-3 pr-3 pt-1 pb-1`">
    {{ label }}
  </div>
</template>

<script>
import { SEAKUN_PAYMENT_STATUS } from 'master/constants/referential'
export default {
  name: 'ChipsPaymentStatus',
  props: {
    accountPaymentStatusRefId: {
      type: Number,
      default: 1
    }
  },
  data () {
    return {
      label: '',
      color: ''
    }
  },
  watch: {
    // eslint-disable-next-line vue/no-arrow-functions-in-watch
    accountPaymentStatusRefId (newVal) {
      this.setLabelAndColor(newVal)
    }
  },
  mounted () {
    this.setLabelAndColor(this.accountPaymentStatusRefId)
  },
  methods: {
    setLabelAndColor (refId) {
      switch (refId) {
        case SEAKUN_PAYMENT_STATUS.PAID.value:
          this.label = 'Paid'
          this.color = 'primary'
          break
        case SEAKUN_PAYMENT_STATUS.DEPOSIT.value :
          this.label = 'Deposit'
          this.color = 'info'
          break
        case SEAKUN_PAYMENT_STATUS.DUE_DATE.value :
          this.label = 'Due Date'
          this.color = 'warning'
          break
        case SEAKUN_PAYMENT_STATUS.TO_BE_CHECKED.value :
          this.label = 'To Be Checked'
          this.color = 'danger'
          break
      }
    }
  }

}
</script>

<style>

</style>
