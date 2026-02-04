<template>
  <div class="togle">
    <label>
      <input
        v-model="currentValue"
        type="checkbox"
        :true-value="trueValue"
        :false-value="falseValue"
        :disabled="disabled"
        :name="name"
      >
      {{ label }}
    </label>
  </div>
</template>

<script>
export default {
  name: 'Input',
  props: {
    name: { type: String, default: '' },
    value: { type: Number, default: 1 },
    trueValue: { type: Number, default: 1 },
    falseValue: { type: Number, default: 0 },
    label: { type: String, default: '' },
    disabled: Boolean
  },
  data () {
    return {
      currentValue: this.value
    }
  },
  watch: {
    currentValue (val) {
      this.$emit('input', val)
      this.$emit('change', val)
    },
    value (val) {
      this.currentValue = val
    }
  }
}
</script>

<style lang="scss" scoped>

.togle {
  input[type="checkbox"] {
  display: inline-block;
  appearance: none;
  position: relative;
  color: inherit;
  background: rgba(#000, .1);
  padding: 1em 2em;
  border-radius: 1em;
  font-size: .8em;
  font-family: inherit;
  cursor: pointer;
  outline: 0;
  vertical-align: middle;
  margin: -.5em 0;
  will-change: transform, background;
  transition: background .3s ease-out, transform .2s ease-out;

  &:disabled {
    cursor: not-allowed;
  }

  &:active {
    transform: scale(.9);
  }

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-100%, -50%) scale(.8);
    background: white;
    padding: 1em;
    border-radius: 1em;
    transition: transform .3s ease-out;
  }

  &:checked {
   background :  #86D0C1;

   &:disabled {
    background: #bdddd7;
  }

    &::before {
      transform: translate(0%, -50%) scale(.8);
    }
  }
  }

}

</style>
