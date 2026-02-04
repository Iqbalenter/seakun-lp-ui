<template>
  <div class="bg-[#ECFFFB] md:h-[664px] font-proxima">
    <div
      class="container pt-[112px] pb-[70px] lg:pb-[90px] md:pt-[122px] lg:pt-[132px]"
    >
      <div
        class="flex flex-col lg:flex-row-reverse lg:items-center gap-7 lg:gap-8 lg:justify-between"
      >
        <img
          src="/images/rekafin/hero/hero-new.webp"
          alt="rekafin"
          class="w-full max-w-[320px] md:max-w-[375px] lg:max-w-[500px] xl:max-w-[580px] mx-auto lg:mx-0"
        />
        <div
          class="text-center lg:text-left max-w-[340px] sm:max-w-[450px] md:max-w-[500px] lg:max-[196px] w-full mx-auto lg:mx-0"
        >
          <section
            class="flex justify-center lg:justify-start gap-1 items-center font-semibold text-[#474747]"
          >
            <img
              src="/images/rekafin/icons/rekafin.png"
              alt="rekafin."
              class="h-3 md:h-[15px] lg:h-[18px] mb-[2px]"
            />
            <p class="text-xs md:text-sm lg:text-base xl:text-lg">
              powered by <span class="text-primary">Seakun</span>
            </p>
          </section>
          <p
            class="text-lg md:text-[20px] lg:text-[27px] xl:text-[30px] font-semibold mt-2 mb-1 sm:mb-2 tracking-normal leading-7 sm:leading-8 lg:leading-[42px]"
          >
            Catat Pengeluaran & Pemasukan, Cukup Lewat WhatsApp!
          </p>
          <p
            class="text-xs md:text-sm lg:text-base leading-[165%] tracking-[0%]"
          >
            <span class="font-bold text-[#3A519D]">Rekafin</span> — cara paling
            gampang untuk rekap keuangan harian tanpa ribet aplikasi tambahan.
            Cukup chat, langsung tercatat!
          </p>

          <Button
            variant="primary"
            add-class="mt-6  py-3 px-8 lg:px-[26px] text-sm font-bold  w-full lg:w-fit font-foxima !tracking-normal"
            @click="goToPDP"
          >
            Berlangganan Sekarang
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import BaseSection from './BaseSection.vue';
import Button from '~/components/atoms/Button';
export default {
  components: {
    BaseSection,
    Button,
  },
  methods: {
    goToPDP() {
      this.$router.push('/provider?name=rekafin');
    },
  },
};
</script>
