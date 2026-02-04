<template>
  <div
    v-if="isShowSeakunHelp"
    class="btn-float tn:bottom-[15px] xl:bottom-[30px]"
    :class="floatingPosition"
  >
    <div class="relative">
      <div
        role="button"
        @click="isShowSeakunHelp = !isShowSeakunHelp"
        :class="closeBtnPosition"
        class="tn:hidden absolute z-[810] bg-red-500 text-white w-6 h-6 rounded-full md:flex justify-center items-center"
      >
        <i class="fa-solid fa-times"></i>
      </div>
      <div
        role="button"
        :class="closeBtnPosition"
        @click="isShowSeakunHelp = !isShowSeakunHelp"
        class="absolute z-[810] bg-red-500 text-white w-4 h-4 rounded-full tn:flex justify-center items-center md:hidden"
      >
        <i class="fa-solid fa-times fa-xs"></i>
      </div>
      <div role="button" @click="$emit('click')">
        <img
          class="w-[130px] md:w-[170px] lg:w-[250px]"
          src="/images/seakun-help.webp"
          alt="seakun help"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
  // props: {
  //   position: {
  //     type: String,
  //     default: 'right',
  //   },
  // },
  data() {
    return {
      isShowSeakunHelp: true,
    };
  },
  computed: {
    ...mapGetters({
      getFlashSaleData: 'flashSale/getFlashSaleData',
    }),
    hasFlashSale() {
      if (this.getFlashSaleData) {
        return (
          (this.getFlashSaleData && this.getFlashSaleData?.isActive === 1) ||
          false
        );
      }
      return false;
    },
    position() {
      if (this.hasFlashSale) {
        return 'left';
      }
      return 'right';
    },
    floatingPosition() {
      if (this.position == 'left') {
        return 'left-[15px] xl:left-[30px]';
      }
      return 'right-[15px] xl:right-[30px]';
    },
    closeBtnPosition() {
      if (this.position == 'left') {
        return '-top-2 left-1 md:left-0';
      }
      return '-top-2 -right-1 md:-right-2';
    },
  },
};
</script>

<style>
.btn-float {
  position: fixed;
  z-index: 800 !important;
  filter: drop-shadow(15px 15px 12px rgba(83, 83, 83, 0.5));
}
</style>
