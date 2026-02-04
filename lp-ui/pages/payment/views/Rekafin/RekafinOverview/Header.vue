<template>
  <div>
    <div class="flex justify-between items-start">
      <h3
        class="text-sm md:text-base lg:text-[20px] font-semibold text-main tracking-[0%]"
      >
        Rekafin - Tool Catat Keuangan Berbasis AI di WhatsApp
      </h3>
      <Chevron
        v-if="showMore"
        class="rotate-180"
        @click="$emit('onClickChevron')"
      />
    </div>
    <div
      class="flex items-center gap-1 lg:gap-2 px-3 lg:px-4 py-[3px] lg:py-1 bg-primary text-white rounded-[30px] w-fit mt-1"
    >
      <p class="text-xs md:text-sm lg:text-[20px] font-semibold tracking-[0%]">
        Produk Original Seakun
      </p>
      <div>
        <img
          src="/images/payment/rekafin-overview/crown.svg"
          alt="crown"
          class="w-3 lg:w-4"
        />
      </div>
    </div>
  </div>
</template>

<script>
import Chevron from '~/components/icons/Chevron.vue';

export default {
  components: {
    Chevron,
  },
  props: {
    showMore: {
      type: Boolean,
      default: false,
    },
  },
};
</script>
