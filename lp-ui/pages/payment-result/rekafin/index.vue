<template>
  <div
    class="container mb-8 md:mb-10 lg:mb-12"
    :class="[isWebView ? 'pt-0 md:pt-8' : 'pt-[73px] md:pt-[112px]']"
  >
    <main>
      <LoadingScreen v-if="isFecthingOrderDetail" />
      <div v-else>
        <FailedPayment v-if="!isSuccess" :data="mainOrder" />
        <div
          v-else
          class="flex flex-col md:flex-row md:justify-between md:gap-6"
        >
          <section class="w-full max-w-[640px] relative">
            <Banner />
            <OrderDetail
              :paymentDetail="paymentDetail"
              :data="orderData"
              :totalTransfer="totalTransfer"
            />
            <Button
              class="w-full bg-primary text-white tracking-[0%] leading-[165%] py-[11px] text-base font-semibold mt-6 lg:mt-10"
              label="Login Rekafin"
              @click="toLoginPageRekafin"
            />
          </section>
          <div class="max-w-[380px] xl:max-w-[456px] relative">
            <GuidSection :mainOrder="mainOrder" />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import { getWebviewStatus } from '~/helpers/utils';
import Banner from './views/banner.vue';
import OrderDetail from './views/order-detail.vue';
import Button from '~/components/atoms/Button';
import GuidSection from './views/guid-section.vue';
import PaymentServices from '~/services/PaymentServices';
import FailedPayment from '../views/FailedPayment.vue';
import LoadingScreen from '../views/LoadingScreen.vue';

export default {
  name: 'PaymentResultRekafin',
  layout: 'ThankYou',
  components: {
    Banner,
    OrderDetail,
    Button,
    GuidSection,
    FailedPayment,
    LoadingScreen,
  },
  data() {
    return {
      PaymentServices,
      isWebView: false,
      paymentDetail: null,
      mainOrder: null,
      isFecthingOrderDetail: true,
      isSuccess: true,
      totalTransfer: 0,
      orderData: [],
    };
  },
  beforeMount() {
    this.isWebView = getWebviewStatus();
  },
  mounted() {
    this.PaymentServices = new PaymentServices(this);
    const { success, paymentUid } = this.$router.history.current.query;
    if (paymentUid) {
      this.isSuccess = success == 'true';
      this.getOrderDetail(paymentUid);
    }
  },
  methods: {
    async getOrderDetail(paymentUid) {
      try {
        const { PaymentServices } = this;
        this.isFecthingOrderDetail = true;
        const fetchDetailOrder = await PaymentServices.getPaymentResultDetails(
          paymentUid
        );
        if (fetchDetailOrder.data) {
          const dataResult = fetchDetailOrder.data.data;
          this.paymentDetail = dataResult;
          this.orderData = dataResult.paymentDetail;
          let total = 0;
          dataResult.paymentDetail.forEach((el) => {
            total += el.order.payment;
          });
          this.totalTransfer = total;

          this.mainOrder = this.orderData[0];
        } else {
          throw new Error(fetchDetailOrder);
        }
      } catch (error) {
        console.error(error);
      } finally {
        this.isFecthingOrderDetail = false;
      }
    },
    toLoginPageRekafin() {
      window.open('https://rekafin.id/signin', '_blank');
    },
  },
};
</script>
