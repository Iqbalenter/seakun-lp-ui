<template>
  <div
    :class="{ 'card-shadow': shadow }"
    class="bg-[#FFFFFF] rounded-[5px] lg:rounded-lg px-2 pt-[17px] pb-[8px] relative md:px-[12px] md:pt-[24px] md:pb-[16px] cursor-pointer"
    @click="$emit('click-card', data)"
  >
    <div
      class="bg-[#F3463D29] rounded-tr-[5px] lg:rounded-tr-lg absolute top-0 right-0 pr-[5px] h-[12px] lg:h-[18px] flex items-center justify-end w-[33px] lg:w-[53px]"
    >
      <img
        src="/images/icons/atoms/lightning.svg"
        class="h-[13px] lg:h-[19.5px] absolute left-[-2px] lg:left-[-4px] top-0"
      />
      <p
        class="text-[7px] lg:text-xs text-[#F3463D] font-bold font-dmsans tracking-[0%]"
      >
        {{ `-%` }}
      </p>
    </div>
    <div class="data flex items-center gap-1 md:gap-2 lg:gap-3">
      <img
        :src="`/images/icons/rekafin.svg`"
        class="w-auto h-5 md:h-6 lg:h-8"
      />
      <p class="font-semibold text-xs md:text-sm lg:textbase">Rekafin</p>
    </div>
    <div class="mt-2 lg:mt-3">
      <p
        class="text-[10px] md:text-xs lg:text-sm leading-3 md:leading-4 lg:leading-5 font-light"
      >
        {{ data.name }}
      </p>
      <div
        class="flex justify-between lg:justify-start lg:gap-1 xl:gap-2 items-center"
      >
        <p
          class="font-bold text-primary text-xs md:text-sm lg:text-base leading-3 md:leading-4 lg:leading-5"
        >
          {{ toRupiah(50000)
          }}<span
            class="text-[#66738F] text-[10px] md:text-xs lg:text-sm font-light"
            >{{ data.duration }}/bulan</span
          >
        </p>
        <div class="relative">
          <p
            class="lg:text-xs md:text-[10px] text-[8px] leading-3 md:leading-4 lg:leading-5 whitespace-nowrap"
          >
            <span class="font-medium"> {{ toRupiah(200000) }}</span>
            <span class="text-[#66738F] font-light"
              >{{ data.duration }}/bulan</span
            >
          </p>
          <div
            class="bg-[#F3463D] h-[1px] rounded-2xl left-[1px] right-[-1px] absolute top-1/2 -translate-y-1/2 rotate-[2.5deg]"
          />
        </div>
      </div>
    </div>
    <div
      class="w-full mt-3 md:mt-4 lg:mt-5 bg-gray-200 rounded-full h-3 lg:h-[12px] overflow-visible relative"
    >
      <div
        id="progress-bar"
        class="bg-[#10A693] h-3 lg:h-[12px] rounded-full transition-all duration-700 ease-out"
        :style="{
          width: 100 + '%',
        }"
      ></div>

      <div
        class="flex justify-center items-center absolute top-[1px] left-0 right-0 bottom-0 font-bold text-white"
      >
        <!-- <p
          class="lg:hidden text-center text-[10px] tracking-[0%] leading-[100%]"
        >
          STOK TERBATAS
        </p>
        <p
          class="hidden lg:block text-xs tracking-[0%] leading-[100%] uppercase"
        >
          {{
            data.flashSaleVariant.quotaLimit - data.flashSaleVariant.quotaSold
          }}
          Tersisa
        </p> -->
      </div>
    </div>
  </div>
</template>

<script>
import { toRupiah } from '~/helpers/utils';
export default {
  props: {
    data: {
      type: Object,
      default: () => {},
    },
    shadow: {
      type: Boolean,
      default: false,
    },
  },
  computed: {},
  methods: {
    toRupiah,
  },
};
</script>
<style scoped>
.font-dmsans {
  font-family: 'DM Sans', sans-serif;
}
.card-shadow {
  box-shadow: 0px 0px 16px 0px #0000000f;
}
</style>
