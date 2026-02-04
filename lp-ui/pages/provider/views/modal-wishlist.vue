<template>
  <ModalBase :is-show="isShow" @onClose="$emit('onClose')">
    <div class="bg-white rounded-[12px] p-[21px] md:p-[32px] max-w-[408px]">
      <img
        class="mx-auto w-[150px] md:w-[200px]"
        src="/images/illustration/wishlist.png"
        alt="pengingat aktif"
      />
      <div class="mt-6 text-center text-sm md:text-base text-[#2d2d2d]">
        <h3 class="font-bold">
          Kamu Akan Menerima <br />
          Notifikasi Saat Slot Tersedia!
        </h3>
        <p class="mt-2">
          Notifikasi akan dikirimkan melalui aplikasi. Pastikan kamu sudah
          menginstalnya.
        </p>
      </div>
      <div
        class="flex items-center justify-center gap-2 md:gap-3 mt-[20px] md:mt-6"
      >
        <a
          href="https://apps.apple.com/id/app/seakun/id6476961583?l=id"
          target="_blank"
        >
          <img
            class="w-[132px] md:w-[167px]"
            src="/images/download-app-store.svg"
            alt="app store"
          />
        </a>
        <a
          href="https://play.google.com/store/search?q=seakun&c=apps&hl=id"
          target="_blank"
        >
          <img
            class="w-[132px] md:w-[167px]"
            src="/images/download-play-store.svg"
            alt="play store"
          />
        </a>
      </div>
    </div>
  </ModalBase>
</template>

<script>
import ModalBase from '~/components/atoms/ModalBase.vue';

export default {
  components: {
    ModalBase,
  },
  props: {
    isShow: {
      type: Boolean,
      default: false,
    },
  },
};
</script>

<style></style>
