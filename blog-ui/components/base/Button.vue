<script lang="ts" setup>
const props = defineProps({
  theme: { type: String },
  isLoading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  addClass: { type: String },
});

const emit = defineEmits(["click"]);

const theme = computed(() => {
  if (props.theme === "primary") {
    return "bg-primary text-white border-primary";
  }
});

const opacityStyle = computed(() => {
  if (props.isLoading || props.disabled) {
    return "opacity-70";
  }
});
</script>

<template>
  <button
    :class="[theme, opacityStyle, addClass]"
    :disabled="isLoading || disabled"
    class="flex justify-center items-center min-w-[170px] min-h-[47px] rounded-lg border"
    @click="emit('click')"
  >
    <div v-if="isLoading" class="flex items-center gap-1">
      <ISpinner class="text-xl animate-spin mt-0.5" />
      <p class="font-semibold text-white">Loading...</p>
    </div>
    <slot v-else />
  </button>
</template>
