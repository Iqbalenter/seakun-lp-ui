<template>
  <div class="flex flex-col justify-center gap-x-6 w-full">
    <section class="w-full">
      <section
        class="bg-[#E2FCF6] px-[12px] md:px-[29px] pt-0 pb-[8px] md:py-[15px] flex md:flex-row flex-col-reverse justify-between items-center gap-0 md:gap-[10px] rounded-t-xl md:mt-0"
      >
        <div class="mt-[17px] md:mt-0">
          <p
            class="text-center leading-[18px] md:leading-[24px] md:text-left font-semibold text-base text-[14px] md:text-[24px] text-primary"
          >
            Terima Kasih!
          </p>
          <p
            class="text-[12px] leading-[18px] font-medium lg:text-[14px] lg:leading-5 text-justify lg:text-left text-gray-secondary pt-1 md:pt-2"
          >
            Kamu telah melakukan pendaftaran. Paket ini adalah paket Pre-Order
            di mana akun akan dibuat setelah member dalam satu grup telah
            terkumpul {{ detailOrder.member }} orang. <br />
            <nuxt-link
              class="text-blue-500"
              to="/info/pre-order"
              target="_blank"
              >Baca ketentuan pre-order</nuxt-link
            >. Pembayaran akan dilakukan setelah satu grup full dan akun
            berhasil dibuat.
          </p>
        </div>
        <img
          src="/images/thankyou/thank-you-2.svg"
          alt="thankyou"
          class="w-[136px] md:w-[136px] h-[82px] -mt-[60px] -mb-2 md:mb-0 md:mt-0"
        />
      </section>
      <section
        class="bg-[#F6FFFD] border border-[#E2FCF6] px-[12px] lg:px-[29px] py-[10px] lg:py-[16px] rounded-b-xl"
      >
        <div>
          <p class="font-semibold text-sm md:text-lg">Detail Pesanan</p>
          <div>
            <template>
              <OrderCard :order="detailOrder" />
            </template>
          </div>
        </div>
        <div class="mt-[16px] lg:mt-[20px]">
          <div
            class="flex justify-between items-center text-xs md:text-sm text-gray-secondary font-semibold"
          >
            <p class="text-[12px] lg:text-[14px]">Harga</p>
            <p class="text-primary text-[12px] lg:text-[14px]">
              {{ currencyFormat(detailOrder.payment.totalPrice) }}
            </p>
          </div>
        </div>
      </section>
      <div
        class="flex bg-[#FFC8011A] border border-[#FFC8011A]/10 rounded-[8px] pl-[7px] py-[7px] md:pl-[12px] md:py-[12px] pr-[16px] md:pr-[31px] gap-2 object-top mt-[24px] lg:mt-[20px]"
      >
        <img
          class="h-[20px] mt-[1px]"
          src="/images/thankyou/info-outline.svg"
          width="20"
          height="20"
        />
        <p
          class="text-main text-xs lg:text-sm leading-[20px] lg:leading-[22px] text-justify lg:text-left font-medium"
        >
          Lakukan konfirmasi ulang bahwa kamu fix berkomitmen untuk ikut
          pre-order layanan patungan {{ detailOrder.provider.name }} di Seakun
          dengan cara klik tombol di bawah. Konfirmasi ini bertujuan untuk
          memasukkan nama dan data diri kamu pada grup yang available secara
          sistematis.
        </p>
      </div>
      <AppBanner class="mt-4" textClass="text-xs lg:text-sm !leading-[22px]" />
      <Button
        class="w-full bg-green-seakun text-white mt-[30px] py-[12px] text-[16px] rounded-t-full"
        label="Konfirmasi ikut pre-order"
        @click="confirm()"
      />
    </section>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';
import OrderCard from './OrderCard.vue';

import { currencyFormat } from '~/helpers/word-transformation.js';
import ZapOrderCard from '~/components/mollecules/ZapOrderCard.vue';
import SekurbanOrderCard from '~/components/mollecules/SekurbanOrderCard.vue';
import AppBanner from '~/components/organisms/Confirmation/AppBanner.vue';
export default {
  components: {
    Button,
    OrderCard,
    SekurbanOrderCard,
    ZapOrderCard,
    AppBanner,
  },
  props: {
    detailOrder: {
      type: Object,
      default: {},
      required: true,
    },
  },
  data() {
    return {
      currencyFormat,
      bannerTIPWidth: '',
      bannerTIPSrc: '',
      isShowLotteryBanner: false,
      selectedOrder: null,
    };
  },
  computed: {},
  mounted() {
    this.handleBannerTIPWidth();
    window.addEventListener('resize', this.handleBannerTIPWidth);
  },
  methods: {
    confirm() {
      const { order_uid, customer_uid } = this.$router.history.current.query;
      this.$router.push(
        `/confirmation?type=pre-order&order_uid=${order_uid}&customer_uid=${customer_uid}`
      );
    },
    toHomePage() {
      this.$router.push('/');
    },
    toSekurbanPage() {
      this.$router.push('/sekurban');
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
