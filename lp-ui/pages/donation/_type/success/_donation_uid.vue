<template>
  <div class="bg-white">
    <NavbarBlank />
    <Success />
    <Footer classMain="!bg-white" classWrapper="!text-main" />
  </div>
</template>

<script>
import NavbarBlank from '~/components/mollecules/NavbarBlank.vue';
import Success from '~/components/donation/netflix/Success.vue';
import Footer from '~/components/mollecules/Footer.vue';
export default {
  components: {
    NavbarBlank,
    Success,
    Footer,
  },
  computed: {
    donationUid() {
      return this.$route.params.donation_uid;
    },
  },
  mounted() {
    console.log('Donation UID:', this.donationUid);
  },
};
</script>
