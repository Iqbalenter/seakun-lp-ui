<template>
  <div :class="[isOpen ? 'rotate-180' :'rotate-0']" @click="$emit('click')">
    <svg :width="width" :height="height" :viewBox="`0 0 ${width} ${height}`" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M1.415 0.585L0 2L6 8L12 2L10.585 0.585L6 5.17L1.415 0.585Z" :fill="color" />
    </svg>
  </div>
</template>

<script>
export default {
  props: {
    color: {
      type: String,
      default: '#66738F'
    },
    width: {
      type: String,
      default: '12'
    },
    height: {
      type: String,
      default: '8'
    },
    isOpen: {
      type: Boolean,
      default: false
    }
  }
}
</script>
<style scoped>
.rotate-180{
    transform: rotate(-180deg);
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
}
.rotate-0{
    transform: rotate(0deg);
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
}
</style>
