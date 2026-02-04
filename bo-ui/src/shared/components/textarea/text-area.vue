<template>
  <div>
    <label :for="name">{{ label }}</label>
    <textarea
      v-model="currentValue"
      :value="value"
      :disabled="disabled"
      :name="name"
      :rows="rows"
      :type="type"
      :class="['form-control',{'is-invalid' : error}]"
      :placeholder="placeholder"
    />
    <small v-if="helper" class="form-text text-muted">{{ helper }}</small>
    <small v-if="error" class="text-danger">{{ error }}</small>
  </div>
</template>

<script>
export default {
  name: 'TextArea',
  props: {
    value: {
      type: [String, Number],
      default: ''
    },
    rows: {
      type: String,
      default: '3'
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
  }
}
</script>
