<template>
  <div class="relative w-full h-screen md:h-[500px] lg:h-[800px]">
    <div
      class="block md:hidden absolute inset-0 bg-cover bg-center"
      style="background-image: url('/images/sekurban-new/mobile-sekurban.webp')"
    ></div>

    <div
      class="hidden md:block absolute inset-0 bg-cover bg-center"
      style="
        background-image: url('/images/sekurban-new/desktop-sekurban.webp');
      "
    ></div>

    <div class="relative z-10 flex items-center justify-center h-full container-sekurban-new">
      <div
        class="w-full h-screen md:h-[500px] relative flex items-center text-white"
      >
        <div
          class="w-full flex flex-col items-center md:items-start justify-center text-center md:text-left "
        >
          <div>
            <h1
              class="text-3xl md:text-4xl lg:text-5xl font-semibold leading-10"
            >
              Patungan Kurban Sapi Bersama
            </h1>

            <div
              class="flex justify-center md:justify-start items-center my-3 gap-4"
            >
              <img
                src="/images/sekurban-new/brand-seakun.png"
                class="h-[30px] md:h-8 lg:h-12"
              />
              <span class="text-xl md:text-3xl lg:text-[40px] font-extrabold"
                >X</span
              >
              <img
                src="/images/sekurban-new/brand-kita-bisa.png"
                class="h-[30px] md:h-8 lg:h-12"
              />
            </div>

            <p
              class="text-sm md:text-base lg:text-[18px] font-normal leading-5 md:leading-7 md:max-w-[600px]"
            >
              Kini <span class="font-bold">Seakun</span> berkolaborasi dengan
              <span class="font-bold">Kitabisa</span> dalam rangka membantu
              sesama untuk menunaikan ibadah kurban.
            </p>

            <div class="flex justify-center md:justify-start">
              <button
                class="bg-primary text-base w-[284px] md:w-[276px] md:text-lg lg:text-[22px] font-bold text-white py-3 mt-8"
                @click="scrollToSection"
              >
                Lihat Layanan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import Button from '~/components/atoms/Button.vue';

export default {
  components: {
    Button,
  },
  methods: {
    scrollToSection() {
      this.scrollToElementWithOffset('product-detail-sekurban', 25);
      this.open = false;
    },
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

<style>
.bg-gradient-sekurban {
  background: linear-gradient(96.79deg, #a6eadc 1.13%, #98daf2 103.41%);
}
</style>
