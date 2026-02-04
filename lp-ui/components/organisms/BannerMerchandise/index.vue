<template>
  <div
    class="flex px-4 py-3 items-center  bg-cover bg-center mb-[23px] rounded-[10px] bg-merch-mobile md:bg-merch-dekstop mt-[24px] lg:mt-0 cursor-pointer gap-6 justify-between"
    @click="merchandisePage"
  >
    <div class="flex gap-3">
      <img
        src="/images/merchandise/banner/bags.webp"
        alt=""
        class="w-[38px] h-[34px] lg:w-[50px] lg:h-[45px]"
      />
      <div
        class="font-semibold text-[14px] lg:text-[16px] leading-4 lg:leading-5 flex items-center text-[#474747]"
      >
        Dukung Kami Dengan Membeli Merchandise Resmi Seakun
      </div>
    </div>
      <img
        src="/images/merchandise/banner/chevron-up.svg"
        alt=""
        class=""
      />
  </div>
</template>
<script>
export default {
  components: {},
  methods: {
    merchandisePage(){
        this.$router.push('/merchandise')
    }
  },
};
</script>
<style  scoped>
.bg-merch-mobile {
  background-image: url('/images/merchandise/banner/bg-merch-mobile.webp');
}
.bg-merch-desktop {
  background-image: url('/images/merchandise/banner/bg-merch.webp');
}
</style>
