<template>
  <div class="card shadow-sm">
    <div class="card-header d-flex align-items-center w-100">
      <div class="d-flex align-items-center flex-grow-0">
        <p class="m-0 font-weight-bold">
          {{ order.orderNumber }}
        </p>
        <span class="cursor--pointer mb-1 ml-2" @click="clickCopy(order.orderNumber)">
          <IconCopy
            color="black"
          />
        </span>
        <p class="ml-3 label-status">
          {{ orderStatus.value }}
        </p>
      </div>
      <div role="button" class="flex-grow-1" @click="toggleCollapse">
        <ChevronDown class="float-right" :class="{'rotate': isCollapseBody}" role="button" style="width: 20px; margin: 0;" />
      </div>
    </div>

    <transition name="fade">
      <div v-show="isCollapseBody" class="overflow-hidden">
        <div class="card-body">
          <div class="p-3 row no-gutters">
            <div class="col-md-3 px-3 border-right soft-border">
              <h5 class="">
                {{ customer.name }}
              </h5>
              <div class="mt-3">
                <p class="m-0">
                  {{ customer.email }}
                </p>
                <p class="m-0">
                  {{ customer.phone }}
                </p>
              </div>
              <!-- <hr> -->
              <div class="mt-3">
                <p class="m-0 font-weight-bold">
                  Address
                </p>
                <p class="m-0">
                  {{ order.address }}
                </p>
                <p class="m-0">
                  {{ order.district }}
                </p>
                <p class="m-0">
                  {{ order.city }}
                </p>
                <p class="m-0">
                  {{ order.province }}
                </p>
              </div>
              <!-- <hr> -->
              <div class="mt-3">
                <p class="m-0 font-weight-bold">
                  Receipient
                </p>
                <p class="m-0">
                  {{ order.receipientName }}
                </p>
                <p class="m-0">
                  {{ order.receipientPhone }}
                </p>
              </div>
              <!-- <hr> -->
              <div class="mt-3">
                <p class="m-0 font-weight-bold">
                  Delivery Notes
                </p>
                <p class="m-0">
                  {{ order.deliveryNotes ? order.deliveryNotes : '-' }}
                </p>
              </div>
            </div>

            <div class="col-md-5">
              <div class="d-flex align-items-start w-100 px-3">
                <img
                  style="width: 80px; height: 80px; object-fit: cover; object-position: center; background-color: gray;"
                  :src="productVariant.imageUrl"
                  alt="product image"
                >
                <div class="ml-3 w-100">
                  <h6 class="">
                    {{ product.name }}
                  </h6>
                  <!-- <p class="m-0">
                    {{ productVariant.name }} - {{ variantSize ? variantSize.size : '' }}
                  </p> -->
                  <div class="d-flex align-items-center">
                    <div class="px-3 border border-dark rounded-pill text-sm">
                      {{ productVariant.name }}
                    </div>
                    <div v-if="variantSize" class="px-3 ml-1 border border-dark rounded-pill text-sm">
                      {{ variantSize.size }}
                    </div>
                  </div>
                  <p class="m-0 mt-2">
                    {{ toRupiah(orderItems[0].price) }} @ {{ orderItems[0].quantity }}pcs
                  </p>
                  <p class="m-0">
                    {{ product.location }}
                  </p>
                </div>
              </div>

              <div class="d-flex align-items-start w-100 px-3 mt-4">
                <div style="width: 80px; height: 80px;" class="mr-3 flex-shrink-0">
                  <img
                    v-if="orderShipment.receiptFile"
                    style="width: 80px; height: 80px; object-fit: cover; object-position: center; background-color: gray;"
                    :src="orderShipment.receiptFile"
                    alt="receipt image"
                    role="button"
                    @click="onClickReceiptImage(orderShipment.receiptFile)"
                  >
                </div>
                <div class="w-100">
                  <div>
                    <p class="m-0 font-weight-bold">
                      Shipment
                    </p>
                    <hr class="my-1">
                    <div class="d-flex align-items-center justify-content-between">
                      <div class="">
                        <p class="m-0 text-muted font-weight-bold">
                          Company
                        </p>
                        <p class="m-0">
                          {{ orderShipment.shippingCompany || '-' }}
                        </p>
                      </div>
                      <div class="w-50">
                        <p class="m-0 text-muted font-weight-bold">
                          Service
                        </p>
                        <p class="m-0">
                          {{ orderShipment.shippingType || '-' }}
                        </p>
                      </div>
                    </div>

                    <div class="d-flex align-items-center justify-content-between mt-2">
                      <div class="">
                        <p class="m-0 text-muted font-weight-bold">
                          Shipping Cost
                        </p>
                        <p class="m-0">
                          {{ orderShipment.shippingCost ? toRupiah(orderShipment.shippingCost) : '-' }}
                        </p>
                      </div>
                      <div class="w-50">
                        <p class="m-0 text-muted font-weight-bold">
                          Payment Date
                        </p>
                        <p class="m-0">
                          {{ orderShipment.paymentDate ? toddmmyyyy(orderShipment.paymentDate, '/') : '-' }}
                        </p>
                      </div>
                    </div>

                    <div class="d-flex align-items-center justify-content-between mt-2">
                      <div class="">
                        <p class="m-0 text-muted font-weight-bold">
                          Shipping Date
                        </p>
                        <p class="m-0">
                          {{ orderShipment.shippingDate ? toddmmyyyy(orderShipment.shippingDate, '/') : '-' }}
                        </p>
                      </div>
                      <div class="w-50">
                        <p class="m-0 text-muted font-weight-bold">
                          Delivered Date
                        </p>
                        <p class="m-0">
                          {{ orderShipment.deliveredAt ? toddmmyyyy(orderShipment.deliveredAt, '/') : '-' }}
                        </p>
                      </div>
                    </div>

                    <div class="d-flex align-items-center justify-content-between mt-2">
                      <div class="">
                        <p class="m-0 text-muted font-weight-bold">
                          Tracking Number
                        </p>
                        <div class="d-flex align-items-center">
                          <p class="m-0">
                            {{ orderShipment.shippingTrackingNumber || '-' }}
                          </p>
                          <span v-if="orderShipment.shippingTrackingNumber" class="cursor--pointer mb-1 ml-2" @click="clickCopy(orderShipment.shippingTrackingNumber)">
                            <IconCopy
                              color="black"
                            />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-md-4 px-3 border-left soft-border">
              <div class="d-flex align-items-center justify-content-between">
                <div>
                  <p class="m-0 font-weight-bold">
                    Order date
                  </p>
                  <p class="m-0">
                    {{ toddmmyyyy(order.createdAt, '/') }}
                  </p>
                </div>
                <div class="w-50">
                  <p class="m-0 font-weight-bold">
                    Payment date
                  </p>
                  <p class="m-0">
                    {{ orderPayment.paymentDate ? toddmmyyyy(orderPayment.paymentDate, '/') : '-' }}
                  </p>
                </div>
              </div>

              <!-- <hr> -->

              <div class="mt-3">
                <p class="m-0 font-weight-bold">
                  Courier
                </p>
                <div class="d-flex justify-content-between mt-1">
                  <p class="m-0">
                    Company
                  </p>
                  <p class="m-0">
                    {{ order.courierCompany || '-' }}
                  </p>
                </div>
                <div class="d-flex justify-content-between">
                  <p class="m-0">
                    Service
                  </p>
                  <p class="m-0">
                    {{ order.courierService || '-' }}
                  </p>
                </div>
                <div class="d-flex justify-content-between">
                  <p class="m-0">
                    Etd
                  </p>
                  <p class="m-0">
                    {{ `${order.courierEtd ? getCourierEtd(order.courierEtd) : '-'}` }}
                  </p>
                </div>
              </div>

              <!-- <hr> -->

              <div class="mt-3">
                <p class="m-0 font-weight-bold">
                  Payment
                </p>
                <div class="d-flex justify-content-between mt-1">
                  <p class="m-0">
                    {{ orderItems[0].quantity }} x {{ toRupiah(orderItems[0].price) }}
                  </p>
                  <p class="m-0">
                    {{ toRupiah(orderItems[0].quantity * orderItems[0].price) }}
                  </p>
                </div>
                <div class="d-flex justify-content-between">
                  <p class="m-0">
                    Courier cost
                  </p>
                  <p class="m-0">
                    {{ order.courierCost ? toRupiah(order.courierCost) : '-' }}
                  </p>
                </div>
                <div class="d-flex justify-content-between">
                  <p class="m-0">
                    Transfer fee
                  </p>
                  <p class="m-0">
                    {{ orderPayment.transferFee ? toRupiah(orderPayment.transferFee) : '-' }}
                  </p>
                </div>
                <hr class="my-1">
                <div class="d-flex justify-content-between">
                  <p class="m-0">
                    Total
                  </p>
                  <p class="m-0">
                    {{ orderPayment.payment ? toRupiah(orderPayment.payment) : '-' }}
                  </p>
                </div>

                <div class="mt-3">
                  <p class="m-0 font-weight-bold">
                    Invoice ID
                  </p>
                  <div class="d-flex align-items-center">
                    <p class="m-0">
                      {{ orderPayment.popReferralCode || '-' }}
                    </p>
                    <span v-if="orderPayment.popReferralCode" class="cursor--pointer mb-1 ml-2" @click="clickCopy(orderPayment.popReferralCode)">
                      <IconCopy
                        color="black"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- </transition> -->

        <div class="card-footer text-muted d-flex align-items-center justify-content-between">
          <div class="flex-stretch-1 w-100">
            Modified by {{ order.modifiedBy || '-' }} {{ order.modifiedAt ? moment.unix(order.modifiedAt).fromNow() : '' }}
          </div>
          <div class="d-flex align-items-center flex-shrink-0">
            <Button
              v-if="orderStatus.refId === MERCH_ORDER_STATUS.PAID"
              @click="$emit('onClickProcess', order, MERCH_ORDER_STATUS.ON_PROCESS)"
            >
              Process
            </Button>
            <Button
              v-if="orderStatus.refId === MERCH_ORDER_STATUS.ON_PROCESS"
              class="ml-2"
              @click="$emit('onClickShipping', order)"
            >
              Set to Shipping
            </Button>
            <Button
              v-if="orderStatus.refId === MERCH_ORDER_STATUS.SHIPPING"
              class="ml-2"
              @click="$emit('onClickDelivered', order)"
            >
              Set to Delivered
            </Button>
            <Button
              v-if="orderStatus.refId === MERCH_ORDER_STATUS.DELIVERED"
              class="ml-2"
              @click="$emit('onClickComplete', order, MERCH_ORDER_STATUS.COMPLETE)"
            >
              Set to Complete
            </Button>
            <Button
              v-if="orderStatus.refId !== MERCH_ORDER_STATUS.CANCEL"
              variant="outline-primary"
              class="ml-2"
              @click="$emit('onClickProcess', order, MERCH_ORDER_STATUS.CANCEL)"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<script>
