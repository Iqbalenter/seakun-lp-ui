<template>
  <div class="input-group">
    <input
      v-model="currentValue"
      :disabled="disabled"
      :name="name"
      type="text"
      class="form-control input-style shadow-none"
      aria-label="Recipient's username"
      aria-describedby="button-addon2"
      :placeholder="placeholder"
      @keyup.enter="handleOnEnter"
    >
    <div v-if="!hideButton" class="input-group-append">
      <button id="button-addon2" class="btn btn-outline-primary shadow-none" type="button" @click="handleOnEnter">
        <img :src="require(`images/icon/search.svg`)" alt="#">
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'InputButton',
  props: {
    value: {
      type: [String, Number],
      default: ''
    },
    name: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: ''
    },
    initValue: {
      type: [String, Number],
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false
    },
    hideButton: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    currentValue: ''
  }),
  computed: {
    variantClass () {
      return this.variant
    }
  },
  watch: {
    currentValue (val) {
      this.$emit('input', val)
    },
    initValue (val) {
      this.currentValue = val
    }
  },
  created () {
    this.currentValue = this.value
  },
  methods: {
    handleOnEnter (e) {
      this.$emit('enterKey', e)
    }
  }
}
</script>

<style>
.input-style {
    padding: 24px 10px;
}
</style>
