<template>
  <div class="text-sm" :class="{ 'opacity-50': disabled }">
    <input
      v-bind="$attrs"
      :disabled="disabled"
      type="text"
      :placeholder="placeholder"
      :class="addClass"
      class="focus:outline-none text-white placeholder:text-white border-none bg-[#FFFFFF57] rounded-[6px] leading-[165%] py-[10px] px-5 w-full md:min-w-[300px] xl:min-w-[350px]"
      :value="value"
      @input="$emit('input', $event.target.value)"
    />
  </div>
</template>

<script>
export default {
  props: {
    placeholder: {
      type: String,
      default: 'Type here..',
    },
    addClass: {
      type: String,
      default: '',
    },
    value: {
      type: String,
      default: '',
    },
    disabled: {
      type: Boolean,
      default: false,
    },
  },
};
</script>
