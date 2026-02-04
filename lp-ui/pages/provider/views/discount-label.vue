<template>
  <div class="relative w-fit">
    <p class="text-[#536471] text-sm lg:text-base font-semibold">
      {{ toRupiah(amount) }}
    </p>
    <div
      class="absolute w-[63px] lg:w-[67px] h-[2px] bg-[#FE3434] rounded top-[10px] rotate-[6deg]"
    />
  </div>
</template>

<script>
import { toRupiah } from '~/helpers/utils';
export default {
  props: {
    amount: {
      type: Number,
      default: 0,
    },
  },
  methods: {
    toRupiah,
  },
};
</script>
