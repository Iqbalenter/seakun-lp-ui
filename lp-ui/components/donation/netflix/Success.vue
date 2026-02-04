<template>
  <div class="container pt-[60px] md:pt-[70px] lg:pt-[84px]">
    <div
      class="mt-0 md:mt-8 lg:mt-11 mb-8 md:mb-10 lg:mb-11 flex flex-col lg:flex-row md:items-start gap-10 lg:gap-6"
    >
      <div class="w-full max-w-[662px]">
        <div class="bg-[#E2FCF6] rounded-xl mx-auto px-[14px] py-9">
          <img
            src="/images/donation/netflix-success.webp"
            alt="illustration"
            class="w-[200px] mx-auto"
          />
          <div
            class="text-center text-sm font-medium leading-5 md:max-w-[540px] lg:max-w-[450px] xl:md:max-w-[540px] mx-auto"
          >
            <p
              class="mt-8 text-primary font-bold text-[20px] lg:text-2xl tracking-[1%]"
            >
              Terima kasih banyak, Kak!
            </p>
            <p class="mt-2">
              Donasi dari Kakak sangat berarti bagi kami.
              <br class="md:hidden" />
              Semoga kami bisa segera bangkit, menata kembali keuangan,
              mengoptimalkan operasional, melakukan riset dan pengembangan untuk
              produk dan platform Seakun.
            </p>
            <p class="mt-5">
              Semoga kebaikan ini membawa manfaat buat kakak, kami dan sekawan
              lainnya! 🌟
            </p>
          </div>
        </div>
        <div
          class="w-full max-w-[728px] mx-auto py-[14px] text-white bg-primary rounded-lg text-base font-semibold text-center cursor-pointer mt-4"
          @click="$router.push('/')"
        >
          Kembali ke Beranda
        </div>
      </div>
      <div class="lg:max-w-[434px]">
        <FAQ />
      </div>
    </div>
  </div>
</template>

<script>
import FAQ from './FAQ.vue';
export default {
  components: {
    FAQ,
  },
};
</script>