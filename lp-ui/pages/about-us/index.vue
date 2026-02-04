<template>
  <div>
    <Navbar />
    <Intro />
    <SeakunJourney />
    <SeakunTeams />
    <SeakunCostumers />
    <ServiceComingSoon />
    <SupportSeakun />
    <FooterLight classContainer="!container-about-us" />
  </div>
</template>

<script>
import Navbar from '~/components/about-us/Navbar.vue';
import Intro from '~/components/about-us/section/Intro.vue';
import SeakunJourney from '~/components/about-us/section/SeakunJourney.vue';
import SeakunTeams from '~/components/about-us/section/SeakunTeams.vue';
import SeakunCostumers from '~/components/about-us/section/SeakunCostumers.vue';
import ServiceComingSoon from '~/components/about-us/section/ServiceComingSoon.vue';
import SupportSeakun from '~/components/about-us/section/SupportSeakun.vue';
import FooterLight from '~/components/mollecules/FooterLight.vue';

export default {
  components: {
    Navbar,
    Intro,
    SeakunJourney,
    SeakunTeams,
    SeakunCostumers,
    ServiceComingSoon,
    SupportSeakun,
    FooterLight,
  },
  layout: 'light',
};
</script>

<style scoped></style>
