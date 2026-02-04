<template>
  <div
    id="testimony"
    class="pt-8 sm:pt-14 md:pt-20 lg:pt-24 xl:pt-[112px] pb-8 md:pb-10 lg:pb-[53px] relative"
    :class="[{ 'show-more': isShowMore }, backgroundStyle]"
  >
    <!-- Shape -->
    <img
      v-if="screenWidth >= 1024"
      src="/images/background/testimony/shape.webp"
      alt="shape"
      class="absolute -top-[150px] right-0 -left-0"
    />
    <!-- Shape -->
    <div class="container">
      <div class="relative text-white">
        <div>
          <p class="text-title text-white">
            <span class="md:hidden"> Apa kata mereka? </span>
            <span class="hidden md:block">
              Apa kata mereka yang menggunakan Seakun?
            </span>
          </p>
          <p
            class="text-sm md:text-base lg:text-lg mt-2 md:mt-1 font-light leading-5 md:leading-6 lg:leading-7"
          >
            Sejak 2020, lebih dari {{ numberOfUsers }} pengguna telah menikmati
            pengalaman berpatungan yang memuaskan bersama kami.
          </p>
        </div>
      </div>
      <div
        class="relative mt-4 sm:mt-5 md:mt-6 lg:mt-8"
        v-if="!isFetchingTestimony"
      >
        <ButtonChevron
          v-if="tweetScrollPosition !== 0"
          mode="left"
          class="hidden xl:block absolute z-10 -left-12 top-1/2 transform -translate-y-1/2"
          @click-chevron="scrollTweet('left')"
        />
        <TwitterTestimony :data="testimonies" />
        <ButtonChevron
          v-if="!isTweetEndScroll"
          mode="right"
          class="hidden xl:block absolute z-10 -right-12 top-1/2 transform -translate-y-1/2"
          @click-chevron="scrollTweet('right')"
        />
      </div>
    </div>
  </div>
</template>

<script>
import TwitterTestimony from './views/TwitterTestimony.vue';
import TiktokTestimony from './views/TiktokTestimony.vue';
import InstagramTestimony from './views/InstagramTestimony.vue';
import ButtonChevron from '~/components/atoms/ButtonChevron.vue';
import Button from '~/components/atoms/Button.vue';
import { getDarkMode } from '~/helpers/utils';
import MasterService from '../../../services/MasterServices';
import { mapGetters } from 'vuex';

export default {
  components: {
    TwitterTestimony,
    TiktokTestimony,
    InstagramTestimony,
    ButtonChevron,
    Button,
  },
  data() {
    return {
      MasterService,
      tweetScrollPosition: 0,
      tiktokScrollPosition: 0,
      instagramScrollPosition: 0,
      isTweetEndScroll: false,
      isTiktokEndScroll: false,
      isInstagramEndScroll: false,
      isShowMore: false,
      darkMode: false,
      screenWidth: 0,
      testimonies: [],
      isFetchingTestimony: true,
    };
  },
  computed: {
    ...mapGetters({
      getSeakunPortfolio: 'getSeakunPortfolio',
    }),
    numberOfUsers() {
      const user = this.getSeakunPortfolio?.data?.user;
      if (user) {
        return user;
      }
      return '105.000+';
    },
    backgroundStyle() {
      if (this.isDarkMode) {
        return 'bg-[#2d2d2d]';
      }
      return 'bg-[#2d2d2d]';
    },
  },
  mounted() {
    this.MasterService = new MasterService(this);
    this.fetchTestimonies();

    this.isDarkMode = this.getDarkMode();
    this.screenWidth = this.$screenSize.getScreenWidth();

    this.removeResizeListener = this.$screenSize.onScreenWidthChange(
      (width) => {
        this.screenWidth = width;
      }
    );
    window.addEventListener('scroll', this.scrollEventForTestimonies);
  },
  beforeDestroy() {
    if (this.removeResizeListener) {
      this.removeResizeListener();
    }
    window.removeEventListener('scroll', this.scrollEventForTestimonies);
  },
  methods: {
    getDarkMode,
    scrollTweet(direction) {
      const tweetContainer = document.getElementById('tweet-container');
      if (direction === 'right') {
        tweetContainer.scrollLeft += 600;
      } else {
        tweetContainer.scrollLeft -= 600;
      }
    },
    scrollTiktok(direction) {
      const tiktokContainer = document.getElementById('tiktok-container');
      if (direction === 'right') {
        tiktokContainer.scrollLeft += 600;
      } else {
        tiktokContainer.scrollLeft -= 600;
      }
    },
    scrollInstagram(direction) {
      const instagramContainer = document.getElementById('instagram-container');
      if (direction === 'right') {
        instagramContainer.scrollLeft += 600;
      } else {
        instagramContainer.scrollLeft -= 600;
      }
    },
    async fetchTestimonies() {
      try {
        this.isFetchingTestimony = true;
        const getRes = await this.MasterService.getSeakunTestimonies();
        if (getRes.status === 200) {
          const { data } = getRes.data;
          this.testimonies = data;
        }
      } catch (error) {
        console.error({ error });
      } finally {
        this.isFetchingTestimony = false;
      }
    },
    scrollEventForTestimonies() {
      const tweetContainer = document.getElementById('tweet-container');
      if (tweetContainer) {
        tweetContainer.addEventListener('scroll', () => {
          const tweetMaxScrollWidth =
            tweetContainer.scrollWidth - tweetContainer.clientWidth;
          this.tweetScrollPosition = tweetContainer.scrollLeft;
          if (this.tweetScrollPosition >= tweetMaxScrollWidth) {
            this.isTweetEndScroll = true;
          } else {
            this.isTweetEndScroll = false;
          }
        });
      }
    },
  },
};
</script>

<style>
.fade-feed {
  background: linear-gradient(
    rgba(251, 251, 251, 0.2),
    rgba(251, 251, 251, 0.4),
    rgba(251, 251, 251, 0.6),
    rgba(251, 251, 251, 0.8),
    #fbfbfb,
    #fbfbfb
  );
}
.show-more {
  margin-bottom: -1110px;
}

.slide-down-enter-active {
  transition: all 0.8s ease;
}
.slide-down-leave-active {
  transition: all 0.8s ease;
  transform: translateY(100vh);
}
.slide-down-enter,
.slide-fade-leave-to {
  transform: translateY(100vh);
}
</style>
