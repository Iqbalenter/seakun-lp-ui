<template>
  <div
    :class="`inline px-2 py-1 ${labelType} ${titleSize} rounded-[20px] font-medium`"
  >
    {{ title }}
  </div>
</template>

<script setup>
const { title, size, type } = defineProps({
  title: {
    type: String,
  },
  size: {
    type: String,
    default: "small",
  },
  type: {
    type: String,
    default: "light",
  },
});

const titleSize = computed(() => {
  return size === "small"
    ? "text-[10px] md:text-[12px]"
    : "text-[12px] md:text-[14px]";
});

const labelType = computed(() => {
  return type === "light"
    ? "bg-primary/20 text-primary"
    : "bg-primary/50 text-white";
});
</script>

<style scoped></style>
