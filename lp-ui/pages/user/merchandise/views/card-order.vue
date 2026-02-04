<template>
  <div
    class="rounded-[10px] overflow-hidden text-gray-secondary border"
    :class="
      order.orderNumber === 'Cancel' || order.orderNumber === 'Refund'
        ? ''
        : 'border-green-seakun-secondary-dark/30'
    "
  >
    <header
      class="border-b-[1px] flex items-center justify-between p-3 md:px-5 md:py-[9px] bg-cover bg-no-repeat cursor-pointer"
      style="background-image: url('/images/order-details/mask-order-card.png')"
      :class="
        order.orderNumber === 'Cancel' || order.orderNumber === 'Refund'
          ? 'bg-[#D9D9D9]/30'
          : 'bg-[#1AB26B1A]/[5%] border-green-seakun-secondary-dark/30'
      "
      @click="gotoOrderDetails(order.uid)"
    >
      <div class="text-xs md:text-sm cursor-pointer">
        <p class="text-[#66738F]">No Pesanan:</p>
        <h3
          :class="
            order.orderNumber === 'Cancel' || order.orderNumber === 'Refund'
              ? 'text-[#474747]'
              : 'text-green-seakun-secondary-dark'
          "
          class="font-bold"
        >
          {{ order.orderNumber }}
        </h3>
      </div>
      <div
        class="text-xs md:text-sm font-bold border-[1px] text-center rounded-full"
        :class="statusClass"
      >
        <p class="py-2 px-3 lg:px-4">
          {{ convertStatusOrderName(order.statusDetail.value) }}
        </p>
      </div>
    </header>
    <div class="p-3 md:p-5 md:pb-4">
      <div
        class="flex justify-between items-center cursor-pointer"
        @click="gotoOrderDetails(order.uid)"
      >
        <div>
          <section class="flex gap-2 items-center text-sm font-bold">
            <img
              :src="[
                order.statusDetail.value === 'Cancel' ||
                order.statusDetail.value === 'Refund'
                  ? '/images/icon/product.svg'
                  : '/images/icon/product-active.svg',
              ]"
              alt="product"
            />
            <h3>
              {{ order.product.name }}
            </h3>
          </section>
          <section class="flex gap-2 items-center text-xs md:text-sm mt-2">
            <img
              :src="[
                order.statusDetail.value === 'Cancel' ||
                order.statusDetail.value === 'Refund'
                  ? '/images/icon/price-tag.svg'
                  : '/images/icon/price-tag-active.svg',
              ]"
              alt="product"
            />
            <div class="flex items-center justify-center gap-2">
              <div class="text-xs md:text-sm text-[#363636]">
                {{ currencyFormat(order.items[0].price) }}
              </div>
              <div class="rounded-full w-[3px] h-[3px] bg-[#D0CACA]"></div>
              <div class="text-xs md:text-sm text-[#363636]">
                {{ getItemWording(order.items[0].quantity) }}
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
            :src="`${order.product.productVariant.imageUrl}`"
            alt="brand"
            class="max-h-[39px] lg:max-h-[35px]"
          />
        </div>
      </div>
      <div
        v-if="
          order.statusDetail.value == 'Registered' ||
          order.statusDetail.value == 'Pending'
        "
      >
        <hr class="mt-4" />
        <div
          class="pt-2 flex justify-between items-center text-[#66738F] text-[12px] lg:text-sm"
        >
          <p v-if="order.statusDetail.value == 'Registered'">
            Tgl Pesan: {{ unixToIndonesianShortDate(order.createdAt) }}
          </p>
          <p v-else-if="order.statusDetail.value == 'Pending'">
            Expired: {{ unixToIndonesianShortDate(order.expiredAt) }}
          </p>
          <nuxt-link
            :to="paymentLink"
            class="text-primary xl:text-base font-bold"
          >
            {{
              order.statusDetail.value == 'Pending'
                ? 'Perpanjang Sekarang'
                : ' Bayar Sekarang'
            }}
          </nuxt-link>
        </div>
      </div>
      <div v-if="order.statusDetail.value == 'Shipping'">
        <hr class="mt-4" />
        <div
          class="pt-2 flex justify-between items-center text-[#66738F] text-[12px] lg:text-sm"
        >
          <p>Tgl Pesan: {{ unixToIndonesianShortDate(order.createdAt) }}</p>
          <div
            @click="$emit('confirm-delivered', order.uid)"
            class="text-primary xl:text-base font-bold cursor-pointer"
          >
            Pesanan diterima
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {
  capitalizeFirstLetter,
  currencyFormat,
  unixToIndonesianShortDate,
  getItemWording,
} from '~/helpers/word-transformation.js';
import MerchandiseServices from '~/services/MerchandiseServices';

export default {
  props: {
    order: {
      typeof: Object,
      default: () => {},
    },
  },
  data() {
    return {
      getItemWording,
      MerchandiseServices,
    };
  },
  computed: {
    paymentLink() {
      const url = this.order.payment.paymentLink;
      const startIndex = url.indexOf('/merchandise');
      return url.substring(startIndex);
    },
    statusClass() {
      switch (this.order.statusDetail.value) {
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
  },
  methods: {
    getColorPalette() {
      const image = this.$refs.image;
      const colorPalette = this.$colorThief.getColor(image); // 5 is the number of colors to generate
      const bgProvider = `rgba(${colorPalette[0]},${colorPalette[1]},${colorPalette[2]},0.05)`;
      const borderProvider = `rgba(${colorPalette[0]},${colorPalette[1]},${colorPalette[2]},0.1)`;
      const providerBox = this.$refs.bgProvider;
      providerBox.style.backgroundColor = bgProvider;
      providerBox.style.borderColor = borderProvider;
    },
    convertStatusOrderName(status) {
      switch (status) {
        case 'Registered':
          return 'Checkout';
        case 'Paid':
          return 'Menunggu Konfirmasi';
        case 'On Process':
          return 'Sedang Diproses';
        case 'Shipping':
          return 'Dalam Perjalanan';
        case 'Delivered':
          return 'Tiba di Tujuan';
        case 'Complete':
          return 'Selesai';
        case 'Cancel':
          return 'Cancel';
        default:
          return 'Aktif';
      }
    },
    gotoOrderDetails(uid) {
      this.$router.push(`/user/merchandise/details?uid=${uid}`);
    },
    capitalizeFirstLetter,
    currencyFormat,
    unixToIndonesianShortDate,
  },
};
</script>