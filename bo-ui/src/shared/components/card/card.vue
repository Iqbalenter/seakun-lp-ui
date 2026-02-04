<template>
  <div class="card" v-on="$listeners">
    <div v-if="$slots['card-header']" class="card-header">
      <slot name="card-header" />
    </div>
    <div v-if="$slots['card-body']" class="card-body">
      <slot name="card-body" />
    </div>
    <div v-else class="card-body">
      <slot />
    </div>
    <div v-if="$slots['card-footer']" class="card-footer">
      <slot name="card-footer" />
    </div>
    <div />
  </div>
</template>

<script>
export default {
  name: 'Card'
}
</script>

<style>
.card {
  overflow: hidden;
}
.card-footer {
  background-color: white !important;
}
</style>
