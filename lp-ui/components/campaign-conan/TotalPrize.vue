<template>
  <div class="bg__image pt-[76px] lg:pt-[60px] text-white" id="special-prize">
    <div class="container-sekurban-new text-center">
      <p
        class="font-semibold text-[20px] md:text-[22px] lg:text-[24px] xl:text-[28px] leading-7 lg:leading-9 xl:leading-[44px]"
      >
        Dapatkan hadiah di setiap misinya, dan menangkan Grand Prize
      </p>
      <section class="lg:hidden">
        <img
          src="/images/campaign/total-prize/total-prize-label-mobile.webp"
          alt="title"
          class="w-[150px] md:w-[155px] mx-auto mt-1 md:mt-2"
        />
        <img
          src="/images/campaign/total-prize/nominal-mobile.webp"
          alt="title"
          class="w-[200px] md:w-[205px] mx-auto mt-1 md:mt-2"
        />
      </section>
      <section class="hidden lg:block">
        <img
          src="/images/campaign/total-prize/total-prize.webp"
          alt="total-prize"
          class="w-[450px] xl:max-w-[600px] mx-auto mt-2 lg:mt-[10px]"
        />
      </section>
      <div
        class="grid grid-cols-2 gap-3 md:gap-8 lg:gap-y-11 mt-7 md:flex md:flex-wrap md:justify-center"
      >
        <section v-for="(item, index) in prize" :key="index" class="text-left">
          <div
            class="bg-[#003939] rounded md:rounded-lg p-1 flex items-center justify-center w-full md:w-[250px] xl:w-[262px] h-[108px] md:h-[140px] xl:h-[150px]"
          >
            <img
              :src="imgSrc(item.slug)"
              :alt="item.name"
              :class="item.class"
              class="object-contain object-top"
            />
          </div>
          <section class="mt-2 md:mt-4 md:flex md:justify-between">
            <p class="text-sm md:text-base font-semibold">{{ item.name }}</p>
            <p class="text-xs md:text-sm mt-1 md:mt-0">{{ item.desc }}</p>
          </section>
        </section>
      </div>
    </div>
    <img
      src="/images/campaign/total-prize/background-mobile.webp"
      alt="background"
      class="w-full mt-[89px] md:hidden"
    />
    <img
      src="/images/campaign/total-prize/background.webp"
      alt="background"
      class="w-full mt-[89px] hidden md:block"
    />
  </div>
</template>

<script>
export default {
  data() {
    return {
      prize: [
        {
          name: 'TWS',
          desc: '5 Pemenang',
          slug: 'tws',
          class: 'h-[100px] md:h-[120px] lg:h-[140px]',
        },
        {
          name: 'Smartband',
          desc: '5 Pemenang',
          slug: 'smartband',
          class: 'h-[100px] md:h-[120px] lg:h-[174px]',
        },
        {
          name: 'E-wallet Rp1.000.000',
          desc: '1 Pemenang',
          slug: 'e-wallet-1',
          class: 'h-[100px] md:h-[110px]  lg:h-[128px]',
        },
        {
          name: 'Uang Tunai Rp1.500.000',
          desc: '1 Pemenang',
          slug: 'e-wallet',
          class: 'h-[80px] md:h-[90px]  lg:h-[128px]',
        },

        {
          name: 'Tablet',
          desc: '3 pemenang',
          slug: 'tab',
          class: 'h-[100px] md:h-[120px] lg:h-[140px]',
        },
      ],
    };
  },
  methods: {
    imgSrc(name) {
      return `/images/campaign/total-prize/${name}.webp`;
    },
  },
};
</script>
<style scoped>
@media (max-width: 767px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #012c2c, #060707);
  }
}
@media (min-width: 768px) {
  .bg__image {
    background-image: linear-gradient(to bottom, #012c2c 0%, #060707 100%);
  }
}
</style>
