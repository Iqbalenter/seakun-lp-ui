<template>
  <no-ssr>
    <teleport to="body">
      <div
        class="font-config--rounded fixed top-0 left-0 right-0 bottom-0 bg-black/50 z-50"
        v-if="isShow"
      >
        <div
          v-click-outside="onClose"
          class="w-full max-w-[332px] md:max-w-[450px] lg:max-w-[612px] mx-auto bg-white rounded-[10px] mt-[100px] relative max-h-[80vh] overflow-scroll hide-scrollbar"
        >
          <IconClose
            class="w-6 absolute top-3 right-[10px] cursor-pointer"
            @click="onClose"
          />
          <img
            src="/images/payment/illustration/tip-info.webp"
            alt="thr-info"
            class="w-[420px] md:w-[800px] mx-auto"
          />
          <div
            class="text-sm lg:text-base leading-6 tracking-normal mt-4 md:mt-5 lg:mt-6 pb-6 px-4 md:px-5"
          >
            <p class="text-justify lg:text-left">
              <span class="font-bold">Kirim Tip untuk Seakun </span> merupakan
              sebuah program yang dibuat untuk mewadahi pengguna Seakun yang
              ingin memberikan dukungan dan apresiasi lebih ke tim Seakun, tanpa
              ada paksaan dari pihak manapun. Ini diinisiasi oleh beberapa
              pengguna Seakun yang peduli terhadap keberlanjutan platform Seakun
              yang sempat mengalami problem di akhir tahun 2024. Dukungan ini
              bertujuan untuk membuat Seakun dapat terus tumbuh dan sustain
              dalam memberikan layanan terbaik untuk seluruh pengguna.
            </p>
            <div
              class="bg-[#FFDAE3] px-3 py-2 lg:py-3 rounded-[6px] mt-5 md:mt-6"
            >
              <p class="italic !font-semibold">Disclaimer:</p>
              <p class="!font-medium">
                Seluruh hak karyawan sudah ditunaikan oleh manajemen Seakun
                dengan baik.
              </p>
            </div>
          </div>
        </div>
      </div>
    </teleport>
  </no-ssr>
</template>

<script>
import Teleport from 'vue2-teleport';
import IconClose from '~/assets/images/icon/close-bold.svg?inline';
export default {
  props: {
    isShow: {
      type: Boolean,
      default: false,
    },
  },
  components: {
    Teleport,
    IconClose,
  },
  methods: {
    onClose() {
      if (this.isShow) {
        this.$emit('onClose');
      }
    },
  },
};
</script>

<style scoped></style>
