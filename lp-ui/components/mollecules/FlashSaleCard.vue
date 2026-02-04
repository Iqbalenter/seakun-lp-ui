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
        {{ `-${data.flashSaleVariant.discount}%` }}
      </p>
    </div>
    <div class="data flex items-center gap-1 md:gap-2 lg:gap-3">
      <img
        :src="`/images/icons/${data.packageVariantDetail.providerSlug}.svg`"
        class="w-auto h-5 md:h-6 lg:h-8"
      />
      <p class="font-semibold text-xs md:text-sm lg:textbase">
        {{ data.packageVariantDetail.providerName }}
      </p>
    </div>
    <div class="mt-2 lg:mt-3">
      <p
        class="text-[10px] md:text-xs lg:text-sm leading-3 md:leading-4 lg:leading-5 font-light"
      >
        {{ data.packageVariantDetail.packageName }}
      </p>
      <div
        class="flex justify-between lg:justify-start lg:gap-1 xl:gap-2 items-center mt-1"
      >
        <p
          class="font-bold text-primary text-[11px] md:text-sm lg:text-base leading-3 md:leading-4 lg:leading-5 tracking-[0%]"
        >
          {{ toRupiah(data.flashSaleVariant.price)
          }}<span
            class="text-[#66738F] text-[9px] md:text-xs lg:text-sm font-light"
            >/{{ data.packageVariantDetail.duration }}bulan</span
          >
        </p>
        <div class="relative">
          <p
            class="lg:text-xs md:text-[10px] text-[8px] leading-3 md:leading-4 lg:leading-5 whitespace-nowrap tracking-[0%]"
          >
            <span class="font-medium">
              {{ toRupiah(data.packageVariantDetail.grandTotal) }}</span
            >
            <span class="text-[#66738F] font-light"
              >/{{ data.packageVariantDetail.duration }}bulan</span
            >
          </p>
          <div
            class="bg-[#F3463D] h-[1px] rounded-2xl left-[1px] right-[-1px] absolute top-1/2 -translate-y-1/2 rotate-[2.5deg]"
          />
        </div>
      </div>
    </div>
    <div
      class="w-full mt-3 md:mt-4 lg:mt-5 bg-gray-200 rounded-full h-4 overflow-visible relative"
    >
      <div
        id="progress-bar"
        :class="[isFlashSaleAvailable ? 'bg-[#10A693]' : 'bg-sold-out']"
        class="h-4 rounded-full transition-all duration-700 ease-out"
        :style="{
          width: isFlashSaleAvailable ? getRemainingPercent + '%' : 100 + '%',
        }"
      ></div>

      <div
        class="flex justify-center items-center absolute top-[1px] left-0 right-0 bottom-0 font-bold text-white"
      >
        <template v-if="isFlashSaleAvailable">
          <p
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
          </p>
        </template>
        <template v-else>
          <div class="flex items-center justify-center gap-[5px]">
            <img
              src="/images/flash-sale/sold-out-icon.svg"
              alt="sold-out"
              class="w-3 lg:w-[14px]"
            />
            <p
              class="text-center text-[10px] lg:text-xs tracking-[0%] leading-[100%]"
            >
              KUOTA HABIS
            </p>
          </div>
        </template>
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
  computed: {
    getRemainingPercent() {
      const limit = this.data.flashSaleVariant.quotaLimit;
      const sold = this.data.flashSaleVariant.quotaSold;
      if (!limit || limit <= 0) return 0;
      const remaining = limit - sold;
      const percentage = (remaining / limit) * 100;
      return Math.max(0, percentage);
    },
    isFlashSaleAvailable() {
      const flashSale = this.data?.flashSaleVariant;
      if (!flashSale) return false;

      const { quotaLimit = 0, quotaSold = 0 } = flashSale;

      return quotaLimit > quotaSold;
    },
  },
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
.bg-sold-out {
  background: linear-gradient(90deg, #ff828d 0%, #ff1e33 100%);
}
</style>
