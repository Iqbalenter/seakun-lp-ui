<template>
  <div id="navbar" class="w-full fixed top-0 z-40 tn:py-4 lg:py-0 bg-none">
    <div class="static z-0 w-full text-white">
      <div class="container lg:flex lg:justify-between lg:items-center">
        <nuxt-link to="/">
          <div
            @click="scrollToTop"
            class="flex items-center gap-1 lg:py-0.5 xl:py-1"
          >
            <img
              class="h-6 md:h-8 lg:h-10 relative z-30"
              src="/images/navbar/brand_seakun.svg"
              alt="brand seakun"
            />
            <!-- :src="
            isScroll || open
              ? '/images/campaign/seakun-ramadhan-green.svg'
              : '/images/navbar/brand_seakun_white.svg'
          " -->
          </div>
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<script>
import Logo from '~/components/atoms/Logo.vue';

export default {
  components: {
    Logo,
  },

  mounted() {
    window.addEventListener('scroll', this.handleScrollEffect);
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScrollEffect);
  },
  methods: {
    handleScrollEffect() {
      const myNav = document.getElementById('navbar');
      if (
        document.body.scrollTop >= 50 ||
        document.documentElement.scrollTop >= 50
      ) {
        myNav.classList.add('bg-nav');
        myNav.classList.remove('bg-none');
        this.isScroll = true;
      } else {
        myNav.classList.add('bg-none');
        myNav.classList.remove('bg-nav');
        this.isScroll = false;
      }
    },
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
      this.open = false;
    },
  },
};
</script>

<style scoped>
.bg-nav {
  background-color: #ffff !important;
  box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1) !important;
}
.bg-none {
  background-color: transparent !important;
  box-shadow: none !important;
}
@media (min-width: 800px) {
  .bg-nav {
    background-color: #ffff !important;
    box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1) !important;
    padding-top: 8px !important;
    padding-bottom: 8px !important;
    transition: 1s all ease;
  }
  .bg-none {
    background-color: transparent !important;
    box-shadow: none !important;
    padding-top: 30px !important;
    padding-bottom: 0 !important;
    transition: 1s all ease;
  }
}
@media (max-width: 800px) {
  nav {
    text-transform: uppercase;
  }
}
</style>
