<template>
  <div
    class="pt-[35px] md:pt-10 lg:pt-[52px] xl:pt-[112px] pb-8 sm:pb-14 md:pb-12 lg:pb-16 xl:pb-[86px] text-center container xl:!pr-[60px] 2xl:!pr-[80px] relative z-30"
  >
    <div
      class="flex flex-col xl:flex-row-reverse xl:justify-between xl:items-start gap-6 xl:gap-0"
    >
      <div
        class="px-[15px] lg:px-0 w-full max-w-[389px] lg:max-w-full xl:max-w-[389px] mx-auto text-center xl:text-left"
      >
        <h2
          class="text-[20px] md:text-[24px] lg:text-[28px] font-semibold"
          :class="titleStyle"
        >
          Jadilah bagian dari Seakun
        </h2>
        <p
          class="text-sm lg:text-base mt-2 md:mt-0 font-light"
          :class="subtitleStyle"
        >
          Dapatkan manfaat Patungan Berlangganan. Nikmati layanan premium dengan
          lebih hemat, aman dan legal
        </p>
      </div>
      <div
        ref="portfolioSection"
        class="flex flex-wrap justify-between sm:justify-center md:justify-between lg:justify-center lg:gap-5 xl:justify-start gap-y-5 sm:gap-x-14 sm:gap-y-4 md:gap-0 w-full xl:mt-0 xl:gap-5 mt-12 sm:mt-14 md:mt-20 lg:mt-24"
      >
        <div
          v-for="(port, id) in portfolioData"
          :key="id"
          class="w-[156px] lg:w-[170px] h-[172px] lg:h-[190px] flex flex-col justify-end pb-[60px] md:pb-[70px] lg:pb-[75px] text-white bg-contain bg-no-repeat relative"
          :style="`backgroundImage: url('/images/background/portfolio/${
            id + 1
          }.png')`"
        >
          <section>
            <img
              :src="`/images/illustration/portfolio/${id + 1}.webp`"
              :alt="port.name"
              :class="port.imgClass"
              class="mx-auto mb-6 md:mb-5"
            />
          </section>
          <div v-if="getSeakunPortfolio.isLoading">
            <p
              class="animate-pulse bg-slate-200 rounded w-[70px] lg:w-[100px] h-5 lg:h-6 mx-auto"
            />
          </div>
          <p
            v-else
            class="font-semibold text-[24px] lg:text-[28px] leading-5 lg:leading-6 relative"
          >
            {{ port.value }}
          </p>
          <p class="text-sm lg:text-base font-medium mb-2 md:mb-0 mt-1">
            {{ port.name }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getDarkMode } from '~/helpers/utils';
import MasterService from '~/services/MasterServices';
import { mapGetters, mapActions } from 'vuex';

export default {
  data() {
    return {
      MasterService,
      darkMode: false,
      screenWidth: 0,
      portfolio: [
        {
          name: 'Pengguna',
          slug: 'user',
          imgClass: 'w-[110px] md:w-[105px] lg:w-[120px]',
        },
        {
          name: 'Transaksi',
          slug: 'transaction',
          imgClass: 'w-[86px] md:w-[90px] lg:w-[96px]',
        },
        {
          name: 'Layanan',
          slug: 'service',
          imgClass: 'w-[82px] md:w-[86px] lg:w-[91px]',
        },
        {
          name: 'Tingkat Kepuasan',
          slug: 'rating',
          imgClass: 'w-[91px] md:w-[95px] lg:w-[99px]',
        },
      ],
    };
  },
  computed: {
    ...mapGetters({
      getSeakunPortfolio: 'getSeakunPortfolio',
    }),
    portfolioData() {
      const data = this.getSeakunPortfolio?.data;
      if (data) {
        const setValue = this.portfolio.map((item) => {
          const matchedKey = Object.keys(data).find((key) => item.slug === key);
          if (matchedKey) {
            return {
              ...item,
              value: data[matchedKey],
            };
          }
          return item;
        });
        return setValue;
      }
    },
    titleStyle() {
      if (this.isDarkMode) {
        return 'text-main';
      }
      return 'text-main';
    },
    subtitleStyle() {
      if (this.isDarkMode) {
        return 'text-main/70';
      }
      return 'text-main/70';
    },
  },
  mounted() {
    this.isDarkMode = this.getDarkMode();
    this.screenWidth = this.$screenSize.getScreenWidth();
    this.getPortfolio();
    this.removeResizeListener = this.$screenSize.onScreenWidthChange(
      (width) => {
        this.screenWidth = width;
      }
    );
  },
  beforeDestroy() {
    if (this.removeResizeListener) {
      this.removeResizeListener();
    }
  },
  methods: {
    ...mapActions({
      getPortfolio: 'getPortfolio',
    }),
    getDarkMode,
  },
};
</script>
