<template>
  <div
    class="pt-[80px] md:pt-14 xl:pt-0 relative overflow-hidden pb-10 md:pb-[50px] lg:pb-[100px] md:border-none"
    :class="[textStyle, backgroundColor]"
  >
    <div
      ref="heroSection"
      class="container md:min-h-[385px] lg:min-h-[450px] xl:min-h-[647px] 2xl:min-h-[650px] flex flex-col-reverse md:flex-row items-center md:justify-between gap-8"
    >
      <!-- sun -->
      <!-- sun--animation -->
      <img
        v-if="screenWidth !== 0 && screenWidth >= 1024"
        src="/images/hero/sun.webp"
        alt="sun"
        class="absolute w-[70px] xl:w-[90px] -left-2 xl:left-[58px] 2xl:left-20 lg:top-[60px] xl:top-20"
        lazy="loading"
      />
      <!-- plane -->
      <!-- plane--animation -->
      <img
        src="/images/hero/plane-right.webp"
        alt="sun"
        class="absolute w-[104px] xl:w-[135px] right-0 top-[88px] lg:top-[100px] xl:top-[197px]"
        lazy="loading"
      />

      <section
        class="text-white md:flex flex-col justify-center items-start mb-6 md:mb-0 relative"
      >
        <div
          class="space-y-2 md:space-y-3 lg:space-y-6 !font-normal w-full sm:max-w-[380px] md:max-w-[476px] text-center md:text-left mx-auto md:mx-0"
        >
          <p
            class="text-[22px] sm:text-[26px] md:text-[28px] lg:text-[28px] xl:text-[36px] font-semibold leading-7 lg:leading-9 xl:leading-[48px]"
          >
            Patungan Layanan Premium <br />
            Aman, Legal dan Lebih Hemat
          </p>
          <p
            class="text-sm sm:text-base md:text-base xl:text-[20px] font-medium"
          >
            Mari bergabung dengan komunitas patungan terbesar di Indonesia. Cek
            pilihan layananmu sekarang!
          </p>
        </div>
        <div
          class="max-w-[310px] sm:max-w-[410px] md:max-w-none w-full !mx-auto relative pb-[72px] md:pb-0 z-20"
        >
          <Button
            variant="primary"
            add-class="mt-6 md:mt-8 py-3 px-8 text-base font-bold  w-full md:w-fit"
            @click="onClickOrder"
            >Lihat Layanan</Button
          >
          <div
            class="flex gap-3 mt-4 md:mt-5 lg:mt-7 xl:mt-8 justify-between md:justify-start"
          >
            <div>
              <a
                :href="mobileAppLink.appStore"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  v-if="screenWidth !== 0 && screenWidth >= 768"
                  src="/images/mobile-app-banner/app-store.svg"
                  alt="app-store"
                  class="w-full md:h-9 lg:h-10 xl:h-11"
                />
                <img
                  v-else-if="screenWidth !== 0 && screenWidth < 768"
                  src="/images/mobile-app-banner/app-store-mobile.svg"
                  alt="app-store"
                  class="w-full"
                />
              </a>
            </div>
            <div>
              <a
                :href="mobileAppLink.playStore"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  v-if="screenWidth !== 0 && screenWidth >= 768"
                  src="/images/mobile-app-banner/play-store.svg"
                  alt="play-store"
                  class="w-full md:h-9 lg:h-10 xl:h-11"
                />
                <img
                  v-else-if="screenWidth !== 0 && screenWidth < 768"
                  src="/images/mobile-app-banner/play-store-mobile.svg"
                  alt="play-store"
                  class="md:hidden w-full"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
      <section class="relative">
        <img
          src="/images/hero/earth.webp"
          alt="earth"
          class="w-full max-w-[300px] lg:max-w-[400px] xl:max-w-[420px] mt-5 md:mt-0"
        />
      </section>
    </div>
    <div class="absolute -bottom-1 md:bottom-0">
      <img
        v-if="screenWidth !== 0 && screenWidth >= 768"
        :src="cloudsSrc"
        alt="clouds"
        class="w-full"
        loading="lazy"
      />
      <img
        v-if="screenWidth !== 0 && screenWidth < 768"
        :src="cloudsMobileSrc"
        alt="clouds"
        class="w-full md:hidden"
        loading="lazy"
      />
    </div>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button';
import { mobileAppLink } from '~/constants/mobile-app-link';
import { getDarkMode } from '../../../helpers/utils';

export default {
  components: {
    Button,
  },
  data() {
    return {
      mobileAppLink,
      dotLottie: null,
      darkMode: false,
      screenWidth: 0,
    };
  },
  computed: {
    textStyle() {
      if (this.darkMode) {
        return 'text-white';
      }
      return 'text-white';
    },
    backgroundColor() {
      if (this.darkMode) {
        return 'bg-[#95D0FD]';
      }
      return 'bg-[#95D0FD]';
    },
    cloudsSrc() {
      if (this.darkMode) {
        return '/images/hero/clouds.webp';
      }
      return '/images/hero/clouds.webp';
    },
    cloudsMobileSrc() {
      if (this.darkMode) {
        return '/images/hero/clouds-mobile.webp';
      }
      return '/images/hero/clouds-mobile.webp';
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
    onClickOrder() {
      const penggunaSection = document.getElementById('provider');
      penggunaSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest',
      });
    },
  },
};
</script>

<style scoped>
@media (max-width: 768px) {
  .hero-background {
    background: linear-gradient(
      to top left,
      #0a123b 0%,
      #0c1742 19%,
      #122356 48%,
      #1c3875 81%,
      #23458a 100%
    );
  }
}
@media (min-width: 768px) {
  .hero-background {
    background: linear-gradient(
      to right,
      #0a123b 0%,
      #0c1742 19%,
      #122356 48%,
      #0e1e3f 81%,
      #0c1e44 100%
    );
  }
}

.sun--animation {
  animation: sun 2s ease-in-out;
}

.plane--animation {
  animation: plane 2s ease-in-out;
}

@media (max-width: 1440px) {
  @keyframes plane {
    from {
      transform: translate(100px, 100px);
      opacity: 0.5;
    }
    to {
      transform: translate(0, 0);

      opacity: 1;
    }
  }
}

@media (min-width: 1440px) {
  @keyframes plane {
    from {
      transform: translate(50px, 50px);
      opacity: 0.5;
    }
    to {
      transform: translate(0, 0);

      opacity: 1;
    }
  }
}

@keyframes sun {
  from {
    transform: translatey(80px);
    opacity: 0.3;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>
