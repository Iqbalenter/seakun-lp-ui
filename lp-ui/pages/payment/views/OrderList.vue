<template>
  <div>
    <ProductHighLightLoading v-if="isLoading" />
    <div v-else>
      <p
        class="text-sm md:text-[20px] font-semibold mt-[24px] md:mt-[28px] text-main"
      >
        Detail Pesanan
      </p>
      <p
        v-if="orderData.length > 1"
        class="text-base font-normal mt-2 text-main"
      >
        Sekali bayar untuk banyak pesanan. Pilih pesanan yang lain yang ingin
        kamu perpanjang masa berlangganannya.
        <span class="font-bold">Total bayar</span> adalah biaya total untuk
        semua pesanan yang <span class="font-bold">kamu pilih</span> untuk
        dibayar.
      </p>
      <div
        v-for="(order, index) in orderList"
        :key="index"
        class="lg:max-h-[600px] lg:overflow-y-scroll hide-scrollbar py-2"
      >
        <template v-if="order.provider.slug === 'sekurban'">
          <SekurbanOrderCard :sekurban="order" />
        </template>
        <template v-else-if="order.provider.slug === 'zap'">
          <ZapOrderCard :zap="order" />
        </template>
        <template v-else>
          <OrderCard
            :orderData="orderList"
            :order="order"
            :index="index"
            :checkedBox="true"
            :buttonChangeDuration="false"
            @changeDuration="$emit('changeDuration', order)"
            @onChecked="$emit('onChecked', order, index)"
          />
        </template>
      </div>
    </div>
  </div>
</template>
<script>
import ProductHighLightLoading from '~/components/mollecules/ProductHighlightLoading.vue';
import OrderCard from '~/components/mollecules/OrderCard.vue';
import SekurbanOrderCard from '~/components/mollecules/SekurbanOrderCard.vue';
import ZapOrderCard from '~/components/mollecules/ZapOrderCard.vue';

export default {
  name: 'OrderList',
  components: {
    ProductHighLightLoading,
    OrderCard,
    SekurbanOrderCard,
    ZapOrderCard,
  },
  props: {
    orderData: {
      type: Array,
      default: [],
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
    isOrderExtended: {
      type: Boolean,
      default: false,
    },
    changeDuration: Function,
  },
  computed: {
    orderList() {
      if (this.isOrderExtended) {
        return this.orderData.filter(
          (item) => item.provider.slug !== 'rekafin'
        );
      }
      return this.orderData;
    },
  },
};
</script>
