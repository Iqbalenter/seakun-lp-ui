<template>
  <div
    class="py-[10px] pl-[10px] pr-3 sm:py-3 sm:pl-3 sm:pr-7 lg:pr-9 bg-[#FFD1D5] rounded-lg flex gap-2 lg:gap-3 items-start"
  >
    <img
      src="/images/icon/warning-info.svg"
      alt="warning"
      class="mt-1 w-4 lg:w-5"
    />
    <div>
      <p
        v-if="isPO"
        class="font-medium text-[#333333] tracking-[-1.1%] leading-[18px] lg:leading-5"
        :class="textClass"
      >
        <span class="font-bold">Install Aplikasi Seakun. </span> Informasi
        berikutnya tentang
        {{ orderType == 'user-host' ? ' User Host' : 'Pre Order' }} akan kami
        kirimkan dari aplikasi. Pastikan kamu sudah menginstall Aplikasi Seakun.
        <span class="font-bold"
          >Untuk sementara kami TIDAK memfollow-up dari Whatsapp.</span
        >
      </p>
      <p
        v-else
        class="font-medium text-[#2d2d2d] tracking-[0%] leading-[18px] lg:leading-5"
        :class="textClass"
      >
        <span class="font-bold"> Install Aplikasi Seakun </span> agar dapat
        notifikasi saat pesanan kamu selesai diproses. Mohon menunggu 1 x 24
        jam. Jika melewati rentang waktu tersebut dan pesanan kamu belum
        diproses, harap hubungi admin via Aplikasi Seakun.
        <span class="font-bold">
          Untuk sementara kami TIDAK melayani dari Whatsapp.</span
        >
      </p>
      <div
        class="flex justify-center gap-2 sm:gap-3 mt-[10px] lg:mt-3 pr-[13px] sm:pr-0"
      >
        <a
          :href="mobileAppLink.appStore"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-black rounded-[6px] w-full flex justify-center items-center py-[6px] sm:py-2"
        >
          <img
            src="/images/icons/brand/app-store.svg"
            alt="app-store"
            class="h-5 lg:h-[22px]"
          />
        </a>
        <a
          :href="mobileAppLink.playStore"
          target="_blank"
          rel="noopener noreferrer"
          class="bg-black rounded-[6px] w-full flex justify-center items-center py-[6px] sm:py-2"
        >
          <img
            src="/images/icons/brand/play-store.svg"
            alt="play-store"
            class="h-5 lg:h-[22px]"
          />
        </a>
      </div>
    </div>
  </div>
</template>

<script>
import { mobileAppLink } from '~/constants/mobile-app-link';
export default {
  props: {
    orderType: {
      type: String,
      default: '',
    },
    textClass: {
      type: String,
      default: 'text-xs md:text-sm',
    },
    isPO: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      mobileAppLink,
    };
  },
};
</script>
