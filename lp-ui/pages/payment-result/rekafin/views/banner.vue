<template>
  <div
    class="relative md:static bg-[#E2FCF6] rounded-t-xl mt-[68px] md:mt-0 py-2 lg:py-3 px-3 md:px-4 lg:px-5 md:flex md:flex-row-reverse justify-between md:gap-1"
  >
    <img
      src="/images/payment-result/thankyou-rekafin.webp"
      alt="thankyou"
      class="w-[110px] lg:w-[136px] absolute md:static right-1/2 md:right-auto translate-x-1/2 md:translate-x-0 -top-[72px] md:top-auto"
    />

    <div class="pt-[32px] md:pt-2 text-center md:text-left">
      <p class="text-primary font-bold text-base lg:text-[24px] leading-[100%]">
        Terima Kasih!
      </p>
      <p
        class="mt-1 md:mt-2 text-xs lg:text-sm tracking-[1%] leading-[18px] md:max-w-[450px] md:font-medium"
      >
        Konfirmasi pembayaranmu telah berhasil. Layanan Rekafin kamu sudah
        aktif. Kamu bisa menggunakan Rekafin dengan mengikuti
        <span class="hidden lg:inline-block"
          >panduan penggunaan Rekafin berikut ini.</span
        >
        <span
          class="lg:hidden text-[#00B2DA] underline font-semibold"
          @click="scrollToElementWithOffset"
          >panduan penggunaan Rekafin berikut ini.</span
        >
      </p>
    </div>
  </div>
</template>

<script>
export default {
  methods: {
    scrollToElementWithOffset() {
      const element = document.getElementById('rekafin-guide');
      if (element) {
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - 35;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    },
  },
};
</script>
