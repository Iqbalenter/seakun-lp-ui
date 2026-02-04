<template>
  <div
    class="bg-[#00BA88] pt-11 lg:pt-0 relative h-[570px] lg:h-[500px] xl:h-[600px] overflow-hidden flex flex-col lg:flex-row justify-between lg:justify-normal items-center"
  >
    <div
      class="container flex flex-col md:flex-row items-center md:justify-between relative"
    >
      <div
        ref="bannerMobile"
        class="text-white text-center md:text-left w-full z-20 relative"
      >
        <p class="text-title">Kini Telah Hadir Seakun App</p>
        <p
          class="text-sm md:text-base lg:text-lg mt-2 md:mt-1 font-light leading-5 md:leading-6 lg:leading-7 md:max-w-[300px] lg:max-w-[330px] xl:max-w-[400px]"
        >
          Dengan beragam fitur menarik dan informasi terupdate layanan kami.
        </p>
        <div class="relative">
          <div
            class="flex justify-center md:justify-start items-center gap-4 md:gap-5 mt-6 md:mt-8 relative z-20"
          >
            <a
              :href="mobileAppLink.appStore"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div
                class="w-[136px] h-[120px] md:w-[140px] md:h-auto xl:w-[170px] bg-[#FFFFFF] rounded-xl p-4 text-main"
              >
                <template v-if="getSeakunPortfolio.isLoading">
                  <p
                    class="animate-pulse bg-slate-200 rounded w-[70px] lg:w-[100px] h-5 lg:h-6 mx-auto"
                  />
                </template>
                <p
                  v-else
                  class="text-lg leading-6 tracking-normal font-semibold text-center"
                >
                  {{ getSeakunPortfolio.data.iosRating }}
                </p>
                <div class="flex gap-1 justify-center items-center mt-1">
                  <img
                    v-for="(star, index) in iosStars"
                    :key="index"
                    :src="`/images/app-rating/${star}`"
                    alt="star"
                    class="w-[14px] lg:w-[16px] xl:w-[18px]"
                  />
                </div>
                <img
                  src="/images/app-rating/app-store-mobile.svg"
                  alt="app-store"
                  class="w-full mt-3 h-auto md:hidden"
                />
                <img
                  src="/images/app-rating/app-store.svg"
                  alt="app-store"
                  class="w-full mt-3 h-auto hidden md:block"
                />
              </div>
            </a>

            <a
              :href="mobileAppLink.playStore"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div
                class="w-[136px] h-[120px] md:w-[150px] md:h-auto xl:w-[170px] bg-[#FFFFFF] rounded-xl p-4 text-main"
              >
                <template v-if="getSeakunPortfolio.isLoading">
                  <p
                    class="animate-pulse bg-slate-200 rounded w-[70px] lg:w-[100px] h-5 lg:h-6 mx-auto"
                  />
                </template>
                <p
                  v-else
                  class="text-lg leading-6 tracking-normal font-semibold text-center"
                >
                  {{ getSeakunPortfolio.data.androidRating }}
                </p>
                <div class="flex gap-1 justify-center items-center mt-1">
                  <img
                    v-for="(star, index) in androidStars"
                    :key="index"
                    :src="`/images/app-rating/${star}`"
                    alt="star"
                    class="w-[14px] lg:w-[16px] xl:w-[18px]"
                  />
                </div>
                <img
                  src="/images/app-rating/play-store-mobile.svg"
                  alt="app-store"
                  class="w-full mt-3 md:hidden"
                />
                <img
                  src="/images/app-rating/play-store.svg"
                  alt="app-store"
                  class="w-full mt-3 hidden md:block"
                />
              </div>
            </a>
          </div>
        </div>
      </div>
      <div class="hidden lg:flex justify-end xl:w-full absolute right-0">
        <div class="translate-y-[348px] -mr-[94px]">
          <img
            src="/images/background/mobile-app-banner/1.webp"
            alt="1"
            class="h-[918px]"
            id="phone-1"
          />
        </div>
        <div class="translate-y-[120px] -mr-[94px]">
          <img
            src="/images/background/mobile-app-banner/2.webp"
            alt="1"
            class="h-[1314px]"
            id="phone-2"
          />
        </div>
        <div class="translate-y-[150px]">
          <img
            src="/images/background/mobile-app-banner/3.webp"
            alt="1"
            class="h-[920px] xl:mr-[120px]"
            id="phone-3"
          />
        </div>
      </div>
    </div>
    <div
      class="flex justify-between h-[269px] lg:hidden w-full relative items-end"
    >
      <img
        :alt="item"
        class="object-contain translate-y-[279px]"
        :class="[item % 2 == 0 ? 'h-[229px]' : 'h-[279px]']"
        v-for="item in 5"
        :src="`/images/background/mobile-app-banner/mobile/${item}.webp`"
        :key="item"
        :id="`mockup-mobile-${item}`"
      />
    </div>
  </div>
