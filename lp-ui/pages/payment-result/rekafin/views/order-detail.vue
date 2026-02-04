<template>
  <div
    class="border-[1.17px] border-[#E2FCF6] bg-[#F6FFFD] rounded-b-[17.55px] px-3 lg:px-4 py-[9px] md:py-3 lg:py-4"
  >
    <p class="font-bold text-sm lg:text-base">Detail Pesanan</p>
    <!-- Payment status (card) -->
    <div>
      <div
        v-for="(item, idx) in data"
        :key="idx"
        class="bg-white border-[0.59px] md:border-[1.17px] border-primary rounded-[5.89px] p-[11.77px] md:p-4 lg:p-5 mt-2 lg:mt-3"
      >
        <div class="flex items-center justify-between">
          <img
            src="/images/rekafin/icons/rekafin.png"
            alt="rekafin."
            class="h-[11px] md:h-[14px] lg:h-[18px]"
          />
          <div
            class="flex items-center justify-center px-2 pt-[5px] pb-[3px] md:px-[14px] bg-[#D2F4ED] rounded-xl w-fit"
          >
            <p
              class="text-[10px] md:text-xs font-medium text-[#08A081] font__basic"
            >
              {{ item.orderNumber }}
            </p>
          </div>
        </div>

        <div
          class="mt-[9px] md:mt-4 lg:mt-[18px] font__basic text-xs md:text-sm"
        >
          <p class="font-semibold">{{ item.order.variantName }}</p>
          <p class="font-light mt-1 md:mt-2">
            {{ currencyFormat(item.price) }} /
            {{ labelDuration(item.duration) }}
          </p>
        </div>
        <hr
          class="border-[#E5E5E5] border-[0.59px] mt-[9px] md:mt-4 lg:mt-[18px] mb-[7px] md:mb-3 lg:mb-[14px]"
        />
        <div
          class="flex justify-between items-center font__basic text-xs md:text-sm"
        >
          <p class="">Status Pembayaran</p>
          <div class="flex items-center font-semibold gap-[2px] md:gap-2">
            <p class="text-primary font-bold">SUKSES</p>
            <img
              src="/images/icons/atoms/success-green.svg"
              class="md:w-6 md:h-6 w-3 h-3 mb-[2px]"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Payment status (card) -->

    <!-- Nominal -->
    <div class="mt-4 lg:mt-5 space-y-3 text-xs md:text-sm font__basic">
      <section class="flex justify-between items-center">
        <p>Biaya Langganan</p>
        <p>{{ currencyFormat(totalTransfer) }}</p>
      </section>
      <section class="flex justify-between items-center">
        <p>Biaya Transfer & Tax</p>
        <p>{{ currencyFormat(paymentDetail.serviceFee) }}</p>
      </section>

      <div
        v-if="notifFee && notifFee === 400"
        class="flex justify-between items-center text-xs md:text-sm text-gray-secondary"
      >
        <div class="flex items-center gap-1">
          <p>Biaya Notifikasi via WhatsApp</p>
          <div
            @click="isShowModalNotifChargeInfo = !isShowModalNotifChargeInfo"
            class="cursor-pointer"
          >
            <Info class="w-[20px]" color="#00BA88" />
          </div>
        </div>
        <p>{{ currencyFormat(notifFee) }}</p>
      </div>
    </div>
    <!-- Nominal -->
    <hr class="border-[#E5E5E5] border-[0.59px] my-2 md:my-3 lg:my-4" />
    <div
      class="flex justify-between items-center text-xs md:text-sm font__basic"
    >
      <p class="font-semibold">Total Pembayaran</p>
      <p class="font-bold">{{ currencyFormat(paymentAmount + notifFee) }}</p>
    </div>
    <ModalNotifCharge
      :show="isShowModalNotifChargeInfo"
      @close="isShowModalNotifChargeInfo = false"
    />
  </div>
</template>

<script>
import { currencyFormat } from '~/helpers/word-transformation.js';
import Info from '~/components/icons/Info.vue';
import ModalNotifCharge from '../../../payment/views/ModalNotifCharge.vue';

export default {
  components: {
    Info,
    ModalNotifCharge,
  },
  props: {
    data: {
      type: Array,
      default: () => [],
    },
    paymentDetail: {
      type: Object,
      default: () => {},
    },
    totalTransfer: {
      type: Number,
      default: 0,
    },
  },
  data() {
    return {
      isShowModalNotifChargeInfo: false,
    };
  },
  computed: {
    serviceFee() {
      let fee = 0;
      if (this.totalTransfer > 0) {
        fee = this.totalTransfer <= 65000 ? 500 : 1000;
      }
      return fee;
    },
    paymentAmount() {
      return this.totalTransfer + this.serviceFee;
    },
    notifFee() {
      const amount = this.paymentDetail.amount;
      const hasNotifFee = amount - this.paymentAmount === 400;

      return hasNotifFee ? 400 : 0;
    },
  },
  methods: {
    currencyFormat,
    labelDuration(duration) {
      if (duration === 7) {
        return `6 Bulan (Bonus 1 Bulan)`;
      }
      if (duration === 14) {
        return `12 Bulan (Bonus 2 Bulan)`;
      }
      return `${duration} Bulan`;
    },
  },
};
</script>
<style scoped>
.font__basic {
  letter-spacing: 0%;
  line-height: 100%;
}
</style>
