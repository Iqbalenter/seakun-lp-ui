<template>
  <div
    class="pt-[29px] pb-[29px] sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-[52px] relative bg-[#ffff]"
  >
    <div
      class="w-[313px] xl:w-[396px] 2xl:w-[500px] absolute right-0 bottom-0 z-10"
    >
      <img
        src="/images/background/partnership/air-ballon.webp"
        alt="background"
      />
    </div>

    <div class="container sm:flex sm:justify-between sm:items-center">
      <p
        class="text-[20px] sm:text-[25px] lg:text-[28px] font-semibold tn:text-center sm:text-left text-[#474747] relative z-20"
      >
        Ingin Usaha Kamu <br />
        Ada di Seakun?
      </p>
      <div class="relative">
        <nuxt-link to="/vote" class="relative z-20">
          <Button
            variant="primary"
            label="Ajukan Kerjasama"
            class="text-base font-semibold w-full h-[48px] mt-6 sm:mt-0 sm:h-[56px] sm:w-[182px]"
          />
        </nuxt-link>
      </div>
    </div>
    <div class="absolute md:top-16 lg:top-12 hidden md:block">
      <img src="/images/background/partnership/shape.webp" alt="shape" />
    </div>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';

export default {
  components: {
    Button,
  },
};
</script>

<style></style>
