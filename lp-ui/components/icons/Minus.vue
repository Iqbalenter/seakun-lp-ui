<template>
  <svg
    width="16"
    height="17"
    viewBox="0 0 16 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    class="cursor-pointer"
    @click="$emit('click')"
  >
    <path
      d="M14 8.354C14 8.48661 13.9473 8.61379 13.8536 8.70756C13.7598 8.80133 13.6326 8.854 13.5 8.854H2.5C2.36739 8.854 2.24021 8.80133 2.14645 8.70756C2.05268 8.61379 2 8.48661 2 8.354C2 8.2214 2.05268 8.09422 2.14645 8.00045C2.24021 7.90668 2.36739 7.854 2.5 7.854H13.5C13.6326 7.854 13.7598 7.90668 13.8536 8.00045C13.9473 8.09422 14 8.2214 14 8.354Z"
      :fill="color"
    />
  </svg>
</template>

<script>
export default {
  props: {
    color: {
      type: String,
      default: '#0A0A0A',
    },
  },
};
</script>
