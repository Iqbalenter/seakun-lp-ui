<template>
  <div>
    <div
      v-for="(order, idx) in orderList"
      :key="idx"
      class="border-[1px] border-green-s p-3 bg-white mt-4 rounded-xl"
      :class="`${order.checked ? 'tn:border-primary' : 'tn:border-gray-400'}`"
    >
      <div class="flex justify-between items-center">
        <div class="flex space-x-4 items-center">
          <div class="max-w-[100px]">
            <img
              alt="image-product"
              :src="`/images/product/brand/rekafin-blue.png`"
            />
          </div>
        </div>
        <OrderLabel :text="order.orderNumber" addClass="text-xs" />
      </div>

      <div class="tn:my-2 md:my-3 border-b border-[#E5E5E5]" />
      <div class="flex flex-col w-full tn:mt-2">
        <div class="">
          <div class="flex justify-between flex-wrap items-center w-full">
            <div>
              <p class="tn:text-sm md:text-base font-semibold">
                {{ order.provider.package.name }}
              </p>
              <p
                v-if="order.provider.package.variant.duration === 12"
                class="tn:text-sm md:text-base font-normal mt-1 opacity-80"
              >
                {{
                  formatMoneyRupiah(order.provider.package.variant.grandTotal)
                }}
                / (1 Tahun)
              </p>
              <p
                v-else
                class="tn:text-sm md:text-base font-normal mt-1 opacity-80"
              >
                {{
                  formatMoneyRupiah(order.provider.package.variant.grandTotal)
                }}
                / ({{ order.provider.package.variant.duration }}
                Bulan)
              </p>
              <p
                v-if="order.expiredAt"
                class="tn:text-sm md:text-base font-normal opacity-80"
              >
                Expired:
                {{ moment.unix(order.expiredAt).format('DD MMM YYYY') }}
              </p>
            </div>
            <div
              class="w-[30px] h-[30px] lg:w-10 lg:h-10 flex items-center justify-center bg-[#A0A3BD26] rounded lg:rounded-[6px] cursor-pointer"
              @click="onClickDelete(order)"
            >
              <img src="/images/icon/trash.png" alt="delete" class="w-3" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <DeleteOrderModal
      :modalConfig="deleteModalConfig"
      @close="deleteModalConfig.show = false"
      @delete="deleteRekafinOrder"
    />
  </div>
</template>

<script>
import { currencyFormat } from '~/helpers/word-transformation.js';
import Button from '~/components/atoms/Button';
import OrderLabel from '~/components/atoms/OrderLabel';
import moment from 'moment';
import { providersRequireProfileInformation } from '~/constants/order';
import DeleteOrderModal from './DeleteOrderModal.vue';

export default {
  name: 'OrderCard',
  components: {
    Button,
    OrderLabel,
    DeleteOrderModal,
  },
  data() {
    return {
      moment,
      providersRequireProfileInformation,
      isShowTooltip: false,
      deleteModalConfig: {
        show: false,
        data: {},
      },
    };
  },
  props: {
    orderList: {
      type: Array,
      default: [],
    },
  },
  methods: {
    formatMoneyRupiah(num) {
      return currencyFormat(num);
    },
    onClickDelete(order) {
      this.deleteModalConfig = {
        show: true,
        data: order,
      };
    },
    deleteRekafinOrder(order) {
      this.deleteModalConfig.show = false;
      this.$emit('deleteRekafinOrder', order);
    },
  },
};
</script>

<style scoped>
html {
  font-family: 'Config Rounded' !important;
}
</style>
