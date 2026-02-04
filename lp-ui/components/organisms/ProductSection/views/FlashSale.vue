<template>
  <div
    id="flash-sale"
    class="lg:container"
    v-if="getFlashSaleData.isActive === 1 && !isLoading"
  >
    <div class="bg-primary mt-4 lg:mt-6 p-4 lg:rounded-[10px]">
      <div class="relative overflow-hidden">
        <img
          :src="bannerData.desktopImage"
          class="w-full h-auto object-cover max-lg:hidden rounded-[6px]"
          alt="Flash Sale Banner"
        />

        <div
          class="absolute top-1/2 right-10 -translate-y-1/2 max-lg:hidden lg:block"
        >
          <div class="flex flex-col font-semibold gap-[6px]">
            <p class="font-normal text-xs">Berakhir dalam:</p>
            <div class="flex items-center text-[20px] gap-2">
              <div
                class="bg-[#019C77] text-white w-[46px] h-10 rounded-[6px] flex items-center justify-center"
              >
                {{ countdown.hours }}
              </div>
              <div>:</div>
              <div
                class="bg-[#019C77] text-white w-[46px] h-10 rounded-[6px] flex items-center justify-center"
              >
                {{ countdown.minutes }}
              </div>
              <div>:</div>
              <div
                class="bg-[#019C77] text-white w-[46px] h-10 rounded-[6px] flex items-center justify-center"
              >
                {{ countdown.seconds }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="">
        <img
          :src="bannerData.mobileImage"
          class="lg:hidden w-full h-auto object-cover rounded-[6px]"
          alt="Flash Sale Banner"
        />

        <div class="lg:hidden flex items-center justify-between mt-3 px-2">
          <div class="flex items-center gap-[6px]">
            <img
              src="/images/icons/atoms/watch.svg"
              class="w-[14px] h-[14px] mb-0.5"
              alt="Clock"
            />
            <p class="text-white text-xs">Berakhir dalam:</p>
          </div>
          <div class="flex items-center text-sm gap-2 text-white font-semibold">
            <div
              class="border border-white rounded w-7 h-6 flex items-center justify-center"
            >
              {{ countdown.hours }}
            </div>
            <div class="font-semibold text-white">:</div>
            <div
              class="border border-white rounded w-7 h-6 flex items-center justify-center"
            >
              {{ countdown.minutes }}
            </div>
            <div class="font-semibold text-white">:</div>
            <div
              class="border border-white rounded w-7 h-6 flex items-center justify-center"
            >
              {{ countdown.seconds }}
            </div>
          </div>
        </div>
      </div>

      <div
        class="lg:grid lg:grid-cols-4 mt-4 max-lg:grid max-lg:grid-cols-2 gap-4 max-lg:gap-3"
      >
        <FlashSaleCard
          v-for="(data, idx) in flashSaleVariants"
          :key="idx"
          :data="data"
          @click-card="onClickFlashSaleCard"
        />
      </div>
      <div class="mt-6 lg:mt-9 mb-1">
        <div>
          <nuxt-link
            to="/flash-sale"
            class="flex gap-1 md:gap-2 justify-center items-center"
          >
            <p class="text-sm font-medium text-white">Lihat Semua</p>
            <img
              src="/images/icons/atoms/arrow-right.svg"
              class="md:w-4 md:h-4"
            />
          </nuxt-link>
        </div>
      </div>
    </div>
    <FlashSalePopup :data="modalConfig" @click-close="onClosePopup" />
  </div>
</template>

<script>
import FlashSaleCard from '~/components/mollecules/FlashSaleCard.vue';
import MasterService from '~/services/MasterServices';
import { mapGetters, mapActions } from 'vuex';
import moment from 'moment';
import FlashSalePopup from '~/components/mollecules/FlashSalePopup.vue';
export default {
  components: {
    FlashSaleCard,
    FlashSalePopup,
  },
  name: 'FlashSale',
  data() {
    return {
      MasterService,
      countdown: {
        hours: '00',
        minutes: '00',
        seconds: '00',
      },
      timer: null,
      flashSaleList: [],
      bannerData: {},
      isLoading: true,
      modalConfig: {
        show: false,
        data: '',
      },
    };
  },
  computed: {
    ...mapGetters({
      getFlashSaleData: 'flashSale/getFlashSaleData',
      getFlashSaleVariants: 'flashSale/getFlashSaleVariants',
    }),
    flashSaleVariants() {
      if (this.getFlashSaleVariants?.length > 0) {
        return this.getFlashSaleVariants.slice(0, 4);
      }
    },
  },
  created() {
    this.MasterService = new MasterService(this);
  },
  mounted() {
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
    }),
    async initData() {
      try {
        this.isLoading = true;
        const flashSaleRes = await this.fetchFlashSaleData();
        if (flashSaleRes.isActive === 0) {
          return;
        }

        this.fetchFlashSaleVariants();

        this.bannerData = await this.fetchBanner({
          flashSaleUid: flashSaleRes.uid,
          type: 'home',
        });
        const showFlashSalePopup = localStorage?.getItem('flashSalePopupId');

        if (showFlashSalePopup && showFlashSalePopup === flashSaleRes.uid) {
          return;
        }
        const flashSalePopup = await this.fetchBanner({
          flashSaleUid: flashSaleRes.uid,
          type: 'modal',
        });
        this.modalConfig = {
          show: true,
          bannerData: flashSalePopup,
        };
      } catch (error) {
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
          limit: 2,
        });

        return getRes?.data?.data[0];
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
    onClosePopup() {
      this.modalConfig = {
        show: false,
        bannerData: {},
      };
    },
  },
};
</script>

<style></style>
