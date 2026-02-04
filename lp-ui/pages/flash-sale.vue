<template>
  <div class="pb-10">
    <Navbar showProfile v-if="!isWebView" containerClass="container-semabar" />
    <div class="hidden lg:block">
      <template v-if="isLoading">
        <div class="shimmer w-full lg:h-[190px] xl:h-[280px]" />
      </template>
      <template v-else>
        <img :src="bannerData.desktopImage" class="w-full h-auto" />
      </template>
    </div>

    <div class="container-semabar">
      <div class="lg:absolute top-0 pt-[68px] lg:pt-[106px]">
        <Breadcrumb
          :text="breadcrumbLinks.name"
          :linkHome="breadcrumbLinks.linkHome"
        />
      </div>
      <div class="lg:hidden mt-4">
        <template v-if="isLoading">
          <div class="shimmer w-full h-[70px] md:h-[150px] rounded-lg" />
        </template>
        <template v-else>
          <img
            :src="bannerData.mobileImage"
            class="w-full h-auto object-cover"
            alt="Flash Sale Banner"
          />
        </template>
      </div>

      <div class="mt-4 md:mt-7 lg:mt-[50px]">
        <div class="flex items-center gap-3">
          <div class="flex items-center gap-[6px]">
            <img
              src="/images/flash-sale/count-down.svg"
              alt="count-down"
              class="w-[14px] lg:w-[18px]"
            />
            <p class="text-xs lg:text-sm">Berakhir dalam:</p>
          </div>

          <div
            class="flex items-center text-white text-[10px] lg:text-sm gap-1 lg:gap-2"
          >
            <div
              class="bg-primary font-semibold rounded w-[22px] lg:w-[28px] h-5 lg:h-6 flex items-center justify-center"
            >
              {{ countdown.hours }}
            </div>
            <div class="text-xs lg:text-sm font-semibold text-main">:</div>
            <div
              class="bg-primary font-semibold rounded w-[22px] lg:w-[28px] h-5 lg:h-6 flex items-center justify-center"
            >
              {{ countdown.minutes }}
            </div>
            <div class="text-xs lg:text-sm font-semibold text-main">:</div>
            <div
              class="bg-primary font-semibold rounded w-[22px] lg:w-[28px] h-5 lg:h-6 flex items-center justify-center"
            >
              {{ countdown.seconds }}
            </div>
          </div>
        </div>
        <div
          class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4 mt-4 md:mt-5 lg:mt-6"
        >
          <FlashSaleCard
            v-for="(provider, idx) in getFlashSaleVariants"
            :key="provider.uid"
            :data="provider"
            @click-card="onClickFlashSaleCard"
            shadow
          />

          <!-- <RekaSaleCard
            v-for="(provider, idx) in getRekaSaleData"
            :key="idx"
            :data="provider"
            @click-card="$router.push('/provider/rekafin')"
            shadow
          /> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from '~/components/mollecules/BaseNavbar.vue';
import Breadcrumb from '../components/atoms/Breadcrumb.vue';
import FlashSaleCard from '../components/mollecules/FlashSaleCard.vue';
import MasterService from '~/services/MasterServices';
import { mapGetters, mapActions } from 'vuex';
import moment from 'moment';
import RekaSaleCard from '~/components/rekafin/RekaSaleCard.vue';
import { getWebviewStatus } from '../helpers/utils';

export default {
  name: 'FlashSalePage',
  components: {
    Navbar,
    Breadcrumb,
    FlashSaleCard,
    RekaSaleCard,
  },
  data() {
    return {
      MasterService,
      provider: {
        name: 'Flash Sale',
      },
      flashSaleList: [],
      bannerData: [],
      isLoading: true,
      countdown: {
        hours: '00',
        minutes: '00',
        seconds: '00',
      },
      timer: null,
      isWebView: false,
    };
  },
  computed: {
    ...mapGetters({
      getFlashSaleData: 'flashSale/getFlashSaleData',
      getFlashSaleVariants: 'flashSale/getFlashSaleVariants',
      getRekaSaleData: 'flashSale/getRekaSaleData',
    }),
    rekasaleList() {
      const data = this.getRekaSaleData;
      if (data.packages && data.packages.length > 0) {
        const variants = data.packages.map((item) => item.variants).flat();

        return variants;
      }
      return [];
    },
    breadcrumbLinks() {
      if (this.isWebView) {
        return {
          name: 'Flash Sale',
          linkHome: '/webview/digital-products',
        };
      }
      return {
        name: 'Flash Sale',
        linkHome: '/#product-digital',
      };
    },
  },
  created() {
    this.MasterService = new MasterService(this);
  },

  mounted() {
    this.isWebView = getWebviewStatus();
    this.initData();

    this.startCountdown();
  },
  beforeDestroy() {
    clearInterval(this.timer);
  },
  methods: {
    ...mapActions({
      fetchFlashSaleData: 'flashSale/fetchFlashSaleData',
      fetchFlashSaleVariants: 'flashSale/fetchFlashSaleVariants',
      getFlashSaleBanner: 'flashSale/getFlashSaleBanner',
      getProviderRekafin: 'flashSale/getProviderRekafin',
    }),
    moment,
    async initData() {
      try {
        this.isLoading = true;
        const flashSaleRes = await this.fetchFlashSaleData();
        if (flashSaleRes.isActive === 0 || flashSaleRes?.error === 404) {
          this.$router.push('/');
        }
        const startDate = this.getFlashSaleData?.startDate;
        const nowWIB = this.moment().utcOffset(7).unix();
        if (nowWIB < startDate) {
          this.$router.push('/');
        }
        this.fetchFlashSaleVariants();
        await this.fetchBanner({ flashSaleUid: flashSaleRes.uid });
        this.getProviderRekafin();
      } catch (error) {
        this.$router.push('/');
        console.error(error);
      } finally {
        this.isLoading = false;
      }
    },
    async fetchBanner(params) {
      try {
        const getRes = await this.getFlashSaleBanner({
          ...params,
          page: 1,
          limit: 10,
          type: 'pdp',
        });

        this.bannerData = getRes?.data?.data[0];
      } catch (error) {
        console.error({ error });
      }
    },
    onClickFlashSaleCard(data) {
      this.$router.push({
        path: '/provider',
        query: {
          id: data.packageVariantDetail.providerUid,
        },
      });
    },
    startCountdown() {
      this.updateCountdown();

      this.timer = setInterval(() => {
        this.updateCountdown();
      }, 1000);
    },

    updateCountdown() {
      const endDate = this.getFlashSaleData?.endDate;
      if (!endDate || isNaN(endDate)) {
        return;
      }

      const now = moment().utcOffset(7);
      const end = moment.unix(endDate).utcOffset(7);

      if (!end.isValid()) {
        return;
      }

      const diff = end.diff(now);

      if (diff <= 0) {
        this.countdown = {
          hours: '00',
          minutes: '00',
          seconds: '00',
        };
        return;
      }

      const duration = moment.duration(diff);

      const hours = String(Math.floor(duration.asHours())).padStart(2, '0');
      const minutes = String(duration.minutes()).padStart(2, '0');
      const seconds = String(duration.seconds()).padStart(2, '0');

      this.countdown = { hours, minutes, seconds };
    },
  },
};
</script>

<style></style>
