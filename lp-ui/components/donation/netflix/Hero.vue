<template>
  <div class="bg-[#EBFCFF]">
    <div class="pt-[60px] md:pt-[70px] lg:pt-[84px]">
      <div class="container relative">
        <Breadcrumb
          text="Info Penting"
          theme="gray"
          class="pt-4 lg:pt-[50px] xl:pt-[74px]"
        />
        <div
          class="flex flex-col md:flex-row items-center justify-between mt-10 md:-mt-10 xl:-mt-[60px]"
        >
          <div
            class="text-center md:text-left font-semibold text-2xl md:text-[28px] lg:text-[30px] xl:text-[36px] leading-[28px] md:leading-[30px] xl:leading-[43px]"
          >
            <p
              class="font-semibold text-2xl md:text-[28px] lg:text-[30px] xl:text-[36px] leading-[28px] md:leading-[35px] lg:leading-[43px]"
            >
              Kami Izin Pamit,
            </p>
            <p class="mt-2">
              Terima Kasih <span class="text-primary">Sekawan.</span>
            </p>
          </div>
          <div
            class="xl:-mr-[30px] hidden md:flex md:min-h-[267px] lg:min-h-[380px] xl:min-h-[426px] items-end"
          >
            <img
              src="/images/donation/netflix-hero.webp"
              alt="illustration"
              class="w-full md:max-w-[380px] lg:max-w-[420px] xl:max-w-[579px] mx-auto"
            />
          </div>
        </div>
      </div>
      <img
        src="/images/donation/netflix-hero-mobile.webp"
        alt="illustration"
        class="w-full md:hidden max-w-[500px] mx-auto object-cover"
      />
    </div>
  </div>
</template>
<script>
import Breadcrumb from '~/components/atoms/Breadcrumb.vue';

export default {
  components: {
    Breadcrumb,
  },
};
</script>