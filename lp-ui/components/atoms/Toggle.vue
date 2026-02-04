<template>
  <div class="flex items-center gap-2">
    <div
      @click="onClick"
      class="relative w-[26px] h-4 md:w-8 md:h-5 rounded-full cursor-pointer transition-colors duration-300"
      :class="isChecked ? 'bg-primary' : 'bg-[#C8CED6]'"
    >
      <div
        class="absolute top-0.5 left-0.5 w-3 h-3 md:w-[15px] md:h-[15px] bg-white rounded-full shadow-md transform transition-transform duration-300"
        :class="isChecked ? 'translate-x-[90%]' : 'translate-x-0'"
      ></div>
    </div>
    <p v-if="label" class="text-sm lg:text-base leading-[100%] tracking-[0%]">
      {{ label }}
    </p>
  </div>
</template>

<script>
export default {
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    label: {
      type: String,
      default: false,
    },
  },
  data() {
    return {
      isChecked: this.value,
    };
  },
  methods: {
    onClick() {
      this.isChecked = !this.isChecked;
      this.$emit('input', this.isChecked);
    },
  },
};
</script>
