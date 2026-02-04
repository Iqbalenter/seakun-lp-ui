<template>
  <div ref="dropdownRef" class="dropdown ">
    <div class="pointer" @click=" () => {isShowOptions = !isShowOptions}">
      <slot name="label" />
    </div>
    <ul v-if="isShowOptions" class="dropdown-menu show elevation-2 right">
      <li v-for="item in dropdownData" :key="item.name" class="dropdown-item" :class="`${item.isActive ? 'pointer' : 'text-muted bg-light'}`" @click="onClickOption(item)">
        {{ item.label }}
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  props: {
    dropdownData: {
      type: Array,
      default: () => ([{
        label: '',
        name: ''
      }])
    }
  },
  data: () => ({
    isShowOptions: false
  }),
  mounted () {
    document.addEventListener('mousedown', this.detectClickOutsideElement)
  },
  beforeUnmount () {
    document.removeEventListener('mousedown', this.detectClickOutsideElement)
  },
  methods: {
    onClickOption (item) {
      if (item && item.isActive) {
        this.$emit('onClickOption', item)
        this.isShowOptions = false
      }
    },
    detectClickOutsideElement (event) {
      if (!(this.$refs.dropdownRef && this.$refs.dropdownRef.contains(event.target))) { this.isShowOptions = false }
    }
  }
}
</script>

<style lang="scss"  scoped>
    .right {
        right: 0 !important;
        left: unset !important;
    }

</style>
