<template>
  <div class="bg-white">
    <div
      class="w-full fixed top-0 z-40 flex items-center bg-white shadow h-[49px] sm:h-[64px]"
      v-show="!isWebView"
    >
      <div class="static z-0 w-full lg:flex lg:justify-between">
        <div class="container">
          <nuxt-link to="/">
            <img
              alt="brand seakun"
              src="/images/navbar/new_brand_seakun.svg"
              class="h-[30px] md:h-10"
            />
          </nuxt-link>
        </div>
      </div>
    </div>
    <div class="font-family">
      <Nuxt />
    </div>
    <Footer v-show="!isWebView" />
  </div>
</template>
<script>
import Footer from '~/components/mollecules/Footer';
import { getWebviewStatus } from '~/helpers/utils';

export default {
  components: {
    Footer,
  },
  data() {
    return {
      isWebView: true,
    };
  },
  beforeMount() {
    this.isWebView = getWebviewStatus();
  },
};
</script>

<style>
html {
  font-family: 'Config Rounded' !important;
  font-size: 16px;
}

.font-family {
  font-family: 'Config Rounded' !important;
}
*,
*:before,
*:after {
  box-sizing: border-box;
  margin: 0;
}
</style>
