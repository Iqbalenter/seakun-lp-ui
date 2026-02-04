<template>
  <div
    class="hero__bg h-[100vh] md:h-[70vh] lg:h-[85vh] xl:h-[100vh] bg-cover bg-center relative"
  >
    <div
      class="text-white text-center md:text-left container-sekurban-new relative z-10 pt-[130px] md:pt-[150px] lg:pt-[200px] xl:pt-[236px]"
    >
      <div
        class="border border-[#EAFF30] bg-[#006565] rounded-xl py-1 pl-[15px] pr-3 md:pl-4 md:pr-4 flex items-center gap-2 text-left max-w-[258px] md:max-w-none md:w-fit mx-auto md:mx-0"
      >
        <img
          src="/images/campaign/icons/exclamation-mark.svg"
          alt="exclamation-mark"
          class="w-5 h-5 md:w-[22px] md:h-[23px]"
        />

        <p class="text-xs md:text-sm lg:text-base font-semibold italic">
          Diperpanjang! Hadiah LEBIH BANYAK dan misi LEBIH GAMPANG!
        </p>
      </div>
      <p
        class="font-semibold text-[28px] sm:text-[30px] lg:text-[34px] leading-9 lg:leading-10 xl:leading-[48px] mt-2 md:mt-3 lg:mt-4"
      >
        5 Misi, 1 Operasi, <br class="md:hidden" />
        Grand Prize Menanti!
      </p>
      <p
        class="text-base sm:text-[20px] lg:text-[24px] xl:text-[28px] text-[#EAFF30] font-semibold mt-1"
      >
        FILE #005: KASUS PENCULIKAN MINSEA
      </p>
      <p
        class="text-base md:text-lg lg:text-[20px] font-bold italic leading-6 mt-4"
      >
        Periode 26 Agustus - 10 September 2025
      </p>

      <Button
        label="Mulai Investigasi"
        variant="primary"
        addClass="!w-full mt-6 lg:mt-8 text-base font-bold h-11 rounded-lg sm:!max-w-[180px]"
        @click="scrollToElementWithOffset('narative-section', 10)"
      />
    </div>
    <img
      src="/images/campaign/hero/house-mobile.webp"
      alt="penculikan-minsea"
      class="w-full object-contain md:hidden absolute bottom-0"
    />
    <img
      src="/images/campaign/hero/house.webp"
      alt="penculikan-minsea"
      class="w-full object-contain hidden md:block absolute bottom-0"
    />
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';
export default {
  components: {
    Button,
  },
  methods: {
    scrollToElementWithOffset(elementId, offset) {
      var element = document.getElementById(elementId);
      var elementPosition = element.getBoundingClientRect().top;
      var offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    },
  },
};
</script>
<style scoped>
@media (max-width: 767px) {
  .hero__bg {
    background-image: url('/images/campaign/hero/hero-mobile.webp');
  }
}
@media (min-width: 768px) {
  .hero__bg {
    background-image: url('/images/campaign/hero/hero.webp');
  }
}
</style>
