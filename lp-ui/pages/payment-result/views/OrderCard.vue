<template>
  <div
    class="flex border-[1px] border-green-seakun py-[11px] pl-[12px] pr-[13px] md:py-4 md:px-4 bg-white mt-3 rounded-xl items-center"
  >
    <div class="w-full">
      <div class="">
        <div class="flex justify-between items-center mb-[10px] lg:mb-[16px]">
          <div class="max-w-[100px]">
            <img
              alt="image-product"
              :src="`/images/product/brand/${order.order.providerSlug}.png`"
            />
          </div>
          <div
            class="flex items-center justify-center px-2 py-1 md:px-[16px] bg-[#D2F4ED] rounded-full"
          >
            <p class="text-[10px] md:text-xs font-medium text-[#08A081]">
              {{ order.order.orderNumber }}
            </p>
          </div>
        </div>
        <div
          class="flex justify-between flex-wrap items-center w-full mb-[10px] lg:mb-[16px]"
        >
          <div>
            <p class="text-xs md:text-base font-semibold">
              {{ order.order.providerName }} -
              {{ order.order.variantName }}
            </p>

            <p
              v-if="order.Duration === 12"
              class="text-xs md:text-sm font-normal mt-2 text-gray-secondary"
            >
              {{ formatMoneyRupiah(order.finalPrice) }}
              x (1 Tahun)
            </p>
            <p
              v-else
              class="text-xs md:text-sm font-normal mt-1 text-gray-secondary"
            >
              {{ formatMoneyRupiah(order.finalPrice) }} x ({{ order.duration }}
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
          class="flex items-center font-semibold gap-[2px] md:gap-2 text-[#08A081] text-[11px] lg:text-[14px]"
        >
          SUKSES
          <img
            src="/images/icons/atoms/success-green.svg"
            class="md:w-6 md:h-6 w-3 h-3"
          />
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { currencyFormat } from '~/helpers/word-transformation.js';
import CheckedBox from '~/assets/images/icon/checked-box.svg?inline';
import UncheckBox from '~/assets/images/icon/uncheck-box.svg?inline';
import DisableCheckbox from '~/assets/images/icon/disable-checkbox.svg?inline';
import Button from '~/components/atoms/Button';
import moment from 'moment';
export default {
  name: 'OrderCard',
  components: {
    CheckedBox,
    UncheckBox,
    DisableCheckbox,
    Button,
  },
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
  },
};
</script>
