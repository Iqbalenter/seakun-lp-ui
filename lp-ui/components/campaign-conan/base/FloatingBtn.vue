<template>
  <div
    v-if="isShowFloatingBtn"
    class="btn-float bottom-[10px] xl:bottom-[20px] right-[15px] xl:right-[30px]"
  >
    <div class="relative">
      <img
        src="/images/campaign/landing-page/floating.webp"
        alt="floating"
        class="w-[100px] md:w-[120px] lg:w-[160px] cursor-pointer"
        @click="$router.push('Anniv5eakun')"
      />
      <div
        role="button"
        @click="isShowFloatingBtn = !isShowFloatingBtn"
        class="tn:hidden absolute z-[810] bg-red-500 text-white w-6 h-6 rounded-full md:flex justify-center items-center -top-1 -right-1 md:-right-0"
      >
        <i class="fa-solid fa-times"></i>
      </div>
      <div
        role="button"
        @click="isShowFloatingBtn = !isShowFloatingBtn"
        class="absolute z-[810] bg-red-500 text-white w-4 h-4 rounded-full tn:flex justify-center items-center md:hidden -top-1 -right-1"
      >
        <i class="fa-solid fa-times fa-xs"></i>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      isShowFloatingBtn: true,
      isMute: false,
    };
  },
};
</script>
