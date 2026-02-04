<template>
  <div
    class="fixed lg:relative bottom-0 right-0 left-0 bg-white z-40 lg:z-10 px-5 lg:px-0 py-4 md:py-5 lg:py-0 sticky--shadow transition-all ease-linear"
  >
    <div
      :class="paymentBarClasses"
      class="overflow-hidden transition-all ease-in-out duration-200"
    >
      <div class="flex items-center justify-between pb-1 lg:pb-0">
        <h2 class="font-semibold text-sm md:text-base lg:text-[20px] text-main">
          Rincian Pembayaran
        </h2>
        <Chevron
          class="lg:hidden"
          :rotate="!isExpanded"
          size="16"
          @click="isExpanded = !isExpanded"
        />
      </div>
      <div
        class="mt-2 lg:mt-1 text-sm md:text-[15px] lg:text-base text-[#474747]"
      >
        <div class="space-y-2 lg:space-y-[5px]">
          <div class="flex justify-between items-center">
            <p>Biaya Langganan</p>
            <p class="font-medium">
              {{ currencyFormat(totalPayment) }}
            </p>
          </div>
          <div class="flex justify-between items-center">
            <p>Biaya Transaksi & Tax</p>
            <p class="font-medium">{{ currencyFormat(serviceFee) }}</p>
          </div>
          <div class="flex justify-between items-center" v-if="selectedThr > 0">
            <p>Tip Tim Seakun</p>
            <p class="font-medium">{{ currencyFormat(selectedThr) }}</p>
          </div>
          <div
            class="flex justify-between items-center"
            v-if="hasNotifCharge && !isLoadingPayment"
          >
            <div class="flex items-center gap-1">
              <p>Biaya Notifikasi via WhatsApp</p>
              <div @click="$emit('clickNotifChargeInfo')">
                <Info class="w-[20px] cursor-pointer" color="#00BA88" />
              </div>
            </div>
            <p class="font-medium">Rp400</p>
          </div>
        </div>
      </div>

      <div v-if="isOrderExtended && rekafinAdditionalOrder.length > 0">
        <hr class="my-4" />
        <div class="space-y-3">
          <section
            v-for="(item, idx) in rekafinAdditionalOrder"
            :key="idx"
            class="text-sm md:text-base flex justify-between items-center"
          >
            <p class="text-[#474747]">
              Biaya Langganan Rekafin ({{
                item?.provider?.package?.variant?.duration
              }}
              Bulan)
            </p>
            <p class="font-medium">
              {{ currencyFormat(item?.payment?.totalPrice) }}
            </p>
          </section>
        </div>
      </div>

      <hr class="my-4" />
    </div>
    <div class="flex justify-between items-center">
      <p class="text-sm md:text-base lg:text-[20px] font-semibold">
        Total Bayar
      </p>
      <p
        v-if="!isLoadingPayment"
        class="font-bold text-[#00BA88] md:text-base lg:text-[20px]"
      >
        {{
          currencyFormat(
            totalPayment +
              serviceFee +
              selectedThr +
              reminderFee +
              rekafinAmount
          )
        }}
      </p>
    </div>
    <div
      :class="paymentBarClasses"
      class="overflow-hidden transition-all ease-in-out duration-200"
      v-if="hasNotifCharge && !isWebview && !isLoadingPayment"
    >
      <NotifChargeBanner />
    </div>

    <Button
      :label="isNetflixValid ? 'Bayar' : netflixOneMonthWarning"
      class="w-full bg-green-seakun text-base text-white font-bold py-2 lg:py-3 mt-4 lg:mt-3"
      @click="submitPayment"
      :isLoading="isLoadingPaymentButton || isLoadingPayment"
      :disabled="!isNetflixValid"
    />
    <div
      :class="[!isAtBottom ? 'max-h-[600px] mt-4 ' : 'max-h-0 py-0']"
      class="lg:hidden flex justify-center items-center gap-1 overflow-hidden transition-all ease-in-out"
      @click="toEndPage"
    >
      <IconEye color="#0C8FDD" />
      <p class="text-sm font-semibold text-[#0C8FDD]">
        Lihat Rincian Pembayaran
      </p>
    </div>
  </div>
