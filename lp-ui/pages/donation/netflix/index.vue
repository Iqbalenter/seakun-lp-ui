<template>
  <div class="bg-white min-h-screen">
    <NavbarBlank />
    <Hero />
    <SayGoodbye />
    <SupportForSeakun />
  </div>
</template>

<script>
import NavbarBlank from '~/components/mollecules/NavbarBlank.vue';
import Hero from '~/components/donation/netflix/Hero.vue';
import SayGoodbye from '~/components/donation/netflix/SayGoodbye.vue';
import SupportForSeakun from '~/components/donation/netflix/SupportForSeakun.vue';
export default {
  components: {
    NavbarBlank,
    Hero,
    SayGoodbye,
    SupportForSeakun,
  },
};
</script>
