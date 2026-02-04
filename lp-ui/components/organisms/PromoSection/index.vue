<template>
  <div id="promo-section" class="w-full pt-4 sm:pt-0" :class="addClass">
    <div
      class="w-full relative mt-[140px] sm:mt-[140px] md:mt-[150px] lg:mt-[70px] xl:mt-[220px]"
    >
      <div
        class="absolute bottom-[100%] right-4 left-4 sm:right-5 sm:left-5 md:left-6 md:right-6 lg:right-9 lg:left-9"
      >
        <img
          src="/images/promo/air-ballon.webp"
          alt="air-ballon"
          class="hidden sm:block"
        />
        <img
          src="/images/promo/air-ballon-mobile.webp"
          alt="air-ballon"
          class="sm:hidden"
        />
      </div>
      <template v-show="banners.length > 1">
        <!-- chevron left -->
        <div
          @click="scrollLeft"
          class="absolute z-10 top-1/2 left-3 xl:left-[22px] transform -translate-y-1/2 w-[26px] lg:w-[32px] h-[26px] lg:h-[32px] rounded-full flex justify-center items-center"
          :class="`${
            activeSlider.id == 1
              ? 'bg-black/10 cursor-not-allowed'
              : 'bg-black/30 cursor-pointer'
          }`"
        >
          <img
            class="mr-[2px]"
            src="/images/icons/atoms/chevron-white-left.svg"
            alt="scroll left"
          />
        </div>
        <!-- chevron right -->
        <div
          @click="scrollRight"
          class="absolute z-10 top-1/2 right-3 xl:right-[22px] transform -translate-y-1/2 w-[26px] lg:w-[32px] h-[26px] lg:h-[32px] rounded-full flex justify-center items-center rotate-180"
          :class="`${
            activeSlider.id == banners.length
              ? 'bg-black/10 cursor-not-allowed'
              : 'bg-black/30 cursor-pointer'
          }`"
        >
          <img
            class="mr-[2px]"
            src="/images/icons/atoms/chevron-white-left.svg"
            alt="scroll right"
          />
        </div>
      </template>

      <div
        v-if="isFetchingBanner"
        class="w-full bg-slate-200 animate-pulse rounded-[10px] lg:rounded-[15px] h-[345px] md:h-[203px] lg:h-[275px]"
      />
      <div
        v-else
        id="promo-scroll"
        class="flex rounded-[10px] lg:rounded-[15px] overflow-hidden"
      >
        <img
          v-for="(banner, id) in banners"
          :key="id"
          :src="isMobileView ? banner.mobileImage : banner.desktopImage"
          @click="onClickBanner(banner)"
          :id="`promo-${banner.id}`"
          class="w-full flex-none"
          :class="[
            banner.internalURL || banner.externalURL ? 'cursor-pointer' : '',
            classImg,
          ]"
          alt="promo"
        />
      </div>
    </div>
    <div
      v-show="banners.length > 1"
      class="-mt-[13px] md:mt-[20px] flex justify-center items-center gap-[4px] lg:gap-[8px] relative z-10"
      :class="radioClass"
    >
      <div
        role="button"
        @click="scrollTo(banner.id)"
        v-for="(banner, id) in banners"
        :key="id"
        class="w-[7px] h-[7px] lg:w-[8px] lg:h-[8px] rounded-full mt-7 sm:mt-0"
        :class="`${
          banner.id == activeSlider.id ? 'bg-primary' : 'bg-[#D9D9D9]'
        }`"
      ></div>
    </div>
  </div>
</template>

<script>
import MasterService from '../../../services/MasterServices';
export default {
  props: {
    addClass: {
      typeof: String,
      default: 'px-4 md:container pt-20',
    },
    classImg: {
      typeof: String,
      default: '',
    },
    radioClass: {
      typeof: String,
      default: '',
    },
  },
  data() {
    return {
      MasterService,
      seakunAppLink: '',
      mobileBanners: [],
      desktopBanners: [],
      banners: [],
      activeSlider: {},
      isMobileView: true,
      isFetchingBanner: true,
      observer: null,
    };
  },
  created() {
    if (process.client) {
      this.setSeakunAppLink();
    }
  },
  async mounted() {
    this.MasterService = new MasterService(this);
    await this.initialization();
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.selectBannersByScreenSize);
    if (this.observer) {
      this.observer.disconnect();
    }
  },
  methods: {
    async initialization() {
      try {
        const fetchRes = await this.MasterService.getSeakunBanner('home');
        const { data } = fetchRes.data;

        if (data && data.length > 0) {
          const filterActiveBanner = data.filter(
            ({ isActive }) => isActive === 1
          );
          this.banners = filterActiveBanner.map((item, idx) => {
            if (item.name === 'Seakun App') {
              return {
                ...item,
                id: idx + 1,
                externalURL: this.seakunAppLink,
              };
            }
            return {
              ...item,
              id: idx + 1,
            };
          });

          if (this.banners.length > 0) {
            const thisSeection = document.getElementById('promo-section');
            let lastWidth = window.innerWidth;
            window.addEventListener('resize', () => {
              if (window.innerWidth !== lastWidth) {
                lastWidth = window.innerWidth;
                this.selectBannersByScreenSize();
              }
            });
            this.selectBannersByScreenSize();
            this.observeScroll(thisSeection);
            this.isFetchingBanner = false;
          }
        }
      } catch (error) {
        console.error({ error });
      }
    },
    onClickBanner(banner) {
      if (banner.internalURL) {
        this.$router.push(banner.internalURL);
      } else if (banner.externalURL) {
        window.open(banner.externalURL, '_blank');
      } else if (banner.id === 5) {
      }
    },
    observeScroll(element) {
      this.observer = new window.IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            if (this.banners.length > 1) {
              let slideCount = 0;
              let isScrollingLeft = false;
              const slidePromo = setInterval(() => {
                if (slideCount !== this.activeSlider.id - 1) {
                  slideCount = this.activeSlider.id - 1;
                  return;
                }
                if (isScrollingLeft) {
                  if (slideCount === 0) {
                    isScrollingLeft = false;
                  } else {
                    slideCount--;
                    this.scrollLeft();
                  }
                }
                if (!isScrollingLeft) {
                  slideCount++;
                  this.scrollRight();
                }
                if (slideCount == this.banners.length - 1) {
                  isScrollingLeft = true;
                }
              }, 10000);
            }
          }
        },
        {
          root: null,
          threshold: 0.1, // set offset 0.1 means trigger if atleast 10% of element in viewport
        }
      );
      this.observer.observe(element);
    },
    selectBannersByScreenSize() {
      let screen = window.innerWidth;
      if (screen <= 500) {
        this.isMobileView = true;
      } else {
        this.isMobileView = false;
      }
      this.activeSlider = this.banners[0];

      this.$nextTick(() => {
        const container = document.getElementById('promo-scroll');
        if (container) {
          container.scrollTo({ left: 0, behavior: 'instant' });
        }
      });
    },
    scrollTo(id) {
      const container = document.getElementById('promo-scroll');
      this.activeSlider = this.banners.find((ban) => ban.id == id);
      if (container) {
        container.scrollTo({
          top: 0,
          left:
            container.clientWidth * this.activeSlider.id -
            container.clientWidth,
          behavior: 'smooth',
        });
      }
    },
    scrollRight() {
      if (this.activeSlider.id < this.banners.length) {
        const container = document.getElementById('promo-scroll');
        const newSliderId = this.activeSlider.id + 1;
        this.activeSlider = this.banners.find((ban) => ban.id == newSliderId);
        if (container) {
          container.scrollTo({
            top: 0,
            left:
              container.clientWidth * this.activeSlider.id -
              container.clientWidth,
            behavior: 'smooth',
          });
        }
      }
    },
    scrollLeft() {
      if (this.activeSlider.id > 1) {
        const container = document.getElementById('promo-scroll');
        const newSliderId = this.activeSlider.id - 1;
        this.activeSlider = this.banners.find((ban) => ban.id == newSliderId);
        if (container) {
          container.scrollTo({
            top: 0,
            left:
              container.clientWidth * this.activeSlider.id -
              container.clientWidth,
            behavior: 'smooth',
          });
        }
      }
    },
    setSeakunAppLink() {
      const userAgent = navigator.userAgent.toLowerCase();
      const isApple =
        userAgent.includes('iphone') || userAgent.includes('macintosh');

      this.seakunAppLink = isApple
        ? 'https://apps.apple.com/id/app/seakun/id6476961583?l=id'
        : 'https://play.google.com/store/apps/details?id=id.seakun.app&hl=id';
    },
  },
};
</script>

<style></style>
