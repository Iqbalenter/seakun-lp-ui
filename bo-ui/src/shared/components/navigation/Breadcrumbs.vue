<template>
  <div class="breadcrumbs-wrapper">
    <div v-for="(item, index) in menus" :key="index" class="menu-item" @click="goTo(item)">
      <p :class="{'active-item':index === menus.length - 1}">
        {{ item.label }}
      </p>
      <img v-if="index !== menus.length - 1" src="/images/atoms/chevron-down.svg" alt="chevron" class="chevron-icon">
    </div>
  </div>
</template>

<script>
export default {
  props: {
    menus: { type: Array, default: () => [] }
  },
  methods: {
    goTo ({ to }) {
      if (!to) {
        return
      }
      this.$router.push(to)
    }
  }
}
</script>

<style scoped>
*{
    margin: 0px;
    padding:0px
}
.breadcrumbs-wrapper{
    display: flex;
    align-items: center;
    gap: 4px;
}
.chevron-icon{
    rotate: 270deg;
    height: 15px;
}
.menu-item{
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 16px;
    letter-spacing: 0px;
    color: #66738F;
    cursor: pointer;
}
.active-item{
    color: #08A081;
    cursor: default;
}

</style>
