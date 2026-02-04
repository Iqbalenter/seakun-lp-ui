<template>
  <div class="item">
    <div class="item-header">
      <Row class="align-items-center">
        <Column class="col-sm-9 d-flex align-items-center">
          <div class="order-date">
            {{ moment.unix(order.createdAt).format('DD MMM YYYY HH:mm') }}
          </div>
          <div class="circle" />
          <div class="order-id">
            {{ order.orderCode }}
          </div>
          <div class="circle" />
          <div class="order-status">
            {{ getOrderStatusLabel(order.statusRefId) }}
          </div>
        </Column>
        <Column class="col-sm-3 d-flex justify-content-end">
          <Dropdown class="ml-4" :dropdown-data="MENUS" @onClickOption="onClickElipsis">
            <template #label>
              <font-awesome-icon icon="ellipsis-v" />
            </template>
          </Dropdown>
        </Column>
      </Row>
    </div>

    <div class="item-body">
      <Row>
        <Column class="col-sm-4">
          <span>USER DETAIL</span>
          <p class="customer-name mt-2">
            {{ order.customerName }}
          </p>
          <p>
            {{ order.customerEmail }}
          </p>
          <p role="button" class="text-primary d-inline" @click="clickCopyHandler(order.customerPhone)">
            {{ order.customerPhone }}
          </p>
          <div role="button" class="notes mt-2 three-lines overflow-hidden" @click="$emit('onClickModalNotes', order)">
            <p>notes: {{ order.notes }}</p>
          </div>
        </Column>
        <Column class="col-sm-4">
          <span>PRODUCT DETAIL</span>
          <div class="mt-2">
            <nuxt-link class="d-block text-primary font-weight-bold" target="_blank" :to="`/sekeranjang/product/detail/${order.sekeranjangUid}`">
              {{ order.productName }}
            </nuxt-link>
            <p class="product-code">
              {{ order.productCode }}
            </p>
            <p class="total-price">
              {{ toRupiah(order.finalPrice, 0) }}
            </p>
          </div>
        </Column>
        <Column class="col-sm-4">
          <span>SHIPPING DETAIL</span>
          <p class="mt-2">
            {{ order.shippingAddress }}
          </p>
          <p v-if="order.payment" class="mt-1">
            Courier: {{ order.payment.courierName }}
          </p>
          <p v-if="order.payment" class="mt-1">
            Receipt: <b role="button" class="text-primary" @click="clickCopyHandler(order.payment.receiptNumber)">{{ order.payment.receiptNumber }}</b>
          </p>
        </Column>
      </Row>
    </div>

    <div class="item-footer">
      <Row>
        <Column class="d-flex">
          <div class="d-flex">
            <p class=" m-1">
              Follow up by <span v-if="order.modifiedByName">{{ order.modifiedByName }} -</span>
              <span v-else>-</span>
            </p>
            <p v-if="order.modifiedAt" class=" m-1">
              <span v-if="order.modifiedAt">{{ moment.unix(order.modifiedAt).fromNow() }}</span>
              <span v-else />
            </p>
          </div>
        </Column>
        <Column class="d-flex justify-content-end">
          <ButtonDropDown label="Change status" :options="activeStatus" :disabled="order.statusRefId" @onClickOption="onClickUpdateStatus" />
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
import { toRupiah } from 'helper/utils/currency'
import ButtonDropDown from 'components/button/button-dropdown.vue'
import { ORDER_STATUS, getOrderStatusLabel } from 'sekeranjang/constant/referential.js'
import Dropdown from 'components/dropdown'

export default {
  components: { Column, Row, Dropdown, ButtonDropDown },
  props: {
    order: {
      type: Object,
      default: () => ({})
    }
  },
  data () {
    return {
      moment,
      ORDER_STATUS,
      MENUS: [
        {
          name: 'editOrder',
          label: 'Edit Order',
          isActive: true
        }
      ],
      orderStatusList: [
        {
          text: 'Waiting for Follow-up',
          value: 1,
          disabled: false
        },
        {
          text: 'Registered',
          value: 2,
          disabled: false
        },
        {
          text: 'Waiting for Confirmation',
          value: 3,
          disabled: false
        },
        {
          text: 'Ordering',
          value: 4,
          disabled: false
        },
        {
          text: 'Shipping',
          value: 5,
          disabled: false
        },
        {
          text: 'Complete',
          value: 6,
          disabled: false
        },
        {
          text: 'Cancel',
          value: 7,
          disabled: false
        },
        {
          text: 'Refund',
          value: 8,
          disabled: false
        }
      ]
    }
  },
  computed: {
    activeStatus () {
      const active = this.orderStatusList.map((item) => {
        return {
          ...item,
          disabled: this.order.statusRefId === item.value
        }
      })
      return active
    }
  },
  methods: {
    toRupiah,
    getOrderStatusLabel,
    clickCopyHandler (value) {
      this.$emit('clickCopyHandler', value)
    },
    onClickElipsis (option) {
      this.$emit('onClickDotMenu', option, this.order)
    },
    onClickUpdateStatus (status) {
      this.$emit('onClickUpdateStatus', this.order, status)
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
  border-radius: 20px;
  position: relative;
  // overflow: hidden;
  margin-bottom: 25px;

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
    .order {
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

    .notes{
      color: #66738F;
      font-size: 16px;
      font-weight: normal;
      font-style: italic;
    }

    .product-code{
      color: #66738F;
      font-size: 15px;
      font-weight: normal;
      margin-top: 5px;
      max-width: max-content;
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

  .three-lines {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

</style>