</template>

<script>
import { mobileAppLink } from '~/constants/mobile-app-link';
import { mapGetters } from 'vuex';

export default {
  data() {
    return {
      mobileAppLink,
    };
  },
  computed: {
    ...mapGetters({
      getSeakunPortfolio: 'getSeakunPortfolio',
    }),
    iosRating() {
      return this.getSeakunPortfolio?.data?.iosRating || '';
    },
    androidRating() {
      return this.getSeakunPortfolio?.data?.androidRating || '';
    },
    iosStars() {
      const data = this.getSeakunPortfolio.data;
      if (data) {
        const fullStars = Math.floor(data.iosRating);
        const hasHalfStar = data.iosRating % 1 >= 0.5;
        const totalStars = 5;

        const stars = [];

        for (let i = 0; i < fullStars; i++) {
          stars.push('star-full.svg');
        }

        if (hasHalfStar) {
          stars.push('star-half.svg');
        }

        while (stars.length < totalStars) {
          stars.push('star-empty.svg');
        }

        return stars;
      }
    },
    androidStars() {
      const data = this.getSeakunPortfolio.data;
      if (data) {
        const fullStars = Math.floor(data.androidRating);
        const hasHalfStar = data.androidRating % 1 >= 0.5;
        const totalStars = 5;

        const stars = [];

        for (let i = 0; i < fullStars; i++) {
          stars.push('star-full.svg');
        }

        if (hasHalfStar) {
          stars.push('star-half.svg');
        }

        while (stars.length < totalStars) {
          stars.push('star-empty.svg');
        }

        return stars;
      }
    },
  },
  mounted() {
    window.addEventListener('resize', this.updateScreenWidth);
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    };
    const phone1 = document.getElementById('phone-1');
    const phone2 = document.getElementById('phone-2');
    const phone3 = document.getElementById('phone-3');

    const mobilePhone1 = document.getElementById('mockup-mobile-1');
    const mobilePhone2 = document.getElementById('mockup-mobile-2');
    const mobilePhone3 = document.getElementById('mockup-mobile-3');
    const mobilePhone4 = document.getElementById('mockup-mobile-4');
    const mobilePhone5 = document.getElementById('mockup-mobile-5');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !this.isShow) {
          this.isShow = true;
          phone1.classList.add('animation-1');
          phone2.classList.add('animation-2');
          phone3.classList.add('animation-3');

          mobilePhone1.classList.add('animation-1-mobile');
          mobilePhone2.classList.add('animation-2-mobile');
          mobilePhone3.classList.add('animation-3-mobile');
          mobilePhone4.classList.add('animation-4-mobile');
          mobilePhone5.classList.add('animation-5-mobile');
        } else if (!entry.isIntersecting && this.isShow) {
          this.isShow = false;
          phone1.classList.remove('animation-1');
          phone2.classList.remove('animation-2');
          phone3.classList.remove('animation-3');

          mobilePhone1.classList.remove('animation-1-mobile');
          mobilePhone2.classList.remove('animation-2-mobile');
          mobilePhone3.classList.remove('animation-3-mobile');
          mobilePhone4.classList.remove('animation-4-mobile');
          mobilePhone5.classList.remove('animation-5-mobile');
        }
      });
    }, options);

    observer.observe(this.$refs.bannerMobile);
  },
};
</script>

<style scoped>
.animation-1 {
  animation: phone1 2s linear;
}
.animation-2 {
  animation: phone2 2s linear;
}

.animation-3 {
  animation: phone1 2s linear;
}

.animation-1-mobile {
  animation: phone1--mobile 1s 0.3s forwards;
}
.animation-2-mobile {
  animation: phone1--mobile 1s 0.5s forwards;
}

.animation-3-mobile {
  animation: phone1--mobile 1s forwards;
}
.animation-4-mobile {
  animation: phone1--mobile 1s 0.6s forwards;
}
.animation-5-mobile {
  animation: phone1--mobile 1s 0.8s forwards;
}

@keyframes phone1--mobile {
  0% {
    transform: translateY(279px);
  }
  100% {
    transform: translateY(0);
  }
}

@keyframes phone1 {
  0% {
    transform: translateY(600px);
  }

  100% {
    transform: translateY(0);
  }
}
@keyframes phone2 {
  0% {
    transform: translateY(-600px);
  }
  100% {
    transform: translateY(0);
  }
}
</style>
