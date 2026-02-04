<template>
  <div class="container">
    <div class="my-6">
      <div
        class="title-font mb-4 mt-2 flex items-center justify-between md:mt-14"
      >
        <label class="text-[16px] font-bold text-primary">Film</label>
        <LabelPagination text="film" />
      </div>
      <div
        class="grid w-full grid-cols-2 flex-col items-center justify-between gap-3 md:my-6 md:grid-cols-3 md:flex-row md:gap-2 lg:grid-cols-5"
      >
        <Card
          card-type="category"
          show-date
          v-for="(article, id) in article_list"
          :key="id"
          :article="article"
        />
      </div>
    </div>

    <div class="my-6">
      <div
        class="title-font mb-4 mt-2 flex items-center justify-between md:mb-0 md:mt-14"
      >
        <label class="text-[16px] font-bold text-primary">Series</label>
        <LabelPagination text="series" />
      </div>
      <div
        class="grid w-full grid-cols-2 flex-col items-center justify-between gap-3 md:my-6 md:grid-cols-3 md:flex-row md:gap-2 lg:grid-cols-5"
      >
        <Card
          card-type="category"
          show-date
          v-for="(article, id) in article_list"
          :key="id"
          :article="article"
        />
      </div>
    </div>

    <div class="my-6">
      <div
        class="title-font mb-4 mt-2 flex items-center justify-between md:mt-14"
      >
        <label class="text-[16px] font-bold text-primary">Musik</label>
        <LabelPagination text="musik" />
      </div>
      <div
        class="grid w-full grid-cols-2 flex-col items-center justify-between gap-3 md:my-6 md:grid-cols-3 md:flex-row md:gap-2 lg:grid-cols-5"
      >
        <Card
          card-type="category"
          show-date
          v-for="(article, id) in article_list"
          :key="id"
          :article="article"
        />
      </div>
    </div>

    <div class="my-6">
      <div
        class="title-font mb-4 mt-2 flex items-center justify-between md:mt-14"
      >
        <label class="text-[16px] font-bold text-primary">Vlog</label>
        <LabelPagination text="vlog" />
      </div>
      <div
        class="grid w-full grid-cols-2 flex-col items-center justify-between gap-3 md:my-6 md:grid-cols-3 md:flex-row md:gap-2 lg:grid-cols-5"
      >
        <Card
          card-type="category"
          show-date
          v-for="(article, id) in article_list"
          :key="id"
          :article="article"
        />
      </div>
    </div>

    <div class="my-6">
      <div
        class="title-font mb-4 mt-2 flex items-center justify-between md:mt-14"
      >
        <label class="text-[16px] font-bold text-primary">Edukasi</label>
        <LabelPagination text="edukasi" />
      </div>
      <div
        class="grid w-full grid-cols-2 flex-col items-center justify-between gap-3 md:my-6 md:grid-cols-3 md:flex-row md:gap-2 lg:grid-cols-5"
      >
        <Card
          card-type="category"
          show-date
          v-for="(article, id) in article_list"
          :key="id"
          :article="article"
        />
      </div>
    </div>

    <div class="my-6">
      <div
        class="title-font mb-4 mt-2 flex items-center justify-between md:mt-14"
      >
        <label class="text-[16px] font-bold text-primary">Produktivitas</label>
        <LabelPagination text="produktivitas" />
      </div>
      <div
        class="grid w-full grid-cols-2 flex-col items-center justify-between gap-3 md:my-6 md:grid-cols-3 md:flex-row md:gap-2 lg:grid-cols-5"
      >
        <Card
          card-type="category"
          show-date
          v-for="(article, id) in article_list"
          :key="id"
          :article="article"
        />
      </div>
    </div>

    <div class="my-6">
      <div
        class="title-font mb-4 mt-2 flex items-center justify-between md:mt-14"
      >
        <label class="text-[16px] font-bold text-primary">Game</label>
        <LabelPagination text="game" />
      </div>
      <div
        class="grid w-full grid-cols-2 flex-col items-center justify-between gap-3 md:my-6 md:grid-cols-3 md:flex-row md:gap-2 lg:grid-cols-5"
      >
        <Card
          card-type="category"
          show-date
          v-for="(article, id) in article_list"
          :key="id"
          :article="article"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import Card from "~/components/global/mollecules/cards/card-article.vue";
import LabelPagination from "~/components/global/atoms/labels/label-pagination.vue";

const props = defineProps({
  articles: {
    type: Array,
    required: true,
    default: [],
  },
});

const article_list = ref([
  {
    title: "Top 3 Netflix Movies 2023",
    created_at: "2024-01-02",
    author: "Seakun.id",
    label: "Film",
    image: "/images/netflix.jpg",
  },
  {
    title: "Top 10 Most Streamed Songs on Spotify 2023",
    created_at: "2024-01-02",
    author: "Seakun.id",
    label: "Musik",
    image: "/images/netflix.jpg",
  },
  {
    title: "Duolingo Tips That EVERY User Should Know",
    created_at: "2024-01-02",
    author: "Seakun.id",
    label: "Film",
    image: "/images/netflix.jpg",
  },
  {
    title: "What is Google One, and Is it Worth Paying For?",
    created_at: "2024-01-02",
    author: "Seakun.id",
    label: "Musik",
    image: "/images/netflix.jpg",
  },
  {
    title: "What is Google One, and Is it Worth Paying For?",
    created_at: "2024-01-02",
    author: "Seakun.id",
    label: "Musik",
    image: "/images/netflix.jpg",
  },
]);
</script>
