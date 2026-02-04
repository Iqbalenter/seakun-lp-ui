<template>
  <div>
    <label :for="name">{{ label }}</label>
    <div class="form-group has-search">
      <span class="fa fa-search input-feedback">
        <img :src="require(`images/icon/search.svg`)" alt="#">
      </span>
      <input
        v-model="currentValue"
        :value="value"
        :disabled="disabled"
        :name="name"
        :type="type"
        :class="[`form-control search ${addClass} ${variantClass}`, { 'is-invalid': error }]"
        :placeholder="placeholder"
        @keyup.enter="handleOnEnter"
      >
      <small v-if="helper" class="form-text text-muted">{{ helper }}</small>
      <span class="error invalid-feedback">{{ error }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Input',
  props: {
    value: {
      type: [String, Number],
      default: ''
    },
    addClass: {
      type: String,
      default: ''
    },
    variant: {
      type: String,
      default: 'borderless'
    },
    name: {
      type: String,
      default: ''
    },
    label: {
      type: String,
      default: ''
    },
    helper: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: ''
    },
    type: {
      type: String,
      default: ''
    },
    error: {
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
      // allows us to use v-model on our input.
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

<style scoped>
.search {
  border-radius: 8px;
  height: 50px;
}
.borderless {
  border: none !important;
}
.border {
  border: 2px solid #86d0c1 !important;
}
.has-search .form-control {
  padding-left: 2.75rem !important;
}
.has-search .input-feedback {
  position: absolute;
  z-index: 2;
  top: 1.75rem;
  left: 1.3rem;
  display: block;
  width: 2.375rem;
  height: 2.375rem;
  line-height: 2.375rem;
  text-align: center;
  pointer-events: none;
  color: #aaa;
}
</style>
