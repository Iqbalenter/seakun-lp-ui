<template>
  <div :class="classContainer">
    <slot />
  </div>
</template>

<script>
export default {
  name: 'Column',
  props: {
    fluid: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      classContainer: `container${this.fluid ? '-fluid' : ''} text-black`
    }
  }
}
</script>

<style></style>