</template>

<script>
import { currencyFormat } from '~/helpers/word-transformation';
import NotifChargeBanner from './NotifChargeBanner.vue';
import Button from '~/components/atoms/Button';
import Info from '~/components/icons/Info.vue';
import IconEye from '~/components/icons/Eye.vue';
import Chevron from '~/components/icons/Chevron.vue';

export default {
  components: {
    NotifChargeBanner,
    Button,
    Info,
    IconEye,
    Chevron,
  },
  props: {
    totalPrice: { type: Number, default: 0 },
    selectedThr: { type: Number, default: 0 },
    serviceFee: { type: Number, default: 0 },
    reminderFee: { type: Number, default: 0 },
    totalPayment: { type: Number, default: 0 },
    isInstallmentPayments: { type: Boolean, default: false },
    isLoadingPayment: { type: Boolean, default: false },
    isLoadingPaymentButton: { type: Boolean, default: false },
    isNetflixValid: { type: Boolean, default: false },
    isWebview: { type: Boolean, default: false },
    hasNotifCharge: { type: Boolean, default: false },
    isOrderExtended: { type: Boolean, default: false },
    netflixOneMonthWarning: { type: String, default: '' },
    rekafinAdditionalOrder: { type: Array, default: () => [] },
  },
  data() {
    return {
      isAtBottom: false,
      isExpanded: true,
      scrollTimeout: null,
      isLaptop: false,
    };
  },
  computed: {
    paymentBarClasses() {
      if (this.isLaptop) {
        return 'max-h-fit';
      }

      return this.isAtBottom && this.isExpanded
        ? 'max-h-[600px] py-0.5'
        : 'max-h-0 py-0';
    },
    rekafinAmount() {
      if (this.isOrderExtended && this.rekafinAdditionalOrder?.length > 0) {
        return this.rekafinAdditionalOrder.reduce((sum, item) => {
          return sum + Number(item?.payment?.totalPrice || 0);
        }, 0);
      }
      return 0;
    },
  },
  mounted() {
    window.addEventListener('scroll', this.checkEndScroll, { passive: true });
    window.addEventListener('resize', this.checkScreenSize);
    this.checkScreenSize();
  },

  beforeDestroy() {
    window.removeEventListener('scroll', this.checkEndScroll);
    window.removeEventListener('resize', this.checkScreenSize);
  },
  methods: {
    currencyFormat,
    submitPayment() {
      this.$emit('submitPayment');
    },
    checkEndScroll() {
      clearTimeout(this.scrollTimeout);

      this.scrollTimeout = setTimeout(() => {
        const scrollTop =
          window.pageYOffset || document.documentElement.scrollTop;
        const viewportHeight = window.innerHeight;
        const fullHeight = document.documentElement.scrollHeight;

        const thresholdEnter = 150;
        const thresholdLeave = 250;

        if (!this.isAtBottom) {
          const isOpen =
            scrollTop + viewportHeight >= fullHeight - thresholdEnter;
          this.isAtBottom = isOpen;
          this.isExpanded = isOpen;
        } else {
          const isClose =
            scrollTop + viewportHeight >= fullHeight - thresholdLeave;
          this.isAtBottom = isClose;
        }
      }, 50);
    },
    async toEndPage() {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth',
      });

      await new Promise((resolve) => setTimeout(resolve, 1000));

      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: 'smooth',
      });
    },
    checkScreenSize() {
      this.isLaptop = window.innerWidth >= 1024;
    },
  },
};
</script>

<style scoped>
@media (max-width: 1023px) {
  .sticky--shadow {
    box-shadow: 4px 0px 10px 0px #2d2d2d40;
  }
}
</style>
