<template>
  <span :class="['shimmer',size]" />
</template>

<script>
export default {
  name: 'Shimmer',
  props: {
    size: {
      type: String,
      default: ''
    }
  }
}
</script>

<style>

</style>
