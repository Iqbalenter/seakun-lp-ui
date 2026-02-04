<template>
  <div v-if="orderDetails.packageVariant">
    <span>ORDER DETAIL</span>
    <div class="d-flex">
      <div class="order-detail-container">
        <img class="provider" :src="imgProvider">
      </div>
      <div>
        <p>
          {{ orderDetails.packageVariant.providerName }} - {{ orderDetails.packageVariant.name }}
        </p>
        <div class="d-flex">
          <p class="package-price">
            {{ toRupiah(orderDetails.packageVariant.price, 0) }} ({{ orderDetails.duration }} Bulan)
          </p>
          <div v-if="hasFlashSale" class="flash-sale ml-5">
            <img :src="require(`images/icon/flash.svg`)" alt="flash-sale" class="flash-icon">
            <p class="flash-label">
              Flash Sale
            </p>
          </div>
        </div>
        <div>
          <p v-if="orderDetails.payment" class="total-price">
            {{ toRupiah(orderDetails.payment.finalPrice, 0) }}
          </p>
        </div>
        <div v-if="orderDetails.redirectUrl">
          <div v-if="[ORDER_STATUS.WAITING_FOR_CONFIRMATION, ORDER_STATUS.REGISTERED, ORDER_STATUS.WAITING_FOR_FOLLOWUP,ORDER_STATUS.ACTIVE,ORDER_STATUS.PENDING].includes(orderDetails.status.refId)" @click="onCopy(orderDetails.redirectUrl)">
            <a class="primary" role="button">Copy link payment</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ORDER_STATUS } from 'order/constant/referential.js'
import { toRupiah } from 'helper/utils/currency'

export default {
  props: {
    orderDetails: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      ORDER_STATUS
    }
  },
  computed: {
    imgProvider () {
      const providerSlug = this.orderDetails?.packageVariant?.providerSlug
      const packageName = this.orderDetails?.package?.name
      if (providerSlug) {
        if (providerSlug === 'chat-gpt-plus') {
          return packageName === 'Bulanan' ? '/images/provider/chat-gpt-green.png' : '/images/provider/chat-gpt-black.png'
        } else if (providerSlug === 'spotify') {
          return packageName === 'Host' ? '/images/provider/spotify-black.png' : '/images/provider/spotify.png'
        } else {
          return `/images/provider/${providerSlug}.png`
        }
      }

      return ''
    },
    hasFlashSale () {
      const fs = this?.orderDetails?.flashSale
      if (!fs) { return false }
      if (Object.keys(fs).length === 0) { return false }
      return true
    }
  },
  methods: {
    toRupiah,
    onCopy (value) {
      const userUid = this.orderDetails?.customer?.userUid

      this.$copyPopup.show(value, userUid)
      // this.$emit('onCopy', value)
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
.flash-sale{
  display: flex;
  align-items: center;
  gap: 4px;

}
.flash-label{
  font-size: 14px;
  font-weight: 500;
  color: #2D2D2D;

}
.flash-icon{
  width: 20px;
}

</style>
