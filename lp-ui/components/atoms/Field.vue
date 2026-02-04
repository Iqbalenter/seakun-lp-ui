<template>
  <div>
    <ValidationProvider
      :rules="rules"
      v-slot="{ errors }"
      :name="$attrs['data-vv-as'] || name"
    >
      <div class="flex flex-col text-sm">
        <!-- Label -->
        <label v-if="label" class="mb-1 font-medium text-gray-700 text-sm">
          {{ label }}
        </label>

        <!-- Input -->
        <div class="relative">
          <input
            v-bind="$attrs"
            v-model="localValue"
            :placeholder="placeholder"
            :class="[
              'border rounded-[6px] px-3 py-[10px] outline-none transition focus:outline-none w-full',
              errors.length ? 'border-red-500 ' : 'border-[#A0A3BD4D]',
              icon ? '!pr-7' : '',
            ]"
          />
          <div
            v-if="icon"
            class="absolute top-1/2 -translate-y-1/2 right-[11px] cursor-pointer"
            @click="$emit('onClickIcon')"
          >
            <img :src="icon" alt="icon" :class="iconClass" />
          </div>
        </div>

        <!-- Error -->
        <p v-if="errors[0]" class="text-xs text-red-500 mt-1">
          {{ errors[0] }}
        </p>
      </div>
    </ValidationProvider>
  </div>
</template>

<script>
export default {
  name: 'BaseInput',
  props: {
    value: {
      type: String,
      default: '',
    },
    label: {
      type: String,
      default: '',
    },
    rules: {
      type: [String, Object],
      default: '',
    },
    name: {
      type: String,
      default: 'Field',
    },
    placeholder: {
      type: String,
      default: 'placeholder',
    },
    icon: {
      type: String,
      default: '',
    },
    iconClass: {
      type: String,
      default: 'w-4 h-4',
    },
  },
  computed: {
    localValue: {
      get() {
        return this.value;
      },
      set(val) {
        this.$emit('input', val);
      },
    },
  },
};
</script>
