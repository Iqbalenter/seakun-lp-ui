<template>
  <div class="mb-4 lg:mb-6">
    <div class="w-full mx-auto px-[52px] lg:max-w-[300px] lg:px-0">
      <div class="flex justify-between relative">
        <hr
          class="border-[#08A08133] absolute left-0 right-9 lg:right-12 bottom-1/2 translate-y-1/2 z-10"
        />
        <hr
          class="border-2 border-primary absolute left-0 bottom-1/2 translate-y-1/2 z-10 rounded-[30px] transition-all ease-in-out duration-300"
          :class="[currentStep == 1 ? 'right-1/2' : 'right-9 lg:right-12']"
        />
        <img
          src="/images/payment/rekafin-overview/stepper-1.svg"
          alt="detail-pesanan"
          class="h-9 lg:h-12 relative z-20 bg-[#F0FAFC]"
        />
        <img
          src="/images/payment/rekafin-overview/stepper-2.svg"
          alt="konfirmasi-pesanan"
          class="h-9 lg:h-12 relative z-20 transition-all ease-in-out duration-300"
          :class="[
            currentStep == 1 ? 'opacity-50 rounded-full' : 'bg-[#F0FAFC]',
          ]"
        />
      </div>
    </div>
    <div
      class="w-full mx-auto lg:max-w-[350px] lg:pl-2 lg:pr-0 pl-[28px] pr-[20px] mt-3"
    >
      <div
        class="flex justify-between whitespace-nowrap text-xs lg:text-sm tracking-normal"
      >
        <p>Detail Pesanan</p>
        <p>Konfirmasi Pesanan</p>
      </div>
    </div>
    <hr class="border-[#08A08126] mt-4 lg:mt-6" />
  </div>
</template>

<script>
export default {
  props: {
    currentStep: { type: Number, default: 1 },
  },
};
</script>
