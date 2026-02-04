<script setup lang="ts">
import { ref } from "vue";
import AlertSuccess from "../Icons/AlertSuccess.vue";
import AlertError from "../Icons/AlertError.vue";

const visible = ref(false);
const message = ref("");
const type = ref("");

const isErrorToast = computed(() => {
  return type.value !== "success";
});
const borderStyle = computed(() => {
  if (isErrorToast.value) {
    return "border-l-[#FF3838]";
  }
  return "border-l-[#00BA88]";
});
const colorStyle = computed(() => {
  if (isErrorToast.value) {
    return "text-[#FF3838]";
  }
  return "text-[#00BA88]";
});

const toastIcon = computed(() => {
  const icon = isErrorToast.value ? AlertError : AlertSuccess;
  return icon;
});

function showToast(data: { message: string; type: "success" | "error" }) {
  message.value = data.message;
  type.value = data.type;
  visible.value = true;
  setTimeout(() => hideToast(), 3000);
}

function hideToast() {
  visible.value = false;
}

defineExpose({ showToast });
</script>

<template>
  <div
    class="bg-white min-w-[350px] lg:min-w-[550px] fixed top-5 flex items-center justify-between rounded p-4 md:p-5 z-[9999] border-l-[5px] text-dark transition-all ease-in-out duration-700"
    :class="[borderStyle, !visible ? '-right-[800%]' : 'right-3 md:right-5']"
    style="box-shadow: 10px 0px 24px rgba(102, 115, 143, 0.2)"
  >
    <div
      class="flex items-center gap-3 md:gap-4 lg:gap-5 text-xs md:text-sm lg:text-base"
    >
      <component :is="toastIcon" />
      <section class="space-y-1 md:space-y-2">
        <p class="font-bold capitalize" :class="colorStyle">
          {{ type }}
        </p>
        <p class="max-w-[370px] md:max-w-[450px] lg:max-w-[650px]">
          {{ message }}
        </p>
      </section>
    </div>
    <div
      class="bg-[#F9F2F2] rounded-full w-5 h-5 md:w-6 md:h-6 flex items-center justify-center cursor-pointer"
      @click="hideToast"
    >
      <ICloseBold class="text-black text-sm md:text-lg p-1" />
    </div>
  </div>
</template>
