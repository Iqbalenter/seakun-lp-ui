<template>
  <div class="bg-white">
    <Navbar />
    <IntroSection />
    <ProductBackgroundSection />
    <ProductDetailSection @onClickOrder="onClickOrder" />
    <PricingSection @onClickOrder="onClickOrder" />
    <BenefitSection />
    <QuoteSection />
    <OrderFlowSection />
    <DocumentationSection />
    <TestimonySection />
    <FaqSection />
    <CtaBannerSection @onClickOrder="onClickOrder" />
    <div class="bg-[#420D92] pt-10 md:pt-14 lg:pt-[60px] xl:pt-[70px]">
      <Footer
      classMain="!bg-[#420D92]"
      classText="!text-white"
      />
    </div>
  </div>
</template>

<script>
import Navbar from './views/Navbar.vue';
import IntroSection from './views/IntroSection.vue';
import ProductBackgroundSection from './views/ProductBackgroundSection.vue';
import ProductDetailSection from './views/ProductDetailSection.vue';
import PricingSection from './views/PricingSection.vue';
import BenefitSection from './views/BenefitSection.vue';
import QuoteSection from './views/QuoteSection.vue';
import OrderFlowSection from './views/OrderFlowSection.vue';
import DocumentationSection from './views/DocumentationSection.vue';
import TestimonySection from './views/TestimonySection.vue';
import FaqSection from './views/FaqSection.vue';
import CtaBannerSection from './views/CtaBannerSection.vue';
import Footer from '~/components/mollecules/Footer.vue';
import { mapActions, mapGetters } from 'vuex';
export default {
  components: {
    Navbar,
    IntroSection,
    ProductBackgroundSection,
    ProductDetailSection,
    PricingSection,
    BenefitSection,
    QuoteSection,
    OrderFlowSection,
    DocumentationSection,
    TestimonySection,
    FaqSection,
    CtaBannerSection,
    Footer,
  },
  data() {
    return {};
  },
  computed: {
    ...mapGetters({
      providerSekurban: 'getProviderSekurban',
    }),
  },
  mounted() {
    if (!this.providerSekurban.uid) {
      this.fetchProviderSekurban();
    }
  },
  methods: {
    ...mapActions({
      fetchProviderSekurban: 'fetchProviderSekurban',
      createOrder: 'createOrder',
    }),
    onClickOrder() {
      const sekurban = this.providerSekurban;
      const customerUid = this.$cookies.get('customerUid');
      if (customerUid) {
        const payload = {
          packageVariantUid: sekurban.variants[0].uid,
          ispreorder: sekurban.variants[0].isPo === 1,
          userhost: sekurban.variants[0].isHost === 1,
        };
        this.createOrder(payload);
      } else {
        this.$alert.show({
          status: 'error',
          duration: 4000,
          message: 'Harap login untuk memesan',
        });
        setTimeout(() => {
          this.$router.push('/login');
        }, 2000);
      }
    },
  },
};
</script>

<style>
#sekurban-page {
  font-family: 'Nunito Sans', sans-serif !important;
}
</style>