import ChevronDown from 'components/icon/chevron-down.vue'
import { toRupiah } from 'helper/utils/currency.js'
import { toddmmyyyy } from 'helper/utils/date.js'
import { MERCH_ORDER_STATUS } from 'merchandise/constant/referential.js'
import Button from 'components/button'

import IconCopy from 'shared/components/icon/copy.vue'
import moment from 'moment'

export default {
  components: {
    ChevronDown,
    Button,
    IconCopy
  },
  props: {
    order: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      moment,
      MERCH_ORDER_STATUS,
      isCollapseBody: false
    }
  },
  computed: {
    orderStatus () {
      return this.order.statusDetail
    },
    orderPayment () {
      return this.order.payment
    },
    orderShipment () {
      return this.order.shipment
    },
    orderItems () {
      return this.order.items
    },
    customer () {
      return this.order.customer
    },
    product () {
      return this.order.product
    },
    productVariant () {
      return this.order.product.productVariant
    },
    variantSize () {
      return this.order.product.productVariant.variantSize
    },
    price () {
      if (this.variantSize) {
        return this.productVariant.price + this.variantSize.additionalPrice
      } else {
        return this.productVariant.price
      }
    }
  },
  methods: {
    toggleCollapse () {
      this.isCollapseBody = !this.isCollapseBody
    },
    onClickReceiptImage (url) {
      window.open(url, '_blank')
    },
    getCourierEtd (day) {
      if (day === '1') {
        return '1 day'
      } else {
        return `${day} days`
      }
    },
    clickCopy (text) {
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
    fallbackCopyText (value) {
      const textArea = document.createElement('textarea')
      textArea.value = value

      // Avoid scrolling to bottom
      textArea.style.top = '0'
      textArea.style.left = '0'
      textArea.style.position = 'fixed'

      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()

      try {
        const successful = document.execCommand('copy')
        if (successful) {
          this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
        }
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err)
      }
      document.body.removeChild(textArea)
    },
    toRupiah,
    toddmmyyyy
  }
}
</script>

<style scoped>
p{
    margin-bottom: 0 !important;
}
.card-body {
    padding: 0 !important;
}
.soft-border {
    border-color: #f6f8f9 !important;
}
.rotate {
    transform: rotate(180deg) !important;
}
.label-status {
    border: 1px solid #000000;
    border-radius: 25px;
    padding: 3px 15px;
}
.fade-enter-active, .fade-leave-active {
  transition: all .5s ease-in;
}
.fade-enter, .fade-leave-to /* .fade-leave-active below version 2.1.8 */ {
  height: 0;
  opacity: 0;
}
</style>
