<template>
  <div class="bg-white">
    <NavbarBlank />
    <Failed />
    <Footer classMain="!bg-white" classWrapper="!text-main" />
  </div>
</template>

<script>
import NavbarBlank from '~/components/mollecules/NavbarBlank.vue';
import Failed from '~/components/donation/netflix/Failed.vue';
import Footer from '~/components/mollecules/Footer.vue';
export default {
  components: {
    NavbarBlank,
    Failed,
    Footer,
  },
};
</script>
