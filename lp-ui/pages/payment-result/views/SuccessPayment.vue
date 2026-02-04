<template>
  <div class="flex flex-col justify-center gap-x-6 w-full">
    <section class="w-full">
      <PromoBanner
        addClass="''"
        classImg="md:!h-[170px]"
        radioClass="!mt-2 md:!mt-3"
      />
      <section
        class="bg-[#E2FCF6] px-[12px] md:px-[29px] pt-0 pb-[8px] md:py-[15px] flex md:flex-row flex-col-reverse justify-between items-center gap-0 md:gap-[16px] rounded-t-xl mt-[89px] md:mt-4"
      >
        <div class="mt-[17px] md:mt-0 max-w-[510px]">
          <p
            class="text-center leading-[18px] md:leading-[24px] md:text-left font-semibold text-base text-[14px] md:text-[24px] text-primary"
          >
            Terima Kasih!
          </p>
          <p
            class="text-[12px] leading-[18px] font-medium lg:text-[14px] lg:leading-5 text-center md:text-left lg:text-left text-gray-secondary pt-1 md:pt-2"
          >
            Konfirmasi pembayaranmu telah berhasil. Admin akan segera
            menghubungi untuk memberikan detail pesananmu.
          </p>
        </div>
        <img
          src="/images/payment-result/thankyou.webp"
          alt="thankyou"
          class="w-[136px] md:w-[136px] h-[82px] -mt-[60px] -mb-2 md:mb-0 md:mt-0 object-contain"
        />
      </section>
      <section
        class="bg-[#F6FFFD] border border-[#E2FCF6] px-[12px] lg:px-[29px] py-[10px] lg:py-[16px] rounded-b-xl"
      >
        <div>
          <p class="font-semibold text-sm md:text-base">Detail Pesanan</p>
          <div v-for="(detailOrder, id) in dataOrder" :key="id">
            <template v-if="detailOrder.order.providerSlug === 'sekurban'">
              <SekurbanOrderCard :sekurban="detailOrder" />
            </template>
            <template v-else-if="detailOrder.order.providerSlug === 'zap'">
              <ZapOrderCard :zap="detailOrder" />
            </template>
            <template v-else>
              <OrderCard :order="detailOrder" />
            </template>
          </div>
        </div>
        <div v-if="dataOrder[0].order.providerSlug === 'sekurban'" class="px-3">
          <div class="mt-4 md:mt-5 space-y-2 md:space-y-[14px]">
            <div
              v-if="isInstalment"
              class="flex justify-between items-center text-xs md:text-sm text-gray-secondary"
            >
              <p>Biaya Cicilan Pertama</p>
              <p>
                {{ currencyFormat(instalmentPrice) }}
              </p>
            </div>
            <div
              v-else
              class="flex justify-between items-center text-xs md:text-sm text-gray-secondary"
            >
              <p>Biaya Sequrban</p>
              <p>{{ currencyFormat(totalPrice) }}</p>
            </div>
            <div class="flex justify-between items-center text-xs md:text-sm">
              <p>Biaya Transfer & Tax</p>
              <p>{{ currencyFormat(payment.serviceFee) }}</p>
            </div>
            <div
              v-if="payment.donation"
              class="flex justify-between items-center text-xs md:text-sm"
            >
              <p>Tip Tim Seakun</p>
              <p>{{ currencyFormat(payment.donation.nominal) }}</p>
            </div>
          </div>
          <hr class="mt-3" />
          <div class="mt-4">
            <div class="flex items-center justify-between font-bold">
              <p>Total Pembayaran</p>
              <p class="text-primary">
                {{ currencyFormat(payment.amount) }}
              </p>
            </div>
          </div>
        </div>
        <div v-else class="px-3">
          <div class="mt-4 md:mt-5 space-y-2 md:space-y-[14px]">
            <div
              class="flex justify-between items-center text-xs md:text-sm text-gray-secondary"
            >
              <p>Biaya Langganan</p>
              <p v-if="hasFlashSale">
                {{ currencyFormat(flashSaleData.price) }}
              </p>
              <p v-else>{{ currencyFormat(totalPrice) }}</p>
            </div>
            <div
              class="flex justify-between items-center text-xs md:text-sm text-gray-secondary"
            >
              <p>Biaya Transfer & Tax</p>
              <p>{{ currencyFormat(payment.serviceFee) }}</p>
            </div>
            <div
              v-if="payment.donation"
              class="flex justify-between items-center text-xs md:text-sm text-gray-secondary"
            >
              <p>Tip Tim Seakun</p>
              <p>{{ currencyFormat(payment.donation.nominal) }}</p>
            </div>
            <div
              v-if="payment.reminderFee"
              class="flex justify-between items-center text-xs md:text-sm text-gray-secondary"
            >
              <div class="flex items-center gap-1">
                <p>Biaya Notifikasi via WhatsApp</p>
                <div
                  @click="
                    isShowModalNotifChargeInfo = !isShowModalNotifChargeInfo
                  "
                  @mouseenter="
                    isShowModalNotifChargeInfo = !isShowModalNotifChargeInfo
                  "
                  class="cursor-pointer"
                >
                  <Info class="w-[20px]" color="#00BA88" />
                </div>
              </div>
              <p>{{ currencyFormat(payment.reminderFee) }}</p>
            </div>
          </div>
          <hr class="mt-2 md:mt-3" />
          <div class="mt-2 md:mt-4">
            <div
              class="flex justify-between items-center text-xs md:text-sm text-gray-secondary font-semibold"
            >
              <p>Total Pembayaran</p>
              <p class="text-primary font-bold">
                {{ currencyFormat(payment.amount) }}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        v-if="
          dataOrder.length > 0 && dataOrder[0].order.providerSlug !== 'sekurban'
        "
      >
        <AppBanner :isPO="false" class="mt-4 lg:mt-5" />
      </section>

      <div v-else-if="dataOrder.length > 0 && isInstalment">
        <div
          class="mt-4 bg-[#E9FCF8] px-3 md:px-4 py-3 md:py-[11px] flex items-start gap-2 md:gap-3 rounded-lg border border-[#D6F5EF]"
        >
          <img
            src="/images/illustration/installment-payment.webp"
            alt="intallment"
            class="w-[50px] h-[37px] hidden md:block"
          />
          <img
            src="/images/icons/atoms/exclamation-mark-symbol.svg"
            alt="warning"
            class="w-4 h-4 md:hidden"
          />
          <p class="text-xs text-[#417465]">
            Kamu telah memilih pembayaran dengan cicilan dua kali. Pembayaran
            kedua harus dibayarkan paling lambat tanggal 2 Juni 2025.
          </p>
        </div>
      </div>

      <Button
        class="w-full bg-green-seakun text-white tn:mt-5 md:mt-6 py-[15px] md:py-[20px] rounded-2xl"
        label="Kembali ke beranda"
        @click="toHomePage()"
      />
    </section>
    <ModalNotifCharge
      :show="isShowModalNotifChargeInfo"
      @close="isShowModalNotifChargeInfo = false"
    />
  </div>
