<template>
  <div class="dropdown">
    <button class="btn btn-primary dropdown-toggle" type="button" data-toggle="dropdown" aria-expanded="false">
      {{ label }}
    </button>
    <div class="dropdown-menu dropdown-menu-right">
      <p
        v-for="(item, id) in options"
        :key="id"
        role="button"
        class="dropdown-item m-0"
        :class="{disabled : item.disabled}"
        :disabled="item.disabled"
        @click="$emit('onClickOption', item.value)"
      >
        {{ item.text }}
      </p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    label: {
      type: String,
      default: ''
    },
    options: {
      type: Array,
      default: () => []
    }
  }

}
</script>

<style>

</style>
