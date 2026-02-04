<template>
  <div
    v-if="showBanner"
    class="bg__banner flex items-center gap-2 h-11 border border-[#BAEAD5] rounded-[6px] px-4"
  >
    <img src="/images/rekafin/icons/gift.svg" alt="gift" class="w-7 h-7" />
    <p class="text-sm font-bold">{{ bonusDescription }}</p>
  </div>
</template>

<script>
export default {
  props: {
    selectedVariant: {
      type: Object,
      default: () => {},
    },
  },
  computed: {
    duration() {
      return this.selectedVariant?.duration || 0;
    },
    showBanner() {
      return this.duration == 6 || this.duration === 12;
    },
    bonusDescription() {
      if (this.duration === 6) {
        return 'Gratis +1 Bulan Berlangganan';
      }
      return 'Gratis +2 Bulan Berlangganan';
    },
  },
};
</script>
<style scoped>
.bg__banner {
  background-image: url('/images/rekafin/banner/bg-gift-banner.webp');
  background-position: center;
  background-size: cover;
}
</style>
