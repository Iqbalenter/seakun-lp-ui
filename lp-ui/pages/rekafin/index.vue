<template>
  <div>
    <BaseNavbar :menus="navbarMenus" navbar-class="font-proxima" />
    <HeroSection />
    <IntroSection />
    <BenefitsSection />
    <HowToUse />
    <PlanAndPricing />
    <Features />
    <BannerCTA />
    <Testimonies />
    <FAQ />
    <Footer />
  </div>
</template>

<script>
import BaseNavbar from '~/components/mollecules/BaseNavbar.vue';
import HeroSection from '../../components/rekafin/HeroSection.vue';
import IntroSection from '../../components/rekafin/IntroSection.vue';
import BenefitsSection from '../../components/rekafin/BenefitsSection.vue';
import HowToUse from '../../components/rekafin/HowToUse.vue';
import PlanAndPricing from '../../components/rekafin/PlanAndPricing/index.vue';
import Features from '../../components/rekafin/Features.vue';
import BannerCTA from '../../components/rekafin/BannerCTA.vue';
import Testimonies from '../../components/rekafin/Testimonies.vue';
import FAQ from '../../components/rekafin/FAQ.vue';
import Footer from '~/components/mollecules/Footer.vue';
export default {
  components: {
    BaseNavbar,
    HeroSection,
    IntroSection,
    BenefitsSection,
    HowToUse,
    PlanAndPricing,
    Features,
    BannerCTA,
    Testimonies,
    FAQ,
    Footer,
  },
  data() {
    return {
      navbarMenus: [
        {
          label: 'Apa itu Rekafin?',
          tag: 'intro-section',
        },
        {
          label: 'Benefit',
          tag: 'benefit-section',
        },
        {
          label: 'Cara Penggunaan',
          tag: 'how-to-use',
        },
        {
          label: 'Plan Berlangganan',
          tag: 'plan-and-pricing',
        },
        {
          label: 'Testimoni',
          tag: 'testimonies-section',
        },
        {
          label: 'FAQ',
          tag: 'faq-section',
        },
      ],
    };
  },
};
</script>
