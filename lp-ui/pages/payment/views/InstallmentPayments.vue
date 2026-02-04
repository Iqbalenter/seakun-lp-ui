<template>
  <div>
    <div class="flex items-center gap-2">
      <CheckboxVue @getval="onCheckInstallment" />
      <p class="font-medium text-sm">Saya ingin melakukan cicilan</p>
    </div>
    <div
      class="mt-4 bg-[#E9FCF8] px-3 md:px-4 py-3 md:py-[11px] flex items-start gap-2 md:gap-3 rounded-lg border border-[#D6F5EF]"
    >
      <img
        src="/images/illustration/installment-payment.webp"
        alt="intallment"
        class="w-[50px] h-[37px] hidden md:block"
      />
      <img
        src="/images/icons/atoms/exclamation-mark-symbol.svg"
        alt="warning"
        class="w-4 h-4 md:hidden"
      />
      <p class="text-xs text-[#417465]">
        Kamu akan melakukan dua kali cicilan qurban. Berikut ini adalah
        pembayaran pertama, sedangkan pembayaran kedua harus dibayarkan paling
        lambat tanggal 2 Juni 2025.
      </p>
    </div>
    <hr class="my-7 border-[#E5E5E5]" />
  </div>
</template>

<script>
import Checkbox from '../../../components/atoms/Checkbox.vue';
export default {
  components: {
    Checkbox,
  },
  methods: {
    onCheckInstallment(val) {
      this.$emit('onCheckInstallment', val);
    },
  },
};
</script>
