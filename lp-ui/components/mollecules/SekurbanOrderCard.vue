<template>
  <div
    class="bg-white mt-2 md:mt-3 rounded-[10px] items-center tn:px-3 tn:py-3 md:px-4 md:py-4 border !border-[#08A081]"
  >
    <div class="flex tn:space-x-2 md:space-x-4 items-start">
      <div class="w-[95px] h-[81px] rounded-[8px] overflow-hidden">
        <img
          class="min-w-full min-h-full object-cover object-center"
          src="/images/sekurban/cow/cow-1.jpg"
          alt="product sekurban"
        />
      </div>
      <div class="space-y-1">
        <p class="md:text-base text-xs font-bold">
          Sequrban (Seakun x Kitabisa x Ecoqurban)
        </p>
        <p class="md:text-base text-xs">Sapi Betina 200-225 kg</p>
        <p v-if="sekurban.provider" class="md:text-sm text-xs">
          {{ currencyFormat(grandTotal) }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { currencyFormat } from '~/helpers/word-transformation.js';

export default {
  name: 'SekurbanOrderCard',
  props: {
    sekurban: {
      type: Object,
      default: () => {},
    },
  },
  data: () => ({
    currencyFormat,
  }),
  computed: {
    grandTotal() {
      return this.sekurban.provider.package.variant.grandTotal;
    },
  },
};
</script>

<style></style>
