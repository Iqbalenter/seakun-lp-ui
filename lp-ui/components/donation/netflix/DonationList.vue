<template>
  <div class="">
    <div>
      <div
        v-if="isFetchingDonations"
        class="overflow-x-scroll max-w-full hide-scrollbar"
      >
        <div class="flex gap-3 lg:gap-4">
          <DonationCard v-for="item in 10" :key="item" />
        </div>
      </div>
      <div v-else class="overflow-x-auto max-w-full hide-scrollbar">
        <div class="flex gap-3 lg:gap-4 bg-transparent">
          <DonationCard v-for="(donation, idx) in donationsList" :key="idx" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import DonationCard from './DonationCard';
import MasterService from '~/services/MasterServices';

export default {
  components: {
    DonationCard,
  },
  data() {
    return {
      MasterService,
      donationsList: [],
      isFetchingDonations: false,
    };
  },
  mounted() {
    this.MasterService = new MasterService(this);
    this.getDonations();
  },
  methods: {
    async getDonations() {
      try {
        this.isFetchingDonations = true;
        const donationsRes = await this.MasterService.getDonations();
        const { data } = donationsRes.data;
        if (data) {
          this.donationsList = data.slice(0, 10);
        }
      } catch (error) {
        console.log('error', error);
      } finally {
        this.isFetchingDonations = false;
      }
    },
  },
};
</script>

<style scoped>
/* Hide scrollbar for Chrome, Safari and Opera */
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}

/* Hide scrollbar for IE, Edge and Firefox */
.hide-scrollbar {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}
</style>
