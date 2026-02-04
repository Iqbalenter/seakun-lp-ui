<template>
  <div class="relative lg:pb-20 md:pb-[170px] 4xl:pb-[300px] z-10">
    <img
      v-if="screenWidth !== 0 && screenWidth >= 1024"
      src="/images/background/benefits/background.webp"
      alt="background"
      id="benetifs-map"
      class="absolute lg:-top-[200px] xl:-top-[340px] 2xl:-top-[400px] 3xl:-top-[550px] 4xl:-top-[650px] 4xl:bottom-0 left-0 right-0 -z-10 object-contain"
    />
    <img
      v-if="screenWidth !== 0 && screenWidth < 1024"
      src="/images/background/benefits/bg-mobile.webp"
      alt="background"
      id="benetifs-map-mobile"
      class="background__position--mobile absolute top-[210px] left-0 right-0 w-full object-contain"
    />

    <!-- Shape -768px -->
    <img
      v-if="screenWidth !== 0 && screenWidth < 640"
      src="/images/background/benefits/shape-mobile.webp"
      alt="shape"
      id="shape-mobile"
      class="absolute h-[954px] sm:h-[900px] !right-0 left-0 bottom-[133px] md:bottom-[200px] -z-20 w-full"
      lazy="loading"
    />
    <img
      v-if="screenWidth !== 0 && screenWidth >= 640 && screenWidth < 768"
      src="/images/background/benefits/shape-640.webp"
      alt="shape"
      id="shape-640"
      class="absolute h-[1000px] !right-0 left-0 bottom-[203px] md:bottom-[200px] -z-20 w-full"
    />
    <img
      v-if="screenWidth !== 0 && screenWidth >= 768 && screenWidth < 1024"
      src="/images/background/benefits/shape-768.webp"
      alt="shape"
      id="shape-768"
      class="absolute h-[1000px] !right-0 left-0 bottom-[133px] md:bottom-[200px] -z-20 w-full"
    />

    <div
      class="padding--mobile pt-10 sm:pt-12 md:pt-16 lg:pt-5 pb-[360px] sm:pb-[400px] 4xl:pt-[100px] container relative z-20"
    >
      <div class="relative z-20">
        <p class="text-title text-center" :class="titleStyle">
          Beragam Manfaat <br />
          Yang Bisa Kamu Dapatkan
        </p>
      </div>
      <div
        class="mt-8 sm:mt-9 lg:mt-10 xl:mt-11 grid grid-cols-2 max-w-[400px] md:max-w-[450px] lg:max-w-[500px] xl:max-w-[628px] justify-items-stretch mx-auto gap-x-4 sm:gap-x-8 md:gap-x-9 lg:gap-x-[50px] xl:gap-x-[60px] gap-y-4 sm:gap-y-5 lg:gap-y-6 xl:gap-y-8 relative z-20"
        ref="benefitsSection"
      >
        <div
          v-for="item in benefits"
          :key="item.text"
          class="flex items-center gap-3 justify-self-center"
        >
          <img
            :src="`/images/benefit/${item.icon}.svg`"
            :alt="item.text"
            class="w-7 sm:w-9 lg:w-11 xl:w-[50px]"
          />

          <p
            class="text-xs md:text-sm lg:text-base font-medium w-[114px] lg:w-[135px]"
            :class="subtitleStyle"
          >
            {{ item.text }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import NetflixSubscribers from '../../animation/benefits/NetflixSubscribers.vue';
import SpotifySubscribers from '../../animation/benefits/SpotifySubscribers.vue';
import CanvaSubscribers from '../../animation/benefits/CanvaSubscribers.vue';
import YoutubeSubscribers from '../../animation/benefits/YoutubeSubscribers.vue';
import { getDarkMode } from '~/helpers/utils';

export default {
  components: {
    NetflixSubscribers,
    SpotifySubscribers,
    CanvaSubscribers,
    YoutubeSubscribers,
  },
  data() {
    return {
      darkMode: false,
      screenWidth: 0,
      backgroundClass: 'background--desktop',
      benefits: [
        {
          text: 'Hemat Hingga 70%',
          icon: 'percent',
        },
        {
          text: 'Privasi Terjamin',
          icon: 'privacy',
        },
        {
          text: 'Customer Service Responsif',
          icon: 'customer-service',
        },
        {
          text: 'Beragam Metode Pembayaran',
          icon: 'payment',
        },
        {
          text: 'Layanan Legal dan Resmi',
          icon: 'legal',
        },
        {
          text: 'Pengingat Pembayaran',
          icon: 'reminder',
        },
      ],
    };
  },
  computed: {
    titleStyle() {
      if (this.isDarkMode) {
        return 'text-[#2F2A32]';
      }
      return 'text-[#2F2A32]';
    },
    subtitleStyle() {
      if (this.isDarkMode) {
        return 'text-main';
      }
      return 'text-main';
    },
  },

  mounted() {
    this.isDarkMode = this.getDarkMode();
    this.screenWidth = this.$screenSize.getScreenWidth();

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
    getDarkMode,
  },
};
</script>

<!-- .background--desktop {
  animation: appear 2s forwards;
} -->
<style scoped>
@media (min-width: 430px) {
  .padding--mobile {
    padding-bottom: 500px !important;
  }
}

@media (max-width: 640px) {
  .background__position--mobile {
    top: calc(250px - 10vw);
  }
}

@media (min-width: 640px) {
  .background__position--mobile {
    top: calc(165px - 10vw);
  }
}

@media (min-width: 768px) {
  .background__position--mobile {
    top: calc(220px - 10vw);
  }
}
</style>
