<script setup>
import { ref, onMounted, nextTick } from "vue";
import Adsense from "./";
const isOpen = ref(false);

const openModal = () => {
  setTimeout(() => {
    isOpen.value = true;
    const observer = new MutationObserver(() => {});

    observer.observe(document.body, { childList: true, subtree: true });
  }, 200);
};

const closeModal = () => {
  isOpen.value = false;
};

onMounted(() => {
  openModal();
});
</script>

<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
    >
      <div class="relative bg-white p-6 rounded-lg shadow-lg w-96 h-3/4">
        <button
          @click="closeModal"
          class="absolute top-2 right-2 p-1 rounded-full text-gray-500 hover:text-gray-700"
        >
          ✖
        </button>

        <h2 class="text-lg font-semibold mb-4 text-left">Iklan</h2>
        <Adsense styleAds=" modal-adsbygoogle" slodAds="3686357937" />
      </div>
    </div>
  </Teleport>
</template>
