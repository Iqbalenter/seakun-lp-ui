<template>
  <div>
    <div v-if="isLoadingDataOrder" class="flex justify-center py-80 z-10">
      <div
        class="w-full flex justify-center text-primary opacity-50 tn:pb-6 tn:pt-20"
      >
        <i class="fa-solid fa-circle-notch fa-spin fa-5x mx-auto"></i>
      </div>
    </div>

    <SuccessPayment
      v-else-if="result"
      :order="orderDetail"
      :transfer-amount="transferAmount"
      @onClick="toHomePage()"
    />

    <FailedPayment :order="orderNumber" v-else />
  </div>
</template>

<script>
import OrderService from '~/services/OrderServices.js';
import SuccessPayment from './views/SuccessPayment.vue';
import FailedPayment from './views/FailedPayment.vue';
import Article from './views/Article.vue';

export default {
  name: 'PaymentResult',
  layout: 'PaymentResult',
  components: {
    SuccessPayment,
    FailedPayment,
    Article,
  },
  data: () => ({
    OrderService,
    result: false,
    orderDetail: null,
    isLoadingDataOrder: true,
    transferAmount: null,
    orderNumber: null,
  }),
  mounted() {
    this.OrderService = new OrderService(this);
    const {
      success,
      orderUid,
      amount,
      order,
    } = this.$router.history.current.query;
    this.result = success === 'true';
    this.transferAmount = amount;
    this.orderNumber = order;
    this.isLoadingDataOrder = this.result;
    if (this.result) {
      this.getDetailOrderAutomatic(orderUid);
    }
  },
  methods: {
    async getDetailOrderAutomatic(orderUid) {
      const { OrderService } = this;
      try {
        const fetchDetailOrder = await OrderService.getOrderByUid(orderUid);
        if (fetchDetailOrder.data) {
          const { data } = fetchDetailOrder.data;
          this.orderDetail = data;
        } else {
          throw new Error(fetchDetailOrder);
        }
      } catch (error) {
        console.log(error);
        this.$alert.show({
          status: 'error',
          title: 'Terjadi kesalahan',
          message: 'Silahkan coba beberapa saat lagi',
        });
      }
      this.isLoadingDataOrder = false;
    },
    toHomePage() {
      this.$router.push('/');
    },
  },
};
</script>
<style></style>
