<template>
  <label class="base-radio">
    <input
      type="radio"
      class="base-radio__input"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      @change="onChange"
    >

    <img
      :src="iconSrc"
      alt="radio"
      class="base-radio__icon"
    >

    <span class="base-radio__label">
      {{ label }}
    </span>
  </label>
</template>

<script>
export default {
  name: 'Radio',

  model: {
    prop: 'modelValue',
    event: 'input'
  },

  props: {
    modelValue: {
      type: null,
      required: true
    },
    value: {
      type: null,
      required: true,
      default: null
    },
    label: {
      type: String,
      required: true
    },
    name: {
      type: String,
      default: ''
    }
  },

  computed: {
    isChecked () {
      return this.modelValue === this.value
    },
    iconSrc () {
      return this.isChecked
        ? '/images/atoms/radio-checked.svg'
        : '/images/atoms/radio.svg'
    }
  },

  methods: {
    onChange () {
      this.$emit('input', this.value)
    }
  }
}
</script>

<style scoped>

.base-radio,
.base-radio * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.base-radio {
  display: flex;
  align-items: center;
  width: 100%;
  cursor: pointer;
  user-select: none;
  line-height: 1;
}

.base-radio__input {
  display: none;
}

.base-radio__icon {
  width: 16px;
  height: 16px;
  margin-right: 8px;
  flex-shrink: 0;
}

@media (min-width: 768px) {
  .base-radio__icon {
    width: 18px;
    height: 18px;
  }
}

.base-radio__label {
  font-size: 14px;
  line-height: 1;
    color:#2d2d2d
}

@media (min-width: 768px) {
  .base-radio__label {
    font-size: 16px;
  }
}
</style>
