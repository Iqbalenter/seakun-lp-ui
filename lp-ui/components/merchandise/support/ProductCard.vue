<template>
  <div
    class="bg-white rounded-lg border border-[#DCE1E0] w-full cursor-pointer"
    @click="goToPDP"
  >
    <header
      class="w-full h-[160px] md:h-[165px] lg:h-[180px] bg-[#AFE8DC] rounded-t-lg"
    >
      <img
        :src="productImages.fileUrl"
        :alt="productImages.fileName"
        class="w-full object-contain h-full"
      />
    </header>
    <div class="pb-3 pt-2 px-2 md:px-3">
      <div class="min-h-10 lg:min-h-11">
        <p class="text-xs md:text-sm font-medium leading-5 md:leading-[22px]">
          {{ data.name }}
        </p>
      </div>

      <p class="text-primary mt-1 font-bold text-sm lg:text-base leading-7">
        {{ toRupiah(data.price) }}
      </p>
      <div
        class="flex items-center justify-between text-[#66738F] text-[10px] md:text-xs mt-1"
      >
        <section class="flex items-center gap-1">
          <img
            src="/images/merchandise/shipping-fast.svg"
            alt="car"
            class="w-[14px] md:w-[16px] lg:w-[18px]"
          />
          <p class="capitalize mt-0.5">Kota {{ data.location }}</p>
        </section>
        <p>{{ data.salesCount }} Terjual</p>
      </div>
    </div>
  </div>
</template>

<script>
import { toRupiah } from '~/helpers/utils';
export default {
  props: {
    data: {
      type: Object,
      default: () => {},
    },
  },
  computed: {
    productImages() {
      const { productImages } = this.data;
      if (productImages) {
        return productImages[0];
      }
      return '';
    },
  },
  methods: {
    toRupiah,
    goToPDP() {
      const { permalink } = this.data;
      if (permalink) {
        this.$router.push(`/merchandise/${permalink}`);
      }
    },
  },
};
</script>
