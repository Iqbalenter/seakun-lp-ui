<template>
  <div
    class="w-[22px] lg:w-6 h-[22px] lg:h-6 min-w-[22px] min-h-[22px] lg:min-w-6 lg:min-h-6 rounded-full bg-[#C65D1F] flex justify-center items-center"
  >
    <p class="text-center text-white font-bold text-sm">{{ number }}</p>
  </div>
</template>

<script>
export default {
  props: {
    number: {
      type: String | Number,
      default: 0,
    },
  },
};
</script>
