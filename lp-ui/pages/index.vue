<template>
  <div>
    <Navbar />
    <HeaderSection />
    <PortofolioSection />
    <BenefitSection />
    <!-- <SeakunHelpBanner /> -->
    <PromoSection />
    <!-- <FlashSaleBanner /> -->
    <ProductSection />
    <RekafinBanner />
    <NonDigitalProduct />
    <OrderFlowSection />
    <PaymentSection />
    <CopyrightSection />
    <CompanyPartnerSection />
    <TestimonySection />
    <UserGroupSection />
    <MobileAppBanner />
    <QnaSection />
    <ProhibitionAndWarningBanners />
    <WarningOrder />
    <PartnershipBanner />
    <Footer />
    <SeakunHelpFloatingButton @click="onClickFloatingButton" />
    <FlashSaleFloatingBtn />

    <!-- <ModalSekurbanBanner /> -->
    <ModalSeakunHelp
      :show-modal="isShowModalSeakunHelp"
      @closeModal="onCloseModalSeakunHelp"
    />
    <!-- <CampaignFloatingBtn /> -->
    <!-- <CampaignPopup /> -->
  </div>
</template>

<script>
import Navbar from '~/components/mollecules/Navbar';

import HeaderSection from '~/components/organisms/HeaderSection';
import PortofolioSection from '~/components/organisms/PortofolioSection';
import PromoSection from '~/components/organisms/PromoSection';
import ProductSection from '~/components/organisms/ProductSection';
import RekafinBanner from '~/components/organisms/ProductSection/RekafinBanner.vue';
import NonDigitalProduct from '~/components/organisms/ProductSection/NonDigitalProduct.vue';
import CompanyPartnerSection from '~/components/organisms/CompanyPartnerSection';
import OrderFlowSection from '~/components/organisms/OrderFlowSection';
import PaymentSection from '~/components/organisms/PaymentSection';
import TestimonySection from '~/components/organisms/TestimonySection';
import UserGroupSection from '~/components/organisms/UserGroupSection';
import BenefitSection from '~/components/organisms/BenefitSection';
import QnaSection from '~/components/organisms/QnaSection';
import WarningOrder from '~/components/organisms/WarningOrder';
import PartnershipBanner from '~/components/organisms/PartnershipBanner';
import Footer from '~/components/mollecules/Footer';
import SeakunHelpBanner from '~/components/organisms/SeakunHelpBanner';
import SeakunHelpFloatingButton from '~/components/mollecules/SeakunHelpFloatingButton';
import ModalSekurbanBanner from '~/components/mollecules/ModalSekurbanBanner';
import ModalSeakunHelp from '~/components/mollecules/ModalSeakunHelp';
import ModalBase from '~/components/atoms/ModalBase';
import MobileAppBanner from '~/components/organisms/MobileAppBanner';
import ProhibitionAndWarningBanners from '~/components/organisms/ProhibitionAndWarningBanners';
import CopyrightSection from '~/components/organisms/CopyrightSection';
import CampaignFloatingBtn from '../components/campaign-conan/base/FloatingBtn.vue';
import FlashSaleFloatingBtn from '../components/mollecules/FlashSaleFloatingBtn.vue';

import { mapActions, mapGetters } from 'vuex';
import FlashSaleBanner from '../components/campaign-conan/FlashSaleBanner.vue';
import moment from 'moment';

export default {
  components: {
    Navbar,
    HeaderSection,
    PortofolioSection,
    PromoSection,
    ProductSection,
    RekafinBanner,
    NonDigitalProduct,
    CompanyPartnerSection,
    OrderFlowSection,
    PaymentSection,
    TestimonySection,
    UserGroupSection,
    BenefitSection,
    QnaSection,
    WarningOrder,
    PartnershipBanner,
    Footer,
    SeakunHelpBanner,
    SeakunHelpFloatingButton,
    ModalSekurbanBanner,
    ModalSeakunHelp,
    ModalBase,
    MobileAppBanner,
    ProhibitionAndWarningBanners,
    CopyrightSection,
    CampaignFloatingBtn,
    FlashSaleBanner,
    FlashSaleFloatingBtn,
  },
  data() {
    return {
      isShowModalSeakunHelp: false,
      isShowModalBase: false,
    };
  },
  computed: {
    ...mapGetters({
      providerList: 'getProviders',
      groupList: 'getGroups',
    }),
  },
  mounted() {
    this.checkReferralCode();
    const userGroup = document.getElementById('pengguna');
    if (this.providerList.list.length === 0) {
      this.fetchProvider('youtube');
    } else {
      this.isShowModalBase = false;
    }
    this.observeUserGroupSection(userGroup);
  },
  methods: {
    ...mapActions({
      fetchProvider: 'fetchProvider',
      fetchGroup: 'fetchGroup',
    }),
    observeUserGroupSection(element) {
      const observer = new window.IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            if (this.groupList.list.length === 0) {
              this.fetchGroup();
            }
          }
        },
        {
          root: null,
          threshold: 0.1, // set offset 0.1 means trigger if atleast 10% of element in viewport
        }
      );
      observer.observe(element);
    },
    checkReferralCode() {
      const { ref } = this.$router.history.current.query;
      const existingDataReferral = JSON.parse(
        localStorage.getItem('referral_code')
      );
      if (existingDataReferral) {
        const now = moment();
        const twentyFourHoursLimit = moment
          .unix(existingDataReferral.createdAt)
          .add(24, 'hours');
        const isWithin24Hours = twentyFourHoursLimit.isAfter(now);
        if (!isWithin24Hours) {
          localStorage.removeItem('referral_code');
        }
      }
      if (ref) {
        if (existingDataReferral) {
          localStorage.removeItem('referral_code');
        }
        const dataReferral = {
          referral: ref,
          createdAt: moment().unix(),
        };
        localStorage.setItem('referral_code', JSON.stringify(dataReferral));
      }
    },
    onCloseModalSeakunHelp() {
      this.isShowModalSeakunHelp = false;
    },
    onClickFloatingButton() {
      this.isShowModalSeakunHelp = true;
    },
    onCloseModalSefoursary() {
      this.isShowModalBase = false;
    },

    onClickSefoursary() {
      this.$router.push('/sefoursary');
    },
  },
};
</script>

<style scoped></style>