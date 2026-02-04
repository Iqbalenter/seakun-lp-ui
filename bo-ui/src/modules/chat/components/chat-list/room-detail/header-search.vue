<template>
  <div>
    <label :for="name">{{ label }}</label>
    <div class="form-group has-search">
      <span class="fa fa-search input-feedback">
        <img class="bg-new" :src="require(`images/icon/search-black.svg`)" alt="#">
      </span>
      <input
        v-model="currentValue"
        :value="value"
        :disabled="disabled"
        :name="name"
        :type="type"
        :class="['form-control shadow-sm', { 'is-invalid': error }]"
        :placeholder="placeholder"
        @keyup.enter="handleOnEnter"
      >
      <span class="clear-button">
        <div class="border-left mt-2">
          <font-awesome-icon :icon="['fas', 'times']" class="bg-new mt-2" role="button" />
        </div>
      </span>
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
  },
  methods: {
    handleOnEnter (e) {
      this.$emit('enterKey', e)
    }
  }
}
</script>

  <style scoped>
  input {
    border-radius: 14px;
    height: 50px;
    border: none !important;
  }
  .has-search .form-control {
    padding-left: 3.5rem !important;
  }
  .has-search .input-feedback {
    position: absolute;
    z-index: 2;
    top: 4.5rem;
    left: 3.8rem;
    display: block;
    width: 3.75rem;
    height: 3.75rem;
    line-height: 3.75rem;
    text-align: center;
    pointer-events: none;
    color: #aaa;
  }
  .bg-new {
    width: 20px !important;
    height: 20px !important;
  }
  .clear-button {
    position: absolute;
    z-index: 4;
    top: 4.9rem;
    right: 4.25rem;
    display: block;
    width: 3.75rem;
    height: 2.25rem;
    line-height: 2.25rem;
    text-align: center;
    color: #aaa;
  }
  </style>