</template>

<script>
import Button from '~/components/atoms/Button';
import OrderCard from './OrderCard.vue';
import { currencyFormat } from '~/helpers/word-transformation.js';
import Article from './Article.vue';
import PromoBanner from './PromoBanner.vue';
import ZapOrderCard from '../../../components/mollecules/ZapOrderCard.vue';
import { mapGetters, mapActions } from 'vuex';
import SekurbanOrderCard from './OrderCardSekurban.vue';
import AppBanner from '../../../components/organisms/Confirmation/AppBanner.vue';
import Info from '~/components/icons/Info.vue';
import ModalNotifCharge from '../../payment/views/ModalNotifCharge.vue';

export default {
  name: 'thankyou-page',
  components: {
    Button,
    OrderCard,
    PromoBanner,
    Article,
    SekurbanOrderCard,
    ZapOrderCard,
    AppBanner,
    Info,
    ModalNotifCharge,
  },
  props: {
    payment: {
      type: Object,
      default: () => {},
    },
    dataOrder: {
      type: Array,
      default: () => [],
    },
    totalPrice: {
      type: Number,
      default: null,
    },
    transferAmount: {
      type: Number,
      default: null,
    },
    isWebView: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      currencyFormat,
      bannerTIPWidth: '',
      bannerTIPSrc: '',
      isShowLotteryBanner: false,
      isShowModalNotifChargeInfo: false,
    };
  },
  computed: {
    ...mapGetters({ getSeakunContact: 'getSeakunContact' }),
    totalTransfer() {
      return this.totalPrice + this.serviceFee;
    },
    serviceFee() {
      let fee = 0;
      if (this.totalPrice > 0) {
        fee = this.totalPrice <= 65000 ? 500 : 1000;
      }
      return fee;
    },
    isInstalment() {
      if (this.payment.donation) {
        return (
          this.payment.amount -
            this.payment.serviceFee -
            this.payment.donation.nominal ==
          875000
        );
      }
      return this.payment.amount - this.payment.serviceFee == 875000;
    },
    instalmentPrice() {
      return this.dataOrder[0].order.price / 2;
    },
    hasFlashSale() {
      const fs = this?.dataOrder[0]?.order?.flashSale;
      if (!fs) return false;
      if (Object.keys(fs).length === 0) return false;
      return true;
    },
    flashSaleData() {
      return this?.dataOrder[0]?.order?.flashSale ?? {};
    },
  },
  mounted() {
    this.fetchSeakunContact();
    this.handleBannerTIPWidth();
    window.addEventListener('resize', this.handleBannerTIPWidth);
  },
  methods: {
    ...mapActions({ fetchSeakunContact: 'fetchSeakunContact' }),
    toHomePage() {
      if (this.isWebView) {
        this.$router.push('/webview/digital-products');
      } else {
        this.$router.push('/');
      }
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
          this.bannerTIPSrc = '/images/general-gift/tip-2.svg';
        } else if (window.innerWidth < 600) {
          this.bannerTIPSrc = '/images/general-gift/tip-2.svg';
          this.bannerTIPWidth = 'h-[150px]';
        } else if (window.innerWidth < 1024) {
          this.bannerTIPSrc = '/images/general-gift/tip.svg';
          this.bannerTIPWidth = 'h-[170px]';
        } else {
          this.bannerTIPWidth = 'h-[170px]';
          this.bannerTIPSrc = '/images/general-gift/tip.svg';
        }
      }
    },
  },
};
</script>
