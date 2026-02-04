<template>
  <div class="item">
    <div class="item-header">
      <Row class="align-items-center">
        <Column class="col-sm-9 d-flex align-items-center">
          <div>
            {{ moment.unix(product.createdAt).format('DD MMM YYYY HH:mm') }}
          </div>
          <div class="circle" />
          <div class="order-status">
            {{ product.status }}
          </div>
          <Labels v-if="product.isSeakun === 1" class="label-green ml-2" variant="white" text="by Seakun" />
          <Labels v-else class="ml-2" variant="white" text="by Customer" />
          <Labels v-if="product.promoEndAt === 0 || (product.promoEndAt && moment().unix() < product.promoEndAt)" class="label-green ml-2" variant="green" text="Available" />
          <Labels v-else class="ml-2" variant="red" text="Expired" />
        </Column>
        <Column class="col-sm-3 d-flex justify-content-end">
          <div class="order-id">
            {{ product.sekeranjangCode }}
          </div>
        </Column>
      </Row>
    </div>

    <div class="item-body" role="button" @click="$emit('onClickOpenDetail', product.uid)">
      <Row>
        <Column class="col-sm-4">
          <div class="product-img">
            <img class="object-cover-center" :src="product.thumbnail" alt="product image">
          </div>
        </Column>
        <Column class="col-sm-8">
          <span>PRODUCT DETAIL</span>
          <div>
            <p class="font-weight-bold two-lines">
              {{ product.name }}
            </p>
          </div>
          <p class="product-brand">
            {{ product.brand }}
          </p>
          <p class="product-promo">
            {{ product.promoType }} | {{ product.quota }} slot
          </p>
          <div class="product-period">
            <p v-if="product.promoStartAt && product.promoEndAt">
              Promo period: {{ moment.unix(product.promoStartAt).format('DD MMM YYYY') }} - {{ moment.unix(product.promoEndAt).format('DD MMM YYYY') }}
            </p>
            <p v-else-if="!product.promoStartAt && product.promoEndAt">
              Promo period: until {{ moment.unix(product.promoEndAt).format('DD MMM YYYY') }}
            </p>
            <p v-else>
              Promo period: -
            </p>
          </div>
          <p class="product-price">
            {{ toRupiah(product.finalPrice, 0) }}
          </p>
        </Column>
      </Row>
    </div>

    <div class="item-footer">
      <Row>
        <Column class="d-flex justify-content-end">
          <Button v-if="[PRODUCT_STATUS.REGISTERED,PRODUCT_STATUS.INACTIVE].includes(product.statusRefId)" variant="primary" size="sm" @click="$emit('onClickUpdateProductStatus', product, PRODUCT_STATUS.ACTIVE)">
            Set to active
          </Button>
          <Button v-if="[PRODUCT_STATUS.REGISTERED,PRODUCT_STATUS.ACTIVE].includes(product.statusRefId)" class="ml-2" variant="outline-primary" size="sm" @click="$emit('onClickUpdateProductStatus', product, PRODUCT_STATUS.INACTIVE)">
            Set to inactive
          </Button>
        </Column>
      </Row>
    </div>
  </div>
</template>

<script>
import {
  Row,
  Column
} from 'components/grid'
import moment from 'moment'
import Labels from 'components/label'
import { toRupiah } from 'helper/utils/currency'
import Button from 'components/button'
import { PRODUCT_STATUS } from 'sekeranjang/constant/referential.js'

export default {
  components: { Column, Row, Labels, Button },
  props: {
    product: {
      type: Object,
      default: () => ({})
    }
  },
  data () {
    return {
      moment,
      PRODUCT_STATUS
    }
  },
  methods: {
    toRupiah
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
  border-radius: 20px;
  position: relative;
  overflow: hidden;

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
    padding: 16px;
    background: rgba(229, 229, 229, 0.15);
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
    padding: 16px;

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
    .product {
      &-brand {
        font-weight: 600;
        color: #66738F
      }
      &-price {
        font-size: 20px;
        font-weight: 700;
      }
      &-img {
        width: 100%;
        height: 150px;
        border: 1px solid rgb(219, 219, 219)
      }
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
.circle {
    width: 8px !important;
    height: 8px !important;
    border-radius: 50%;
    display: inline-block;
    background: #D9D9D9;
    margin: 0 8px;
  }

</style>
