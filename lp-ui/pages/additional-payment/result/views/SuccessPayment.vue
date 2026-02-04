<template>
  <div class="flex flex-col justify-center md:flex-row gap-x-6 w-full pb-10">
    <section class="w-full relative max-w-[728px]">
      <PromoBanner classImg="md:!h-[170px]" radioClass="!mt-2 md:!mt-3" />
      <section
        class="bg-[#E2FCF6] px-[33px] py-3 flex md:flex-row flex-col-reverse justify-between items-center gap-3 rounded-t-xl md:mt-4 mt-[100px]"
      >
        <div class="text-center md:text-left">
          <p class="font-extrabold text-base md:text-[24px] text-primary">
            Terima Kasih!
          </p>
          <p
            class="text-xs md:text-sm text-gray-secondary max-w-[2820px] md:max-w-[450px] pt-1 md:pt-2"
          >
            Kamu telah melakukan pembayaran selisih kenaikan harga provider
            {{ order.provider.name }}.
          </p>
        </div>
        <img
          src="/images/payment-result/thankyou.webp"
          alt="thankyou"
          class="w-[122px] md:w-[136px] h-[109px] -mt-24 -mb-2 md:mb-0 md:mt-0"
        />
      </section>
      <section
        class="bg-[#F6FFFD] border border-[#E2FCF6] px-3 md:px-[33px] py-[9px] md:py-4 rounded-b-xl"
      >
        <div>
          <p class="font-bold text-sm md:text-lg">Detail Pembayaran</p>
          <OrderCard :order="order" />
        </div>

        <div class="px-3">
          <div class="mt-4 md:mt-5 space-y-3 md:space-y-4">
            <div
              class="flex justify-between items-center text-xs md:text-sm text-gray-secondary font-bold"
            >
              <p>Total Selisih Pembayaran</p>
              <p class="text-primary">{{ currencyFormat(transferAmount) }}</p>
            </div>
            <div
              class="flex justify-between items-center text-xs md:text-sm text-gray-secondary"
            >
              <p>Masa Berlaku Provider</p>
              <p class="font-semibold">
                {{ moment.unix(order.expiredAt).format('LL') }}
              </p>
            </div>
          </div>
          <hr class="mt-4 lg:mt-6" />
          <div class="mt-3 lg:mt-4 text-main">
            <p class="text-sm lg:text-base font-bold">Pembayaran Selanjutnya</p>
            <p class="text-xs md:text-sm leading-5 mt-1 md:mt-2">
              Untuk cycle berikutnya kamu akan dikenakan pembayaran berdasarkan
              harga baru berikut ini.
            </p>
            <div class="mt-3 flex items-center gap-3">
              <section
                class="w-[50px] h-[50px] flex justify-center items-center rounded-lg bg-[#ECFFFB] border border-[#B8EADF]"
              >
                <img
                  :alt="order.provider.name"
                  :src="`/images/icons/${order.provider.slug}.svg`"
                  class="w-[28px]"
                />
              </section>
              <section class="text-xs md:text-sm max-w-[178px] md:max-w-full">
                <p class="font-medium">
                  {{ provider.name }} - {{ provider.package.variant.name }}
                </p>
                <p class="font-bold mt-1 md:mt-2">
                  {{ currencyFormat(totalPrice) }}
                </p>
              </section>
            </div>
          </div>
        </div>
      </section>

      <Button
        class="w-full bg-green-seakun text-white tn:mt-5 md:mt-6 py-[15px] md:py-[20px] rounded-2xl"
        label="Kembali ke beranda"
        @click="toHomePage()"
      />
      <hr class="border-[#E9EDEC] my-8" />
      <!--start banner tip temporary -->
      <div>
        <p class="text-sm md:text-base font-bold text-gray-secondary">
          Mau Kirim TIP Untuk Seakun?
        </p>
        <img
          class="cursor-pointer min-w-full md:w-[368px] rounded-lg mt-3"
          :class="bannerTIPWidth"
          :src="bannerTIPSrc"
          alt="thr banner"
          @click="toTipPage"
        />
      </div>
      <!-- end banner tip temporary -->
    </section>
  </div>
</template>

<script>
import OrderCard from './OrderCard.vue';
import { currencyFormat } from '~/helpers/word-transformation.js';
import Article from './Article.vue';
import PromoBanner from './PromoBanner.vue';
import moment from 'moment';
import Button from '~/components/atoms/Button.vue';

import 'moment/locale/id';

export default {
  name: 'thankyou-page',
  components: {
    OrderCard,
    PromoBanner,
    Article,
    Button,
  },
  props: {
    order: {
      type: Object,
      default: () => {},
    },
    transferAmount: {
      type: Number,
      default: null,
    },
  },
  data() {
    return {
      moment,
      bannerTIPWidth: '',
      bannerTIPSrc: '',
    };
  },
  computed: {
    totalPrice() {
      return this.order.provider.package.variant.grandTotal;
    },
    provider() {
      return this.order.provider;
    },
  },
  mounted() {
    moment.locale('id');
    this.handleBannerTIPWidth();
    window.addEventListener('resize', this.handleBannerTIPWidth);
  },
  methods: {
    currencyFormat,
    toHomePage() {
      this.$router.push('/');
    },
    toTipPage() {
      this.$router.push('/tip');
    },
    handleBannerTIPWidth() {
      if (process.client) {
        if (window.innerWidth < 425) {
          this.bannerTIPWidth = 'h-[99px]';
          this.bannerTIPSrc = '/images/general-gift/send-tip.webp';
        } else if (window.innerWidth < 600) {
          this.bannerTIPSrc = '/images/general-gift/send-tip2.webp';
          this.bannerTIPWidth = 'h-[150px]';
        } else if (window.innerWidth < 1024) {
          this.bannerTIPSrc = '/images/general-gift/send-tip2.webp';
          this.bannerTIPWidth = 'h-[170px]';
        } else {
          this.bannerTIPWidth = 'h-[170px]';
          this.bannerTIPSrc = '/images/general-gift/send-tip2.webp';
        }
      }
    },
  },
};
</script>
