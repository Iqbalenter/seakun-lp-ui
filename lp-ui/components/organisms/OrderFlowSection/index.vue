<template>
  <div id="order-flow" class="relative overflow-hidden">
    <div
      class="relative pt-8 md:pt-14 lg:pt-20 xl:pt-[94px] pb-[51px] md:pb-16 lg:pb-20 xl:pb-28 bg-contain xl:overflow-hidden"
      :class="backgroundStyle"
    >
      <!-- Shape -->

      <div
        class="absolute right-0 top-[50px] -bottom-[100px] z-10"
        v-if="screenWidth < 640"
      >
        <img
          src="/images/background/order-flow/shape-mobile.webp"
          alt="shape"
          class="z-10 h-[100%] w-[300px]"
        />
      </div>
      <div
        class="absolute right-0 top-[50px] -bottom-[100px] z-10"
        v-if="screenWidth < 1024"
      >
        <img
          src="/images/background/order-flow/shape-tablet.webp"
          alt="shape"
          class="z-10 h-[100%] w-[300px]"
        />
      </div>

      <img
        src="/images/background/order-flow/right-shape.webp"
        alt="shape"
        class="absolute top-0 bottom-0 right-[96px] xl:right-[96px] w-[245px] xl:w-[249px] h-[100%]"
        v-if="screenWidth >= 1440 && screenWidth < 1880"
      />

      <!-- Shape -->

      <div
        v-if="screenWidth >= 1440 && screenWidth < 1880"
        class="absolute bottom-0 right-[277px] w-[81px] h-[120px] bg-cover z-10"
        style="
          background-image: url('/images/background/order-flow/shape-mask.webp');
        "
      />
      <!-- <img
        src="/images/background/order-flow/left-shape.webp"
        alt="shape"
        class="hidden lg:block absolute left-0 bottom-0 w-[200px] object-contain"
      /> -->
      <!-- Shape -->

      <div class="container">
        <div class="text-center text-white relative z-20">
          <img
            v-if="screenWidth >= 768"
            src="/images/background/order-flow/air-ballon.svg"
            alt="air-ballon"
            class="absolute -left-7 lg:-left-10 top-[-20px]"
          />
          <h2 class="text-title">Cara Berlangganan</h2>
          <p
            class="text-sm md:text-base lg:text-lg mt-2 md:mt-1 font-light leading-5 max-w-[300px] mx-auto md:max-w-full"
          >
            Berikut ini cara berlangganan layanan premium di Seakun.id
          </p>
        </div>

        <div
          ref="orderFlowSection"
          class="flex flex-wrap justify-center lg:justify-between gap-x-[15px] gap-y-[65px] md:gap-20 lg:gap-0 items-center xl:gap-0 mt-[68px] lg:mt-[110px]"
        >
          <div v-for="(flow, id) in orderFlow" :key="id" class="relative">
            <div
              class="background--rectangle relative z-10 bg-contain bg-no-repeat w-[156px] lg:w-[170px] xl:w-[198px] h-[123px] xl:h-[137px] flex flex-col justify-end pb-9 lg:pb-7 text-primary backg"
            >
              <div class="mx-auto mb-4 relative z-30">
                <img
                  :src="`/images/illustration/order-flow/${id + 1}.webp`"
                  :alt="flow.step"
                  class="w-[95px] md:w-[100px] lg:w-[110px] xl:w-[120px]"
                />
              </div>
              <div class="flex items-center justify-center gap-2">
                <div
                  class="text-xs lg:text-sm font-bold rounded-xl w-[18px] h-[18px] bg-primary/20 flex items-center justify-center"
                >
                  {{ flow.step }}
                </div>
                <p class="font-semibold text-sm lg:text-base">
                  {{ flow.desc }}
                </p>
              </div>
            </div>
            <div
              class="absolute bottom-0 right-0 left-0 bg-black/15 blur-[12px] h-[50%]"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getDarkMode } from '~/helpers/utils';

export default {
  data() {
    return {
      darkMode: false,
      screenWidth: 0,
      orderFlow: [
        {
          step: 1,
          desc: 'Pesan layanan',
          img: 'step-1',
        },
        {
          step: 2,
          desc: 'Pembayaran',
          img: 'step-2',
        },
        {
          step: 3,
          desc: 'Menunggu proses',
          img: 'step-3',
        },
        {
          step: 4,
          desc: 'Pesanan diterima',
          img: 'step-4',
        },
        {
          step: 5,
          desc: 'Selesai!',
          img: 'step-5',
        },
      ],
    };
  },
  computed: {
    backgroundStyle() {
      if (this.isDarkMode) {
        return 'bg-[#F4BD42]';
      }
      return 'bg-[#F4BD42]';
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

<style scoped>
.background--rectangle {
  background-image: url('/images/background/order-flow/rectangle.png');
}
</style>
