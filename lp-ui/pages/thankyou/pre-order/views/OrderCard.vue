<template>
  <div
    class="flex border-[1px] border-green-seakun py-[11px] pl-[12px] pr-[13px] lg:pl-[24px] lg:pr-[19px] md:py-6 md:px-6 bg-white mt-3 rounded-xl items-center"
  >
    <div class="w-full">
      <div class="">
        <div class="flex justify-between items-center mb-[10px] lg:mb-[16px]">
          <img
            alt="image-product"
            :src="`/images/product/brand/${order.provider.slug}.png`"
            class="w-[41px] lg:w-[58px]"
          />
          <div
            class="flex items-center justify-center px-2 py-1 md:px-[16px] bg-[#D2F4ED] rounded-full"
          >
            <p class="text-[10px] md:text-xs font-medium text-[#08A081]">
              {{ order.orderNumber }}
            </p>
          </div>
        </div>
        <div
          class="flex justify-between flex-wrap items-center w-full mb-[10px] lg:mb-[16px]"
        >
          <div>
            <p class="text-[12px] lg:text-[14px] font-semibold">
              {{ order.provider.name }} -
              {{ variantData.name }}
            </p>
            <p
              v-if="variantData.duration === 12"
              class="text-xs md:text-sm font-normal mt-2 text-gray-secondary"
            >
              {{ formatMoneyRupiah(order.provider.package.variant.grandTotal) }}
              x (1 Tahun)
            </p>
            <p
              v-else
              class="text-xs md:text-sm font-normal mt-1 text-gray-secondary"
            >
              {{ formatMoneyRupiah(order.provider.package.variant.grandTotal) }} x ({{
                variantData.duration
              }}
              Bulan)
            </p>
          </div>
        </div>
      </div>
      <div class="border-b border-[#E5E5E5] mb-[7px] lg:mb-[12px]" />
      <div class="flex justify-between items-center">
        <p class="font-normal text-gray-secondary text-[12px] lg:text-[14px]">
          Status Pembayaran
        </p>
        <div
          class="flex items-center font-semibold gap-[2px] md:gap-2 text-[#D4BA2D] text-[11px] lg:text-[14px]"
        >
          MENUNGGU GRUP FULL
          <img src="/images/thankyou/time-line.svg" width="20" height="20" />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import {
  currencyFormat,
  getOrderStatusLabel,
} from '~/helpers/word-transformation.js';

import CheckedBox from '~/assets/images/icon/checked-box.svg?inline';
import UncheckBox from '~/assets/images/icon/uncheck-box.svg?inline';
import DisableCheckbox from '~/assets/images/icon/disable-checkbox.svg?inline';
import Button from '~/components/atoms/Button.vue';
import moment from 'moment';
export default {
  components: {
    CheckedBox,
    UncheckBox,
    DisableCheckbox,
    Button,
  },
  computed: {
    variantData() {
      const { order } = this;
      if (order) {
        return order.provider.package?.variant;
      }
    },
  },
  mounted() {},
  props: {
    order: {
      type: Object,
      default: {},
    },
  },
  methods: {
    formatMoneyRupiah(num) {
      return currencyFormat(num);
    },
    getOrderStatusLabel,
  },
};
</script>