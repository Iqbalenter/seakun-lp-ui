<template>
  <label class="flex items-center cursor-pointer select-none">
    <input
      type="radio"
      class="hidden"
      :name="name"
      :value="value"
      :checked="modelValue === value"
      @change="onChange"
    />

    <img :src="iconSrc" alt="radio" class="mr-2" :class="iconSize" />

    <span class="text-sm md:text-base text-main leading-[100%]">
      {{ label }}
    </span>
  </label>
</template>

<script>
export default {
  name: 'BaseRadio',

  model: {
    prop: 'modelValue',
    event: 'input',
  },

  props: {
    modelValue: {
      type: [String, Number, Boolean],
      required: true,
    },
    value: {
      type: [String, Number, Boolean],
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      default: '',
    },
  },

  computed: {
    isChecked() {
      return this.modelValue === this.value;
    },
    iconSrc() {
      return this.isChecked
        ? '/images/icon/radio-checked.svg'
        : '/images/icon/radio.svg';
    },
    iconSize() {
      return 'w-4 h-4 md:w-[18px] md:h-[18px]';
    },
  },

  methods: {
    onChange() {
      this.$emit('input', this.value);
    },
  },
};
</script>
