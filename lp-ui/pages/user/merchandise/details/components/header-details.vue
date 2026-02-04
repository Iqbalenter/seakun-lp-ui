<template>
  <div
    class="rounded-t-xl w-full h-11 sm:h-[60px] lg:h-[80px] bg-cover bg-center flex items-center"
    :style="`background-image: url('${srcImg}'); background-size: cover; background-position: center; background-repeat: no-repeat;`"
  >
    <div class="cursor-pointer -ml-4 hidden md:block" @click="$router.back()">
      <img src="/images/order-details/back.svg" alt="back" class="w-8 h-8" />
    </div>
  </div>
</template>

<script>
export default {
  computed: {
    srcImg() {
      const screenWidth = window.innerWidth;

      if (screenWidth >= 1024) {
        return `/images/order-details/banner/merchandise.webp`;
      } else
        return `/images/order-details/banner/mobile/merchandise.webp`;
    },
  },
  methods: {
    formatZap(input) {
      const match = input.match(/Series (\d+)K/i);
      if (match) {
        const formattedValue = match[1];
        return `zap-${formattedValue.toLowerCase()}k`;
      } else {
        return input;
      }
    },
  },
};
</script>
