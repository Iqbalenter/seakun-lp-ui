<template>
  <main>
    <Navbar />
    <Hero />
    <Narrative />
    <TotalPrize />
    <MissionFile />
    <MissionBanner />
    <LotteryCode />
    <LiveBroadcastConference />
    <HowToPlay />
    <TermAndContiditions />
    <Footer class-main="!bg-[#242828]" class-text="!text-white" />
  </main>
</template>

<script>
import Hero from '../../components/campaign-conan/Hero.vue';
import Navbar from '../../components/campaign-conan/Navbar.vue';
import Narrative from '../../components/campaign-conan/Narrative.vue';
import TotalPrize from '../../components/campaign-conan/TotalPrize.vue';
import MissionFile from '../../components/campaign-conan/MissionFile.vue';
import LotteryCode from '../../components/campaign-conan/LotteryCode.vue';
import LiveBroadcastConference from '../../components/campaign-conan/LiveBroadcastConference.vue';
import HowToPlay from '../../components/campaign-conan/HowToPlay.vue';
import TermAndContiditions from '../../components/campaign-conan/TermAndContiditions.vue';
import Footer from '../../components/mollecules/Footer.vue';
import { mapActions } from 'vuex';
import MissionBanner from '../../components/campaign-conan/MissionBanner.vue';

export default {
  components: {
    Navbar,
    Hero,
    Narrative,
    TotalPrize,
    MissionFile,
    LotteryCode,
    LiveBroadcastConference,
    HowToPlay,
    TermAndContiditions,
    Footer,
    MissionBanner,
  },
  mounted() {
    this.getLog();
  },
  methods: {
    ...mapActions({
      getLog: 'campaign/getLog',
    }),
  },
};
</script>
