<template>
  <div :class="classBtn" v-bind="$props" @click="handleonClick">
    {{ text }}
  </div>
</template>

<script>
export default {
  name: 'Label',
  props: {
    variant: {
      type: String,
      default: 'primary'
    },
    size: {
      type: String,
      default: null
    },
    text: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      classBtn: `labels  pl-2 pr-2 pt-1 pb-1  bg-${this.variant} ${this.size ? 'btn-' + this.size : ''}`
    }
  },
  methods: {
    handleonClick (e) {
      if (!this.isLoading) {
        this.$emit('click', e)
      }
    }
  }

}
</script>

<style lang="scss" scoped>
    .labels{
        border-radius: 8px;
        font-size: 12px;
        font-weight: bold;
        &.bg-primary {
          color: #FFFFFF !important;
        }

        &.bg-white{
          background: #FFFFFF;
          color: #000000;
        }
        &.bg-warning {
          background-color: #FFF8EC !important;
          color: #FFC801
        }
         &.bg-danger-light {
          background-color: #FFEADB!important;
          color: #FF6C01
        }
         &.bg-danger {
          background-color: #FFF2F2!important;
          color: #BA0000
        }
    }
</style>
