<template>
  <div
    @click="$emit('click')"
    class="cursor-pointer transition-all ease-in-out duration-300"
    :class="[rotate ? 'rotate-180' : 'rotate-0']"
  >
    <svg
      :width="size"
      :height="size"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.91699 4.66667L7.00033 8.75L11.0837 4.66667"
        :stroke="color"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </div>
</template>

<script>
export default {
  props: {
    color: {
      type: String,
      default: '#2D2D2D',
    },
    size: {
      type: String,
      default: '18',
    },
    rotate: {
      type: Boolean,
      default: false,
    },
  },
};
</script>
