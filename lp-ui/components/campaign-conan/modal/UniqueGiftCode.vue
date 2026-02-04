<template>
  <BaseModal :is-show="isShow" title="Selamat!" @onClose="$emit('onClose')">
    <div>
      <template>
        <p v-if="isGrandPrizeModal">
          Kamu berkesempatan untuk memenangkan
          <span class="font-bold italic">Grand Prize</span> di
          <span class="font-bold italic">Konferensi Detektif Nasional</span>
          dengan nomor undian berikut.
        </p>
        <p v-else>
          Kamu mendapatkan e-wallet sebesar
          <span class="font-bold italic">{{ eWalletAmount }}</span>
        </p>
      </template>
      <div
        class="bg-white rounded-xl py-[20px] px-[25px] md:px-7 lg:px-8 my-5 w-fit mx-auto"
      >
        <p
          class="text-[28px] md:text-[30px] lg:text-[32px] font-bold leading-[100%]"
        >
          {{ uniqueCode }}
        </p>
      </div>
      <template>
        <p v-if="isGrandPrizeModal">
          Screenshot bukti undian dan ikuti pengundian di Live Tiktok
          <br class="hidden md:block" />
          <a
            class="font-bold"
            href="https://www.tiktok.com/@seakun.id"
            target="_blank"
          >
            @seakun.id</a
          >
          pada tanggal
          <span class="font-bold">25 Agustus 2025</span>
        </p>

        <p v-else>
          Silakan klaim hadiah ke Whatsapp Admin
          <a
            href="https://wa.me/6285774642738"
            target="_blank"
            rel="noopener noreferrer"
            class="underline font-bold text-[#00896D]"
            >085774642738</a
          >
          <br class="hidden md:block" />
          dengan mengirimkan screenshot kode hadiah, dan nomor e-wallet.
        </p>
      </template>
    </div>
  </BaseModal>
</template>

<script>
import BaseModal from './BaseModal.vue';
export default {
  components: {
    BaseModal,
  },
  props: {
    isShow: {
      type: Boolean,
      default: false,
    },
    variant: {
      type: String,
      default: 'grand-prize',
    },
    uniqueCode: {
      type: String,
      default: '',
    },
  },
  computed: {
    isGrandPrizeModal() {
      return this.variant === 'grand-prize';
    },
    eWalletAmount() {
      if (this.uniqueCode.includes('E50')) {
        return 'Rp50.000';
      }
      return 'Rp20.000';
    },
  },
};
</script>
