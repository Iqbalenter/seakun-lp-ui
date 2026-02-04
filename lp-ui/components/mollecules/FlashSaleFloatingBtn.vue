<template>
  <div
    v-if="isShowFlashSalePopUp && floatImg"
    class="btn-float tn:bottom-[10px] xl:bottom-[20px]"
    :class="floatingPosition"
  >
    <div class="relative">
      <div
        role="button"
        @click="isShowFlashSalePopUp = !isShowFlashSalePopUp"
        :class="closeBtnPosition"
        class="tn:hidden absolute z-[810] bg-red-500 text-white w-6 h-6 rounded-full md:flex justify-center items-center"
      >
        <i class="fa-solid fa-times"></i>
      </div>
      <div
        role="button"
        :class="closeBtnPosition"
        @click="isShowFlashSalePopUp = !isShowFlashSalePopUp"
        class="absolute z-[810] bg-red-500 text-white w-4 h-4 rounded-full tn:flex justify-center items-center md:hidden"
      >
        <i class="fa-solid fa-times fa-xs"></i>
      </div>
      <div role="button" @click="$router.push('/flash-sale')">
        <img
          class="w-[90px] md:w-[110px] lg:w-[172px] xl:w-[192px]"
          :src="floatImg"
          alt="flash-sale"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions, mapMutations } from 'vuex';
export default {
  props: {
    position: {
      type: String,
      default: 'right',
    },
  },
  data() {
    return {
      isShowFlashSalePopUp: true,
      isLoading: true,
    };
  },
  computed: {
    ...mapGetters({
      getFlashSaleData: 'flashSale/getFlashSaleData',
      getFloatingBtn: 'flashSale/getFloatingBtn',
    }),
    floatingPosition() {
      if (this.position == 'left') {
        return 'left-[30px] xl:left-[30px]';
      }
      return 'right-[25px] md:right-[35px] xl:right-[30px]';
    },
    closeBtnPosition() {
      if (this.position == 'left') {
        return '-top-2 left-1 md:left-0';
      }
      return 'top-0 -right-4 md:-right-5';
    },
    isActive() {
      return this.getFlashSaleData?.isActive === 1 || false;
    },
    floatImg() {
      return this.getFloatingBtn?.mobileImage || '';
    },
  },
  watch: {
    isActive(val) {
      if (val) {
        this.getBannerData();
      }
    },
  },
  methods: {
    ...mapActions({
      getFlashSaleBanner: 'flashSale/getFlashSaleBanner',
    }),
    ...mapMutations({
      SET_FLOATING_BUTTON: 'flashSale/SET_FLOATING_BUTTON',
    }),
    async getBannerData() {
      try {
        this.isLoading = true;
        const uid = this.getFlashSaleData?.uid;
        const params = {
          flashSaleUid: uid,
          type: 'float_btn',
          page: 1,
          limit: 10,
        };
        const res = await this.getFlashSaleBanner(params);

        const data = res?.data?.data;
        if (data) {
          this.SET_FLOATING_BUTTON(data[0]);
        }
      } catch (error) {
        console.error({ error });
      } finally {
        this.isLoading = false;
      }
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
