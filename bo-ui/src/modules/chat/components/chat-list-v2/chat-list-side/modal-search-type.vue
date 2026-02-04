<template>
  <div v-if="item">
    <p class="type__list" :class="{'item__selected': item.value === selected}" @click="$emit('onSelectType',item)">
      {{ item.name }}
    </p>
  </div>
</template>

<script>
export default {
  props: {
    item: {
      type: Object,
      default: () => {}
    },
    selected: {
      type: String,
      default: ''
    }
  }
}
</script>

<style lang="scss" scoped>
*{
    padding: 0;
    margin: 0;
}
.type__list{
    font-size: 14px;
    color: #66738F;
    min-width: 194px;
    padding: 11px 16px;
    cursor: pointer;
}
.type__list:hover{
    color:#08A081;
    background-color: #DAF0EB;
}
.item__selected{
  color: #08A081;
  font-weight: 600;
}
</style>
