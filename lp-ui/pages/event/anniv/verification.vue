<template>
  <div></div>
</template>

<script>
import CampaignService from '../../../services/CampaignService';
export default {
  data() {
    return {
      CampaignService,
      isLoading: false,
    };
  },
  mounted() {
    this.CampaignService = new CampaignService(this);
    this.reviewMission();
  },
  methods: {
    async reviewMission() {
      try {
        this.isLoading = true;
        const { status, customer, day, mission } = this.$route.query;
        const formData = new FormData();
        formData.append('customerUid', customer);
        formData.append('day', day);
        formData.append('missionId', mission);
        const reviewRes = await this.CampaignService.reviewMission(
          status,
          formData
        );
        if (reviewRes.status === 200) {
          const message = reviewRes?.data?.data?.message;
          this.$alert.show({
            status: 'success',
            message: message,
          });
        }
        console.log('reviewRes', reviewRes);
      } catch (error) {
        this.$alert.show({
          status: 'error',
          title: 'Terjadi Kesalahan',
          message: 'Silahkan coba beberapa saat lagi.',
        });
        console.log(error);
      } finally {
        this.isLoading = false;
      }
    },
  },
};
</script>
