<template>
  <div class="bg__hero pt-[90px] md:pt-[100px] xl:tp-[90px]">
    <div :class="containerStyle">
      <div class="flex flex-col md:flex-row md:justify-between md:items-start">
        <section class="md:mt-[20px] lg:mt-[40px] xl:mt-[64px]">
          <Breadcrumb text="Info Penting" />
          <div
            class="mt-[46px] md:mt-[50px] xl:mt-[62px] text-center md:text-left font-semibold"
          >
            <p
              class="text-2xl md:text-[27px] xl:text-[32px] leading-7 lg:leading-8 xl:leading-[38px]"
            >
              Seakun Sedang Dalam
            </p>
            <p
              class="mt-1 md:mt-2 text-primary text-[28px] md:text-[38px] lg:text-[45px] xl:text-[52px] leading-[33px] md:leading-[44px] lg:-[58px] xl:leading-[62px]"
            >
              Keadaan Sulit.
            </p>
          </div>
        </section>
        <img
          src="/images/merchandise/support/hero.webp"
          alt="illustratiion"
          class="hidden md:block w-full max-w-[425px] lg:max-w-[500px] xl:max-w-[621px]"
        />
      </div>
    </div>
    <section>
      <img
        src="/images/merchandise/support/hero-mobile.webp"
        alt="illustratiion"
        class="w-full max-w-[425px] mx-auto -mt-5 md:hidden"
      />
    </section>
  </div>
</template>

<script>
import Breadcrumb from '~/components/atoms/Breadcrumb.vue';
export default {
  components: {
    Breadcrumb,
  },
  data() {
    return {
      containerStyle:
        'px-[1.5rem] md:px-[2rem] xl:pl-[10rem] xl:pr-10 2xl:pl-[208px] 2xl:pr-[100px] mx-auto max-w-[400px] sm:max-w-[640px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1440px] 2xl:max-w-[1536px]',
    };
  },
};
</script>
<style scoped>
.bg__hero {
  background-image: linear-gradient(to bottom, #dbfff8, #f3ffe2, #feffc4);
}
</style>
