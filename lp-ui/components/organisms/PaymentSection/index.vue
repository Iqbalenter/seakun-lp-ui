<template>
  <div
    class="min-h-[740px] md:h-[800px] lg:h-[700px] xl:h-[987px] pb-[175px] relative 3xl:overflow-hidden"
    :class="backgroundStyle"
    id="payment-section"
  >
    <!-- Background and Shape (max-width: 1024px) -->

    <div
      v-if="screenWidth >= 768 && screenWidth < 1024"
      class="absolute top-[130px] right-0 left-0"
    >
      <img
        src="/images/background/payment/shape-tablet.webp"
        alt="shape"
        class="h-[500px] w-full"
      />
    </div>
    <div
      v-if="screenWidth >= 1024 && screenWidth < 1440"
      class="absolute top-[130px] right-0 left-0"
    >
      <img
        src="/images/background/payment/shape-lg.webp"
        alt="shape"
        class="h-[500px] w-full"
      />
    </div>

    <div v-if="screenWidth < 768" class="absolute top-0 right-0 left-0">
      <img
        src="/images/background/payment/bg-mobile.webp"
        alt="shape"
        class="h-[570px] w-full"
      />
    </div>
    <!-- Background and Shape (max-width: 1024px) end-->

    <!-- Illustration -->

    <div
      class="absolute bottom-[29%] md:bottom-[24%] lg:bottom-[18%] xl:bottom-[22%] 2xl:bottom-[22%] 3xl:bottom-[25%] left-[13%] md:left-[15%] xl:left-[32%] 2xl:left-[33%] 3xl:left-[41%] z-10"
    >
      <img
        src="/images/illustration/payment-section/left.webp"
        alt="payment"
        class="w-[110px] md:w-[125px] lg:w-[150px]"
      />
    </div>
    <div
      class="absolute bottom-[50%] md:bottom-[48%] lg:bottom-[45%] xl:bottom-[45%] right-[10%] md:right-[8%] xl:right-[23%] 2xl:right-[23%] z-10"
    >
      <img
        src="/images/illustration/payment-section/right.webp"
        alt="payment"
        class="w-[110px] md:w-[125px] lg:w-[150px]"
      />
    </div>
    <!-- Illustration end-->

    <div
      class="absolute xl:right-[246px] 2xl:right-[240px] 3xl:right-0 left-0 3xl:left-[20%] -top-[105px]"
      v-if="screenWidth >= 1440"
    >
      <img
        src="/images/background/payment/shape-xl.webp"
        alt="shape"
        class="h-[890px] w-full 3xl:w-[1600px]"
      />
    </div>

    <div class="w-full h-full relative z-10">
      <div class="container pt-10 md:pt-[60px] lg:pt-[80px] xl:pt-[100px]">
        <div>
          <div class="text-center">
            <h2 class="text-title text-main">Metode Pembayaran</h2>
            <p
              class="text-sm md:text-base lg:text-lg mt-2 md:mt-1 font-light text-main/70 leading-5 md:leading-6 lg:leading-7 md:max-w-[627px] mx-auto"
            >
              Bertransaksi di Seakun sudah sangat mudah karena dilengkapi dengan
              beragam metode pembayaran. Mulai dari Virtual Account, E-wallet,
              QRIS hingga retail.
            </p>
          </div>
        </div>
        <div class="mt-5 relative" ref="paymentSection">
          <!--start Sparkle -->
          <div v-if="screenWidth < 1440">
            <img
              src="/images/background/payment/sparkle-mobile.svg"
              alt="sparkle"
              class="absolute -bottom-[90px] lg:-bottom-[65px] left-[37px] sm:left-[50px] md:left-[80px] lg:left-[110px]"
            />
          </div>
          <div v-if="screenWidth >= 1440">
            <img
              src="/images/background/payment/sparkle.svg"
              alt="sparkle"
              class="absolute xl:-left-[40px] 2xl:-left-[150px] -bottom-[82px]"
            />
            <img
              src="/images/background/payment/sparkle-2.svg"
              alt="sparkle"
              class="absolute xl:-right-[90px] 2xl:-right-[155px] top-[12px]"
            />
            <img
              src="/images/background/payment/sparkle-3.svg"
              alt="sparkle"
              class="absolute xl:right-[10px] 2xl:-right-[40px] -bottom-[182px]"
            />
          </div>

          <!-- Sparkle end-->
          <img
            class="w-[300px] md:w-[525px] mx-auto"
            src="/images/payment/seakun-payment.webp"
            alt="pembayaran di seakun"
          />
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
    };
  },
  computed: {
    backgroundStyle() {
      if (this.isDarkMode) {
        return 'bg-[#FFF8EA]';
      }
      return 'bg-[#FFF8EA]';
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
