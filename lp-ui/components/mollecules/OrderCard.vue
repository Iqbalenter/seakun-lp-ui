<template>
  <div
    class="border-[1px] border-green-s p-3 bg-white mt-4 rounded-xl"
    :class="`${order.checked ? 'tn:border-primary' : 'tn:border-gray-400'}`"
  >
    <div class="flex justify-between items-center">
      <div class="flex space-x-4 items-center">
        <div
          @click="onChecked(order)"
          v-if="orderData.length > 1 && checkedBox"
          class="cursor-pointer flex items-center"
        >
          <CheckedBox v-if="order.checked && !order.disable" />
          <DisableCheckbox v-else-if="order.disable" />
          <UncheckBox v-else />
        </div>
        <div class="max-w-[100px]">
          <img
            alt="image-product"
            :src="`/images/product/brand/${order.provider.slug}.png`"
          />
        </div>
      </div>
      <OrderLabel :text="order.orderNumber" addClass="text-xs" />
    </div>
    <template v-if="hasCredential">
      <div class="tn:my-2 md:my-3 border-b border-[#E5E5E5]" />
      <div
        class="tn:text-sm md:text-base text-secondary flex items-center gap-1"
      >
        <p v-if="credentialInfo.data">{{ credentialInfo.data }}</p>
        <div class="relative">
          <DarkTooltip
            :is-show="isShowTooltip"
            bottom="32px"
            position="center"
            :message="credentialInfo.tooltip"
          />
          <span
            @mouseenter="isShowTooltip = true"
            @mouseleave="isShowTooltip = false"
            @click="isShowTooltip = !isShowTooltip"
            class="cursor-pointer"
          >
            <InfoIcon class="w-[16px] h-[16px] md:w-[20px] md:h-[20px]" />
          </span>
        </div>
      </div>
    </template>
    <div class="tn:my-2 md:my-3 border-b border-[#E5E5E5]" />
    <div class="flex flex-col w-full tn:mt-2">
      <div class="">
        <div class="flex justify-between flex-wrap items-center w-full">
          <div>
            <p class="tn:text-sm md:text-base font-bold">
              {{ packageName }}
            </p>
            <p
              v-if="order.provider.package.variant.duration === 12"
              class="tn:text-sm md:text-base font-normal mt-1 opacity-80"
            >
              {{ formatMoneyRupiah(order.provider.package.variant.grandTotal) }}
              / (1 Tahun)
            </p>
            <p
              v-else
              class="tn:text-sm md:text-base font-normal mt-1 opacity-80"
            >
              {{ formatMoneyRupiah(order.provider.package.variant.grandTotal) }}
              / ({{ order.provider.package.variant.duration }}
              Bulan)
            </p>
            <p
              v-if="!expiredAt && order.expiredAt"
              class="tn:text-sm md:text-base font-normal opacity-80"
            >
              Expired: {{ moment.unix(order.expiredAt).format('DD MMM YYYY') }}
            </p>
          </div>
          <Button
            v-if="buttonChangeDuration"
            label="Ubah Durasi"
            @click="changeDuration"
            class="bg-green-seakun text-base text-white font-bold py-2 px-4 self-end"
            :disabled="!order.checked"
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
import OrderLabel from '~/components/atoms/OrderLabel';
import DarkTooltip from '~/components/atoms/DarkTooltip.vue';
import InfoIcon from '~/components/icons/Info.vue';
import moment from 'moment';
import { providersRequireProfileInformation } from '~/constants/order';

export default {
  name: 'OrderCard',
  components: {
    CheckedBox,
    UncheckBox,
    DisableCheckbox,
    Button,
    DarkTooltip,
    InfoIcon,
    OrderLabel,
  },
  data() {
    return {
      moment,
      providersRequireProfileInformation,
      isShowTooltip: false,
    };
  },
  props: {
    order: {
      type: Object,
      default: {},
    },
    orderData: {
      type: Array,
      default: [],
    },
    checkedBox: {
      type: Boolean,
      default: false,
    },
    buttonChangeDuration: {
      type: Boolean,
      default: false,
    },
    expiredAt: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    tooltipMessage() {
      const { order } = this;
      const provider = order.provider.name;
      const media = order.profileName
        ? 'Username'
        : order.profileEmail
        ? 'Email'
        : 'Nomor Telepon';
      const wording = order.provider.package.isHost
        ? 'digunakan di'
        : 'di invite ke';
      return `${media} yang ${wording} grup ${provider}`;
    },
    packageName() {
      return this.order.provider.package.name;
    },
    credentialInfo() {
      let info = {};
      const wording = this.order.provider.package.isHost
        ? 'digunakan di'
        : 'di invite ke';
      if (this.order.provider.slug == 'disney-hotstar') {
        info = {
          data: this.order.profilePhone,
          tooltip: 'Nomor handphone yang digunakan untuk login Disney+ Hotstar',
        };
      } else if (
        this.providersRequireProfileInformation.includes(
          this.order.provider.slug
        )
      ) {
        info = {
          data: this.order.profileEmail,
          tooltip: `Email yang ${wording} grup ${this.order.provider.name}`,
        };
      }
      return info;
    },
    hasCredential() {
      return (
        (this.order.provider.slug == 'disney-hotstar' &&
          this.order.provider.package.isHost &&
          this.order.profilePhone) ||
        (this.providersRequireProfileInformation.includes(
          this.order.provider.slug
        ) &&
          this.order.provider.slug != 'disney-hotstar' &&
          this.order.profileEmail)
      );
    },
  },
  methods: {
    formatMoneyRupiah(num) {
      return currencyFormat(num);
    },
    onChecked(order) {
      if (!order.disable) {
        this.$emit('onChecked');
      }
    },
    changeDuration() {
      this.$emit('changeDuration');
    },
  },
};
</script>

<style scoped>
html {
  font-family: 'Config Rounded' !important;
}
</style>
