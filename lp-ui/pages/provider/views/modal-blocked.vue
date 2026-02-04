<template>
  <ModalBase :is-show="isShow" @onClose="$emit('onClose')" :share="true">
    <div
      class="bg-white rounded-[12px] px-[16px] md:px-[20px] py-[28px] md:py-[30px] max-w-[326px] max-h -[354px] md:max-w-[394px]"
    >
      <img
        class="w-[225px] md:w-[240px] mx-auto"
        src="/images/illustration/blocked.webp"
        alt="loading"
      />
      <div class="text-center text-sm md:text-base mt-5">
        <h3 class="font-bold text-black text-base md:text-lg">
          Pemblokiran Akun Sementara
        </h3>
        <div class="text-black text-sm md:text-base font-normal mt-2">
          Akun Kamu diblokir sementara karena adanya pelanggaran kebijakan
          penggunaan di Seakun.
        </div>
        <div class="text-black text-sm md:text-base font-normal mt-4 px-[10px]">
          Untuk informasi dan bantuan lebih lanjut, silakan hubungi
          <a
            href="https://api.whatsapp.com/send?phone=6282124852235"
            class="font-semibold text-[#08A081]"
            target="_blank"
          >
            tim support Seakun</a
          >
        </div>
      </div>
    </div>
  </ModalBase>
</template>

<script>
import ModalBase from '~/components/atoms/ModalBase.vue';
import { currencyFormat } from '~/helpers/word-transformation';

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
