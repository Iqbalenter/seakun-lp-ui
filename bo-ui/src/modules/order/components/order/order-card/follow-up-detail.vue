<template>
  <div class="mt-2">
    <div class=" d-flex">
      Follow-Up

      <div class="followup__count mx-1">
        <p class="count__label">
          {{ orderDetails.followupCount }}
        </p>
      </div>

      {{ followupAt }}
    </div>
  </div>
</template>

<script>
import moment from 'moment/moment'

export default {
  props: {
    orderDetails: {
      type: Object,
      default: () => {}
    }
  },
  computed: {
    followupAt () {
      const followUpAt = this.orderDetails?.followupAt
      if (followUpAt) {
        return moment.unix(followUpAt).format('DD-MM-YYYY')
      }
      return ''
    }
  }
}
</script>
<style lang="scss" scoped>
.item {

  &-body {
    padding: 16px 32px;

    p{
      padding: 0;
      margin: 0;
      font-size: 14px;
    }
  }
}
.followup__count{
  background-color: #08A081;
  border-radius: 6px;
  align-items:center;
  justify-content: center;
  width: 20px;
  height: 20px;
}
.count__label{
  width: 20px;
  height: 20px;
  color: #ffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
}

</style>
