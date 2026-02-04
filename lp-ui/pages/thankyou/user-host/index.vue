<template>
  <div
    class="w-full font-family"
    :class="isWebView ? 'pt-20 md:pt-10' : 'pt-[154px] md:pt-[112px]'"
  >
    <div class="container">
      <div class="lg:flex pb-[44px] lg:pb-[64px]">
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
              <UserHost
                :detailOrder="dataDetailOrder.data"
                :userHostProcedure="flow"
              />
            </div>
          </div>
        </div>
        <!-- right sidebar for desktop -->
        <div
          class="block w-full lg:w-[368px] ml-0 lg:ml-[24px] mt-6 lg:mt-0 space-y-9 lg:space-y-6"
        >
          <!-- <div class="lg:hidden border border-[#E9EDEC] mt-6"></div> -->
          <div @click="$router.push('/provider/rekafin')">
            <img
              src="/images/thankyou/banner-rekafin-user-host-mobile.webp"
              alt="rekafin"
              loading="lazy"
              class="sm:hidden cursor-pointer w-full"
            />
            <img
              src="/images/thankyou/banner-rekafin-user-host.webp"
              alt="rekafin"
              loading="lazy"
              class="hidden sm:block w-full cursor-pointer"
            />
          </div>

          <!-- <BannerMerchandise /> -->
          <Article />
        </div>
        <!-- right sidebar for desktop -->
      </div>
    </div>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button';
import { mapGetters, mapActions } from 'vuex';
import UserHost from './views/UserHost.vue';
import Article from '~/components/organisms/RecommendArticle';
import BannerMerchandise from '~/components/organisms/BannerMerchandise';
import { getWebviewStatus } from '../../../helpers/utils';
import Adsense from '~/components/mollecules/Adsense.vue';

export default {
  name: 'PreOrderPage',
  // layout: 'new',
  layout: 'ThankYou',
  data() {
    return {
      isWebView: true,
    };
  },
  components: {
    Button,
    Adsense,
    Article,
    UserHost,
    BannerMerchandise,
  },
  beforeMount() {
    this.isWebView = getWebviewStatus();
  },
  computed: {
    ...mapGetters({
      dataDetailOrder: 'getDetailOrder',
      userHostProcedure: 'getUserHostProcedure',
    }),
    flow() {
      return this.userHostProcedure?.flow;
    },
    provider() {
      return this.dataDetailOrder.data.provider.name;
    },
    member() {
      return this.dataDetailOrder.data.member;
    },
  },
  mounted() {
    const { order_uid, customer_uid } = this.$router.history.current.query;
    if (order_uid && customer_uid) {
      this.getDetailOrder(order_uid, customer_uid);
    }
  },
  methods: {
    ...mapActions({
      getDetailOrder: 'getDetailOrder',
    }),
  },
};
</script>

<style scoped></style>
