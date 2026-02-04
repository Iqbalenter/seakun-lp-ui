<template>
  <button type="button" :class="classBtn" v-bind="$props" @click="handleonClick">
    <div v-if="isLoading">
      <div>
        <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
        Loading...
      </div>
    </div>
    <div v-if="!isLoading">
      <slot />
    </div>
  </button>
</template>

<script>
export default {
  name: 'Button',
  props: {
    variant: {
      type: String,
      default: 'primary'
    },
    size: {
      type: String,
      default: null
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    addClass: {
      type: String,
      default: ''
    },
    version: {
      type: String,
      default: ''
    }
  },
  computed: {
    classBtn () {
      if (this.version === 'new') {
        const theme = this.variant === 'secondary' ? 'new__btn new__secondary' : 'new__btn new__primary'
        return `${theme} ${this.addClass}`
      }
      return `btn btn-${this.variant} ${this.size ? 'btn-' + this.size : ''} ${this.addClass}`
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
  .btn {
    border-radius: 8px;
    font-weight: bold;
    font-size: 16px;
  }
  .new__btn{
    min-width: 110px;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 10px;
    font-size: 16px;
    font-weight: 500px;
    line-height: 100%;
    letter-spacing: 0px;
    padding: 0px 16px;
  }
  .new__primary{
    background-color: #08A081;
    border: 1px solid #08A081;
    color: white;
  }
  .new__secondary{
    background-color: #ffff;
    border: 1px solid #08A081;
    color: #08A081;
  }
</style>
