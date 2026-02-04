<template>
  <div>
    <div class="relative" :class="{ 'opacity-80': !product.isActive }">
      <img
        :src="`/images/product/on-demand/${product.slug}.webp`"
        :alt="product.slug"
        class="h-[63px] md:h-[70px] lg:h-[82px] mx-auto"
      />

      <div class="text-primary text-center mt-[9px] mb-3 md:mt-3 md:mb-4">
        <p class="font-bold text-[13px] md:text-sm lg:text-base xl:text-lg">
          {{ product.name }}
        </p>
        <p class="font-light text-[11px] md:text-[12.5px] lg:text-sm">
          {{ product.desc }}
        </p>
      </div>
      <Button
        variant="primary"
        :label="product.isActive ? 'Pesan' : 'Segera hadir'"
        class="w-full !h-7 md:!h-8 lg:!mh-9 !font-bold !text-[13px] md:!text-sm lg:!text-base !rounded-[4.5px] md:!rounded-[5px] lg:!rounded-[6px] !leading-[18px] md:!leading-6"
        :disabled="!product.isActive"
        @click="$emit('on-click-product', product)"
      />
      <div
        v-if="checkIsNewProduct(product.createdAt)"
        class="absolute tn:left-2 tn:bottom-2 md:left-3 md:bottom-3 px-3 py-1 text-center rounded-full bg-yellow-400"
      >
        <p class="tn:text-xs md:text-base lg:text-base text-black font-bold">
          Baru
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import Button from '~/components/atoms/Button.vue';
import Label from '~/components/atoms/Label.vue';
import moment from 'moment';

export default {
  components: {
    Button,
    Label,
  },
  data: () => ({
    moment,
  }),
  props: {
    product: {
      type: Object,
      default: {},
    },
    theme: {
      type: String,
      default: 'light',
    },
  },
  methods: {
    checkIsNewProduct(createdDate) {
      const crateDateFormat = moment.unix(createdDate);
      const differentMonth = moment(moment()).diff(
        moment(crateDateFormat),
        'months',
        true
      );
      return differentMonth < 1;
    },
  },
};
</script>

<style scoped></style>
