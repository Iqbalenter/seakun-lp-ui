<template>
  <label class="checkbox-wrapper">

    <input
      :checked="currentValue === trueValue"
      type="checkbox"
      :true-value="trueValue"
      :false-value="falseValue"
      :name="name"
      :disabled="disabled"
      class="checkbox-hidden"
      @change="onChange"
    >

    <img
      v-if="currentValue === trueValue"
      :src="require('images/icon/checkbox-checked.svg')"
      class="checkbox-img"
      alt="checked"
    >

    <img
      v-else
      :src="require('images/icon/checkbox-unchecked.svg')"
      class="checkbox-img"
      alt="unchecked"
    >

    <span class="checkbox-label">{{ label }}</span>
  </label>
</template>

<script>
export default {
  name: 'CheckBox',
  props: {
    name: { type: String, default: '' },
    value: { type: Number, default: 0 },
    trueValue: { type: Number, default: 1 },
    falseValue: { type: Number, default: 0 },
    label: { type: String, default: '' },
    disabled: { type: Boolean, default: false }
  },
  data () {
    return {
      currentValue: this.value
    }
  },
  watch: {
    value (val) {
      this.currentValue = val
    }
  },
  methods: {
    onChange (e) {
      const val = e.target.checked ? this.trueValue : this.falseValue
      this.currentValue = val
      this.$emit('input', val)
    }
  }
}
</script>

<style scoped>
.checkbox-wrapper {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.checkbox-hidden {
  position: absolute;
  opacity: 0;

}

.checkbox-img {
  width: 16px;
  height: 16px;
  margin-right: 8px;
  user-select: none;
}

.checkbox-label {
  user-select: none;
}
.cursort-not-allowed{
  cursor: not-allowed;
}
</style>
