<template>
  <div
    v-if="isShowCampaignPopup"
    class="fixed top-0 bottom-0 right-0 left-0 bg-black/40 z-[999] flex justify-center items-center"
  >
    <div class="relative">
      <img
        src="/images/campaign/icons/close-rounded.svg"
        alt="close"
        class="absolute top-0 -right-3 cursor-pointer w-7 h-7"
        @click="closePopup"
      />
      <img
        src="/images/campaign/landing-page/campaign-popup.webp"
        alt="Anniv5eakun"
        class="w-[328px] lg:w-[350px]"
      />
      <!-- Visible Button -->
      <div
        @click="onClickStart"
        class="h-10 lg:h-[44px] w-[260px] lg:w-[280px] absolute bottom-0 right-1/2 translate-x-1/2 rounded-lg cursor-pointer"
      />
    </div>
  </div>
</template>

<script>
import { mapMutations, mapGetters } from 'vuex';
export default {
  computed: {
    ...mapGetters({
      isShowCampaignPopup: 'campaign/getIsShowCampaignPopup',
    }),
  },
  methods: {
    ...mapMutations({
      setIsShowCampaignPopup: 'campaign/SET_IS_SHOW_CAMPAIGN_POPUP',
    }),
    onClickStart() {
      this.$router.push('/Anniv5eakun');
      this.closePopup();
    },
    closePopup() {
      this.setIsShowCampaignPopup(false);
    },
  },
};
</script>
