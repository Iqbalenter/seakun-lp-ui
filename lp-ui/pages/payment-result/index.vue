<template>
  <div class="w-full font-family">
    <div class="container">
      <div
        class="lg:flex pb-[44px] lg:pb-[64px]"
        :class="[isWebView ? 'pt-8' : 'pt-[73px] md:pt-[112px]']"
      >
        <div class="lg:w-[728px]">
          <div class="col">
            <LoadingScreen v-if="isLoadingDataOrder" />
            <SuccessPayment
              v-else-if="result"
              :payment="detailPayment"
              :data-order="dataOrders"
              :total-price="totalTransfer"
              :transfer-amount="transferAmount"
              @onClick="toHomePage()"
              :isWebView="isWebView"
            />

            <FailedPayment :order="mainOrder" v-else />
          </div>
        </div>
        <!-- right sidebar for desktop -->
        <div class="block w-full lg:w-[368px] ml-0 lg:ml-[24px]">
          <div class="lg:hidden border border-[#E9EDEC] mt-6"></div>

          <BannerMerchandise />

          <!--start banner tip temporary -->
          <div class="sticky top-[50px] md:top-[75px] mb:0 lg:mb-[12px]">
            <img
              v-if="bannerTIPSrc != ''"
              class="cursor-pointer min-w-full rounded-lg h-[69px]"
              :class="bannerTIPWidth"
              :src="bannerTIPSrc"
              src="/images/general-gift/tip.svg"
              alt="tips banner"
              @click="toTipPage"
            />
          </div>
          <!-- end banner tip temporary -->
          <Article />
          <Adsense
            styleAds="mt-5 h-[300px] md:h-[300px]"
            slotAds="8541468485"
          />
        </div>
        <!-- right sidebar for desktop -->
      </div>
    </div>
  </div>
</template>
<script>
import PaymentServices from '~/services/PaymentServices';
import SuccessPayment from './views/SuccessPayment.vue';
import FailedPayment from './views/FailedPayment.vue';
// import Article from './views/Article.vue';
import Article from '~/components/organisms/RecommendArticle';
import BannerMerchandise from '~/components/organisms/BannerMerchandise';
import { getWebviewStatus } from '~/helpers/utils';
import Adsense from '~/components/mollecules/Adsense.vue';
import LoadingScreen from './views/LoadingScreen.vue';

export default {
  name: 'PaymentResult',
  // layout: 'new',
  // layout: 'PaymentResult',
  layout: 'ThankYou',

  components: {
    SuccessPayment,
    Adsense,
    FailedPayment,
    Article,
    BannerMerchandise,
    LoadingScreen,
  },
  data: () => ({
    PaymentServices,
    detailPayment: null,
    result: false,
    dataOrders: [],
    bannerTIPWidth: '',
    bannerTIPSrc: '',
    isLoadingDataOrder: true,
    totalTransfer: null,
    transferAmount: null,
    mainOrder: {},
    isWebView: false,
  }),
  beforeMount() {
    this.isWebView = getWebviewStatus();
  },
  mounted() {
    this.PaymentServices = new PaymentServices(this);
    const { success, paymentUid } = this.$router.history.current.query;
    if (success == 'true') {
      this.result = true;
    } else {
      this.result = false;
    }
    localStorage.removeItem('swo');
    this.getDetailOrderAutomatic(paymentUid);
    this.handleBannerTIPWidth();
    window.addEventListener('resize', this.handleBannerTIPWidth);
  },
  methods: {
    async getDetailOrderAutomatic(paymentUid) {
      const { PaymentServices } = this;
      this.isLoadingDataOrder = true;
      try {
        const fetchDetailOrder = await PaymentServices.getPaymentResultDetails(
          paymentUid
        );
        if (fetchDetailOrder.data) {
          const dataResult = fetchDetailOrder.data.data;
          this.detailPayment = dataResult;
          this.dataOrders = dataResult.paymentDetail;
          let total = 0;
          dataResult.paymentDetail.forEach((el) => {
            total += el.order.price;
            this.transferAmount += el.order.payment;
          });
          this.totalTransfer = total;
          this.mainOrder = this.dataOrders[0];
        } else {
          throw new Error(fetchDetailOrder);
        }
      } catch (error) {
        console.log(error);
      }
      this.isLoadingDataOrder = false;
    },
    toHomePage() {
      if (this.isWebView) {
        this.$router.push('/webview/digital-products');
      } else {
        this.$router.push('/');
      }
    },
    toTipPage() {
      this.$router.push('/tip');
    },
    handleBannerTIPWidth() {
      if (process.client) {
        if (window.innerWidth < 425) {
          this.bannerTIPWidth = 'h-[99px]';
          this.bannerTIPSrc = '/images/general-gift/tip-2.svg';
        } else if (window.innerWidth < 600) {
          this.bannerTIPSrc = '/images/general-gift/tip-2.svg';
          this.bannerTIPWidth = 'h-[150px]';
        } else if (window.innerWidth < 1024) {
          this.bannerTIPSrc = '/images/general-gift/tip.svg';
          this.bannerTIPWidth = 'h-[170px]';
        } else {
          this.bannerTIPWidth = 'h-[170px]';
          this.bannerTIPSrc = '/images/general-gift/tip.svg';
        }
      }
    },
  },
};
</script>
<style></style>
