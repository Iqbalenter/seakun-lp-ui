<template>
  <div>
    <span>CUSTOMER DETAIL</span>
    <p class="customer-name">
      {{ orderDetails.customer.name }}
    </p>
    <p role="button" class="text-primary" @click="onCopy(orderDetails.email)">
      {{ orderDetails.email }}
    </p>
    <p role="button" class="text-primary mt-1" @click="onCopy(orderDetails.phoneNumber)">
      {{ orderDetails.phoneNumber }}
    </p>
  </div>
</template>

<script>

export default {
  props: {
    orderDetails: {
      type: Object,
      default: () => {}
    }
  },
  computed: {
    notes () {
      if (this.orderDetails.notes && this.orderDetails.notes.length > 120) {
        return this.orderDetails.notes.slice(0, 120) + '...'
      } else {
        return this.orderDetails.notes
      }
    }
  },
  methods: {
    onCopy (value) {
      this.$emit('onCopy', value)
    }
  }
}
</script>
<style lang="scss" scoped>
.item {
  width: 100%;
  min-height: 50px;
  background: #FFFFFF;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  border-radius: 5px;
  margin: 20px 10px 5px 10px;
  border-radius: 20px;
  position: relative;

  &-locked-by-me {
    border: 2px solid #417465;
    box-sizing: border-box;
    box-shadow: 3px 5px 10px rgba(134, 208, 193, 0.8);
  }

  &-locked{
    width: 100%;
    height: 100%;
    position: absolute;
    border-radius: 20px;
    background: rgba(71, 71, 71, 0.25);
    left: -11px;
    top: -24px;
    z-index: 4;

  }
  &-header {
    color: #000000;
    padding: 16px 32px;
    background: rgba(229, 229, 229, 0.15);
  }
  .circle {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
    background: #D9D9D9;
    margin: 0 8px;

  }
  &-header {
    .order-date{
      color: #A0A3BD;
      font-size: 16px;
    }
    .order-id {
      font-size: 14px;
      color: #474747;
      letter-spacing: 0.15em;
    }
    .order-status{
      color: #8DCABE;
      font-size: 16px;
      font-weight: bold;
    }
    .label-green {
      background-color: green !important;
      color: white !important;
    }
  }

  &-body {
    padding: 16px 32px;

    span {
      font-weight: bold;
      font-size: 12px;
      letter-spacing: 0.15em;
      color: #A0A3BD;
      margin-bottom: 18px;
    }
    .customer-name{
      font-weight: bold;
      font-size: 20px;
      color: #2D2D2D;
      margin-bottom: 4px;
    }
    p{
      padding: 0;
      margin: 0;
    }

    .package-price{
      color: #66738F;
      font-size: 16px;
      font-weight: normal;
    }

    .total-price{
      color: #2D2D2D;
      font-weight: bold;
      font-size: 20px;
    }

    .order-detail-container{
      margin-top: 12px ;
    }

    .notes{
      color: #66738F;
      font-size: 16px;
      font-weight: normal;
      font-style: italic;
    }

    .edit-notes {
      color: #86D0C1;
      cursor: pointer;
    }

    img.provider{
      max-width: 64px;
      max-height: 64px;
      background-size: contain;
      margin-right: 20px;
    }
  }

  &-footer {
    border-top: solid 1px #EDEDF6;
    color: #000000;
    padding: 12px 32px;

    .action-button {
      margin: 0px 12px;
    }
  }
}
.break-words {
  word-break: break-word !important;
}

</style>
