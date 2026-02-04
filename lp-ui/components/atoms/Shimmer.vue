<template>
  <div
    class="shimmer"
    :style="{
      '--w': width,
      '--w-md': widthMd || width,
      '--w-lg': widthLg || widthMd || width,

      '--h': height,
      '--h-md': heightMd || height,
      '--h-lg': heightLg || heightMd || height,

      borderRadius: radius,
    }"
  ></div>
</template>

<script>
export default {
  name: 'Shimmer',
  props: {
    width: { default: '100%' },
    widthMd: { default: null },
    widthLg: { default: null },

    height: { default: '20px' },
    heightMd: { default: null },
    heightLg: { default: null },

    radius: { default: '4px' },
  },
};
</script>

<style scoped>
.shimmer {
  width: var(--w);
  height: var(--h);
}

@media (min-width: 768px) {
  .shimmer {
    width: var(--w-md);
    height: var(--h-md);
  }
}

@media (min-width: 1024px) {
  .shimmer {
    width: var(--w-lg);
    height: var(--h-lg);
  }
}

@keyframes placeholderShimmer {
  0% {
    background-position: -800px 0;
  }
  100% {
    background-position: 800px 0;
  }
}

.shimmer {
  background: #f2f1ef
    linear-gradient(
      to right,
      #f2f1ef 0%,
      #d2d7d3 20%,
      #f2f1ef 40%,
      #f2f1ef 100%
    )
    no-repeat;
  background-size: 800px 800px;
  display: inline-block;
  position: relative;
  animation: placeholderShimmer 1s infinite linear forwards;
}
</style>
