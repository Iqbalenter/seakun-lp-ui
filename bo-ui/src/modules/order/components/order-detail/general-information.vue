<template>
  <Card v-if="!isLoadingOrderData">
    <template #card-header>
      <Row>
        <Column class="col-2 mr-5">
          {{ dataOrder.orderNumber }}
        </Column>
        <Column v-if="dataOrder.package.isHost == 1" class="col-1 btn-warning pt-1 pb-1 text-center rounded-lg">
          User Host
        </Column>
        <Column>
          <div>
            <div class="ml-4 btn-primary pl-2 pr-2 pt-1 pb-1 text-center">
              {{ dataOrder.status.value }}
            </div>
          </div>
        </Column>
        <Column class="col-4 offset-md-2 text-right">
          {{ moment.unix(dataOrder.createdAt).format("LLLL") }}
        </Column>
      </Row>
      <!-- <div class="d-flx">
      </div> -->
    </template>
    <template #card-body>
      <Row>
        <Column>
          <p class="color-grey">
            Info Customer
          </p>
        </Column>
        <Column>
          <p class="color-grey">
            Info Order
          </p>
        </Column>
      </Row>
      <Row>
        <Column>
          <p> {{ dataOrder.customer.name }} </p>
        </Column>
        <Column>
          <p> {{ dataOrder.package.providerName }} </p>
        </Column>
      </Row>
      <Row>
        <Column>
          <p> {{ dataOrder.customer.email.email }} </p>
        </Column>
        <Column>
          <p>
            {{ dataOrder.package.name }}
            <span v-if="dataOrder.isHost == 1" class="font-italic">
              - Is Host
            </span>
          </p>
        </Column>
      </Row>
      <Row>
        <Column>
          <p> {{ dataOrder.customer.phone.phoneNumber }} </p>
        </Column>
        <Column>
          <p class="font-weight-bold color-green">
            {{ toRupiah(dataOrder.payment.price) }}
          </p>
        </Column>
      </Row>
      <Row>
        <Column>
          <Button v-if="dataOrder.status.value === 'Registered'" variant="primary" size="lg" class="float-sm-right" @click="onSubmitUpdateStatus">
            Follow up customer
          </Button>
        </Column>
      </Row>
    </template>
    tasdas>
  </Card>
</template>

<script>

import Card from 'components/card/card'
import moment from 'moment'
import { toRupiah } from 'helper/utils/currency'
import OrderServices from 'order/services'

import {
  Row,
  Column
} from 'components/grid/'
import Button from 'components/button'
export default {
  name: 'OrderDetailGeneralInformation',
  components: {
    Card,
    Row,
    Column,
    Button
  },
  props: {
    dataOrder: {
      type: Object,
      default: () => ({})
    },
    isLoadingOrderData: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    OrderServices,
    moment
  }),
  watch: {
    dataOrder (newValue, oldValue) {
      console.log(newValue)
    }
  },
  mounted () {
    this.OrderServices = new OrderServices(this)
  },
  methods: {
    onSubmitUpdateStatus () {
      this.$emit('onSubmitUpdateStatus')
    },
    toRupiah
  }
}
</script>

<style>

</style>
