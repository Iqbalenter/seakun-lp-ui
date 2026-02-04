<template>
  <div
    class="mt-3 lg:mb-2 border border-[#DBF0F5] rounded-lg bg-[#E7F7FB] py-2 lg:py-[11px] px-3 flex items-start gap-3 font-config--rounded"
  >
    <img src="/images/icon/notif-charge.svg" alt="notif-charge" />
    <p class="text-sm lg:leading-[22px]">
      Nikmati pembayaran lebih hemat tanpa
      <span class="font-semibold">Biaya Notifikasi!</span> Lakukan pembayaran
      via Aplikasi Seakun, install sekarang di
      <a
        :href="mobileAppLink.playStore"
        target="_blank"
        rel="noopener noreferrer"
        class="underline underline-offset-[3px]"
        >Play Store</a
      >
      atau
      <a
        :href="mobileAppLink.appStore"
        target="_blank"
        rel="noopener noreferrer"
        class="underline underline-offset-[3px]"
        >App Store</a
      >
      .
    </p>
  </div>
</template>

<script>
import { mobileAppLink } from '../../../constants/mobile-app-link';
export default {
  data() {
    return {
      mobileAppLink,
    };
  },
};
</script>
<style scoped>
a {
  color: #00b2da;
  font-weight: 600;
}
</style>
