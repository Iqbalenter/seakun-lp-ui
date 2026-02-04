<template>
  <div>
    <h3
      class="text-sm md:text-base font-semibold lg:font-bold text-green-seakun-secondary-dark"
    >
      Detail Pesanan
    </h3>
    <div class="border border-[#00BA884D] mt-3 rounded-[10px]">
      <header
        class="border-b-[1px] flex items-center justify-between p-3 md:px-5 md:py-[9px] bg-[#F6FFFD] rounded-t-[10px] bg-contain bg-right bg-no-repeat"
        :style="{ backgroundImage: `url('${maskCardBackground}')` }"
      >
        <div class="text-xs md:text-sm">
          <p class="text-[#66738F]">No Pesanan:</p>
          <h3
            class="font-bold"
            :class="
              orderDetails.status === 'Cancel' ||
              orderDetails.status === 'Refund'
                ? 'text-[#474747]'
                : 'text-green-seakun-secondary-dark'
            "
          >
            {{ orderDetails.orderNumber }}
          </h3>
        </div>

        <div
          class="text-xs md:text-sm font-bold border-[1px] text-center rounded-full h-8 flex items-center justify-center"
          :class="statusClass"
        >
          <p class="px-3 lg:px-4">
            {{ convertStatusOrderName(orderDetails.statusDetail.value) }}
          </p>
        </div>
      </header>
      <div class="p-3 md:p-5 md:pb-4">
        <div class="flex justify-between items-center">
          <div>
            <section class="flex gap-2 items-start md:items-center">
              <img
                :src="[
                  orderDetails.statusDetail.value === 'Cancel' ||
                  orderDetails.statusDetail.value === 'Refund'
                    ? '/images/icon/product.svg'
                    : '/images/icon/product-active.svg',
                ]"
                alt="product"
              />
              <div class="flex flex-col sm:flex-row sm:gap-1">
                <p class="text-xs sm:text-sm font-bold">
                  {{ orderDetails.product.name }}
                </p>

                <p class="sm:hidden text-[11px]">
                  {{ orderDetails.product.name }}
                </p>
              </div>
            </section>
            <section class="flex gap-2 items-center text-xs md:text-sm mt-2">
              <img
                :src="[
                  orderDetails.statusDetail.value === 'Cancel' ||
                  orderDetails.statusDetail.value === 'Refund'
                    ? '/images/icon/price-tag.svg'
                    : '/images/icon/price-tag-active.svg',
                ]"
                alt="product"
              />
              <div class="flex items-center justify-center gap-2">
                <div class="text-xs md:text-sm text-[#363636]">
                  {{ currencyFormat(orderDetails.items[0].price) }}
                </div>
                <div class="rounded-full w-[3px] h-[3px] bg-[#D0CACA]"></div>
                <div class="text-xs md:text-sm text-[#363636]">
                  {{ getItemWording(orderDetails.items[0].quantity) }}
                </div>
              </div>
            </section>
          </div>
          <div
            ref="bgProvider"
            class="border p-2 md:p-3 rounded-[6px] w-max max-w-[118px] h-[47px] flex justify-center items-center"
          >
            <img
              ref="image"
              :src="`${orderDetails.product.productVariant.imageUrl}`"
              alt="brand"
              class="max-h-[39px] lg:max-h-[35px]"
            />
          </div>
        </div>
        <div
          v-if="
            orderDetails.statusDetail.value == 'Registered' ||
            orderDetails.statusDetail.value == 'Pending'
          "
        >
          <hr class="mt-4" />
          <div
            class="pt-2 flex justify-between items-center text-[#66738F] text-[12px] lg:text-sm"
          >
            <p v-if="orderDetails.statusDetail.value == 'Registered'">
              Tgl Pesan :
              {{ unixToIndonesianShortDate(orderDetails.createdAt) }}
            </p>
            <p v-else-if="orderDetails.statusDetail.value == 'Pending'">
              Tgl Expired :
              {{ unixToIndonesianShortDate(orderDetails.expiredAt) }}
            </p>
          </div>
        </div>
        <div
          v-if="orderDetails.statusDetail.value == 'Active'"
          class="text-xs lg:text-sm text-[#66738F]"
        >
          <hr class="mt-4 mb-3" />
          <p>
            Tgl Expired :
            {{ unixToIndonesianShortDate(orderDetails.expiredAt) }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { currencyFormat } from '~/helpers';
import {
  capitalizeFirstLetter,
  unixToIndonesianShortDate,
  getItemWording,
} from '~/helpers/word-transformation.js';
export default {
  props: {
    orderDetails: {
      typeof: Object,
      default: () => {},
    },
  },

  computed: {
    paymentLink() {
      const url = this.orderDetails.redirectUrl;
      const startIndex = url.indexOf('/payment');
      return url.substring(startIndex);
    },
    statusClass() {
      switch (this.orderDetails.statusDetail.value) {
        case 'Registered':
          return 'text-[#00BA88] bg-[#DFFBF3] border-[#DFFBF3]';
        case 'Paid':
          return 'text-[#08A081] bg-[#D8FAF3] border-[#D6FFF7]';
        case 'Shipping':
          return 'text-[#08A081] bg-[#DFFBF3] border-[#DFFBF3]';
        case 'Delivered':
          return 'text-[#08A081] bg-[#DFFBF3] border-[#DFFBF3]';
        case 'On Process':
          return 'text-[#08A081] bg-[#DFFBF3] border-[#DFFBF3]';
        case 'Cancel':
          return 'text-[#737070] bg-[#F6F5F5] border-[#F1EEEE]';
        case 'Complete':
          return 'text-[#02BB20] bg-[#DFFBF3] border-[#DFFBF3]';
        default:
          return '';
      }
    },
    maskCardBackground() {
      if (process.client) {
        const screenWidth = window.innerWidth;
        if (screenWidth >= 768) {
          return '/images/background/mask-card-order.png';
        } else {
          return '/images/background/mask-card-order-mobile.png';
        }
      }
      return '/images/background/default-image.png';
    },
    brandImage() {
      if (process.client) {
        const screenWidth = window.innerWidth;
        if (screenWidth >= 1024) {
          return `/images/product/brand/${this.orderDetails.packageVariant.providerSlug}.png`;
        } else
          return `/images/icons/${this.orderDetails.packageVariant.providerSlug}.svg`;
      }
      return `/images/product/brand/${this.orderDetails.packageVariant.providerSlug}.png`;
    },
  },
  methods: {
    getItemWording,
    getColorPalette() {
      const image = this.$refs.image;
      const colorPalette = this.$colorThief.getColor(image); // 5 is the number of colors to generate
      const bgProvider = `rgba(${colorPalette[0]},${colorPalette[1]},${colorPalette[2]},0.05)`;
      const borderProvider = `rgba(${colorPalette[0]},${colorPalette[1]},${colorPalette[2]},0.5)`;
      const providerBox = this.$refs.bgProvider;
      providerBox.style.backgroundColor = bgProvider;
      providerBox.style.borderColor = borderProvider;
    },
    convertStatusOrderName(status) {
      switch (status) {
        case 'Waiting For Follow-up':
          return 'Pre-order';
        case 'Registered':
          return 'Menunggu Pembayaran';
        case 'Waiting For Confirmation':
          return 'Sedang Diproses';
        case 'Active':
          return 'Aktif';
        case 'Pending':
          return 'Masa Tenggang';
        case 'Cancel':
          return 'Dibatalkan';
        case 'Refund':
          return 'Refund';
        default:
          return 'Aktif';
      }
    },
    currencyFormat,
    capitalizeFirstLetter,
    unixToIndonesianShortDate,
  },
};
</script>

<style scoped>
.bg-mask-group {
  background-image: url('/images/background/mask-group-card-order.png');
}
</style>