<template>
  <div>
    <span>PAYMENT DETAIL</span>
    <div>Payment Cycle: {{ orderDetails.payment.paymentCycle }}</div>
    <div class="mt-2">
      <p v-if="refundProviders.includes(providerSlug) && orderDetails.package.isHost === 1 && orderDetails.account.payment && orderDetails.account.payment.paymentCustomerAccount" class="font-weight-bold color-green pointer" @click="clickCopyFund(orderDetails)">
        Copy Fund
      </p>
    </div>
    <div v-if="orderDetails.redirectUrl">
      <div v-if="[ORDER_STATUS.REGISTERED,ORDER_STATUS.PENDING].includes(orderDetails.status.refId)" @click="$emit('onCopy',linkConfirmPayment)">
        <a class="primary" role="button">Copy link confirm payment</a>
      </div>
    </div>
  </div>
</template>

<script>
import { ORDER_STATUS } from 'order/constant/referential.js'
export default {
  props: {
    orderDetails: {
      type: Object,
      default: () => {}
    },
    providerSlug: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      ORDER_STATUS,
      refundProviders: ['spotify', 'netflix', 'disney-hotstar', 'apple-one', 'apple-one-premier', 'apple-tv', 'apple-music'],
      refundByProvider: {
        'disney-hotstar': '49.500',
        'apple-one': '158.450',
        'apple-one-premier': '254.450',
        'apple-tv': '78.450',
        'apple-music': '67.250',
        'netflix-tv': '129.500',
        netflix: '138.750',
        'spotify-5-member': '57774',
        'spotify-3-member': '57183'
      }
    }
  },
  computed: {
    linkConfirmPayment () {
      const provider = this.orderDetails.packageVariant.providerSlug
      const url = this.orderDetails.redirectUrl
      const confirmUrl = url.replace('/payment', '/manual-upload-payment-slip')
      return confirmUrl + `&provider=${provider}`
    }
  },
  methods: {
    clickCopyFund (value) {
      const { payment } = value.account
      const getDataHostPhoneNumber = value.phoneNumber
      const getDataHostEmail = value.email
      const text = `${value.account.providerCode} | ${this.toNominal(value.account.payment.accountPrice - value.packageVariant.grandTotal - 750 + value.payment.discount)} | ${payment.paymentCustomerBank.value} | ${payment.paymentCustomerName} | ${payment.paymentCustomerAccount} | ${getDataHostPhoneNumber || ''} | ${getDataHostEmail || ''}`
      // const text = `${value.account.providerCode} | ${this.refundAmount(value.packageVariant.providerSlug)} | ${payment.paymentCustomerBank.value} | ${payment.paymentCustomerName} | ${payment.paymentCustomerAccount} | ${getDataHostPhoneNumber || ''} | ${getDataHostEmail || ''}`
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(
          () => {
            this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
          },
          err => console.error(err)
        )
      } else {
        this.fallbackCopyText(text)
      }
    },
    refundAmount (provider) {
      if (provider === 'spotify') {
        const totalMember = this.orderDetails.account.totalMember
        if (totalMember > 3) {
          return this.refundByProvider['spotify-5-member']
        } else {
          return this.refundByProvider['spotify-3-member']
        }
      } else if (provider === 'netflix') {
        const isNetflixTv = this.orderDetails.package.attributeName === 'is_tv'
        return isNetflixTv ? this.refundByProvider['netflix-tv'] : this.refundByProvider.netflix
      } else {
        return this.refundByProvider[provider]
      }
    },
    toNominal (text) {
      if (text && typeof text === 'number') {
        return text.toFixed(0)
          .toString()
          .replace('.', ',')
          .replace(/\\,00$/, '')
          .replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')
      } else {
        return '0'
      }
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
.body__wrapper{
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));

}

</style>
