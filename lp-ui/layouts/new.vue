<template>
  <div class="">
    <NavbarBlankOld
      :classContainer="[isPaymentPage ? 'container-payment' : 'container']"
      className=" shadow"
      v-show="!isWebView"
    />
    <div class="container-wrapper" :class="{ '!mt-8': isWebView }">
      <Nuxt />
    </div>
    <Footer v-show="!isWebView && !isPaymentPage" />
  </div>
</template>
<script>
import NavbarBlankOld from '~/components/mollecules/NavbarBlankOld';
import Footer from '~/components/mollecules/Footer';
import { getWebviewStatus } from '../helpers/utils';

export default {
  name: 'new',
  components: {
    NavbarBlankOld,
    Footer,
  },
  data() {
    return {
      isWebView: true,
    };
  },
  computed: {
    isPaymentPage() {
      return this.$route.path === '/payment';
    },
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
*,
*:before,
*:after {
  box-sizing: border-box;
  margin: 0;
}
.container-wrapper {
  background-color: #ffff !important;
}
</style>
<!-- margin-top: -110px;
padding-top: 165px; -->
