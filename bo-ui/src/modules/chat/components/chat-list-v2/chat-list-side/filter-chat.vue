<template>
  <div class="main__filter">
    halo Bro
  </div>
</template>

<script>
export default {
  data () {
    return {
      filterOption: [
        {
          name: 'Read Only'
        },
        {
          name: 'Filter 2'
        },
        {
          name: 'Filter 3'
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.main__filter{
    position: absolute;
    top: 100%;
    right: 0;
    left: 0%;
    background-color: #ffff;
}
</style>
