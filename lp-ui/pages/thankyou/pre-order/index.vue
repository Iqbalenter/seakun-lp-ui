<template>
  <div class="w-full font-family">
    <div class="container">
      <div
        class="lg:flex pb-[44px] lg:pb-[64px]"
        :class="isWebView ? 'pt-20 md:pt-10' : 'pt-[154px] md:pt-[112px]'"
      >
        <div class="lg:w-[728px]">
          <div class="col">
            <div v-if="dataDetailOrder.loading" class="text-center">
              <p class="font-bold shimmer w-full md:my-2"></p>
              <p class="font-bold shimmer w-full md:my-2"></p>
              <p class="font-bold shimmer w-2/3 md:my-2"></p>

              <ProductHighLightLoading />
            </div>
            <div v-else>
              <Adsense
                styleAds="h-[160px] md:h-[160px] mb-4"
                slotAds="8541468485"
              />
              <PreOrder :detailOrder="dataDetailOrder.data" />
            </div>
          </div>
        </div>
        <!-- right sidebar for desktop -->
        <div class="block w-full lg:w-[368px] ml-0 lg:ml-[24px]">
          <div class="lg:hidden border border-[#E9EDEC] mt-6"></div>

          <BannerMerchandise />
          <Article />
        </div>
        <!-- right sidebar for desktop -->
      </div>
    </div>
  </div>
</template>

<script>
import OrderCard from './views/OrderCard.vue';
import {
  currencyFormat,
  getOrderStatusLabel,
} from '~/helpers/word-transformation.js';
import PreOrder from './views/PreOrder.vue';
import Article from '~/components/organisms/RecommendArticle';
import BannerMerchandise from '~/components/organisms/BannerMerchandise';
// import Article from './views/RekomendArticle.vue';
import Button from '~/components/atoms/Button.vue';
import { mapGetters, mapActions } from 'vuex';
import ProductHighLightLoading from '~/components/mollecules/ProductHighlightLoading.vue';
import { unixToIndonesianDate } from '~/helpers/word-transformation';
import Footer from '~/components/mollecules/Footer.vue';
import { getWebviewStatus } from '../../../helpers/utils';
import Adsense from '~/components/mollecules/Adsense.vue';

export default {
  // layout: 'new',
  layout: 'ThankYou',
  // layout: 'PaymentResult',
  components: {
    Adsense,
    BannerMerchandise,
    OrderCard,
    Button,
    ProductHighLightLoading,
    PreOrder,
    Article,
    Footer,
  },

  data() {
    return {
      isWebView: true,
    };
  },
  computed: {
    ...mapGetters({
      dataDetailOrder: 'getDetailOrder',
    }),
    provider() {
      return this.dataDetailOrder.data.provider.name;
    },
    member() {
      return this.dataDetailOrder.data.member;
    },
  },
  beforeMount() {
    this.isWebView = getWebviewStatus();
  },

  mounted() {
    const { order_uid, customer_uid } = this.$router.history.current.query;
    if (order_uid && customer_uid) {
      this.getDetailOrder(order_uid, customer_uid);
      console.log('this.dataDetailOrder.data');
      console.log(JSON.stringify(this.dataDetailOrder.data));
    }
  },
  methods: {
    ...mapActions({
      getDetailOrder: 'getDetailOrder',
    }),

    currencyFormat,
    getOrderStatusLabel,
    unixToIndonesianDate,
  },
};
</script>

<style scoped>
.font-family {
  font-family: 'Config Rounded' !important;
}
</style>
