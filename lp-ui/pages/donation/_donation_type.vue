<template>
  <div>
    <NetflixDonations v-if="donationType == 'nov2024'" />
  </div>
</template>

<script>
import NetflixDonations from '~/components/donation/netflix/NetflixDonations.vue';
export default {
  components: {
    NetflixDonations,
  },
  computed: {
    donationType() {
      const type = this.$route.params.donation_type;
      return type;
    },
  },
};
</script>
