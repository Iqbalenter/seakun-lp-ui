<template>
  <div class="container mt-3">
    <div v-if="isLoading" class="grid grid-cols-2 gap-2 md:grid-cols-4">
      <div
        class="col-span-2 row-span-2 h-[248px] w-full animate-pulse rounded-[6px] bg-slate-200 md:h-full"
      ></div>
      <div
        class="h-[130px] w-full animate-pulse rounded-[6px] bg-slate-200 md:h-[180px]"
      ></div>
      <div
        class="h-[130px] w-full animate-pulse rounded-[6px] bg-slate-200 md:h-[180px]"
      ></div>
      <div
        class="h-[130px] w-full animate-pulse rounded-[6px] bg-slate-200 md:h-[180px]"
      ></div>
      <div
        class="h-[130px] w-full animate-pulse rounded-[6px] bg-slate-200 md:h-[180px]"
      ></div>
    </div>
    <div v-else class="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
      <div
        v-for="(article, id) in articles.data"
        :key="id"
        :class="`${
          id == 0
            ? 'relative col-span-2 row-span-2 h-[240px] w-full md:h-full lg:h-[400px] '
            : 'relative h-[124px] max-h-[124px] md:h-[248px] lg:max-h-full lg:h-full'
        }`"
      >
        <!-- Card -->
        <Card
          show-label
          :article="article"
          label-type="dark"
          :size="id == 0 ? 'large' : 'small'"
          class="h-full"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import Card from "./FullArticleCard.vue";
const props = defineProps({
  articles: {
    type: Object,
    required: true,
    default: [],
  },
  isLoading: {
    type: Boolean,
    default: true,
  },
});
</script>
