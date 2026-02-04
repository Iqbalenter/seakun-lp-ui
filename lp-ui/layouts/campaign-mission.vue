<template>
  <div class="bg__image min-h-[100vh]">
    <Navbar />
    <div class="pt-14 lg:pt-20 relative z-20 pb-[100px]">
      <nuxt />
    </div>
  </div>
</template>

<script>
import Navbar from '../components/campaign-conan/Navbar.vue';
export default {
  middleware: 'authorize',
  components: {
    Navbar,
  },
  mounted() {
    this.$router.push('/Anniv5eakun');
  },
};
</script>

<style scoped>
.bg__image {
  background-image: linear-gradient(to bottom, #042d2d, #0a5656);
}
</style>
