<template>
  <!-- Top Article -->
  <div class="w-full lg:w-1/2">
    <div class="title-font">
      <label class="text-[16px] font-bold text-text-dark">Top</label>
      <label class="text-[16px] font-bold text-primary"> Article</label>
    </div>
    <div class="mt-[20px] grid grid-cols-2 gap-5">
      <div v-for="(article, id) in topPaginated" :key="id">
        <CardTop
          show-label
          show-date
          card-type="top"
          label_type="light"
          :article="article"
        />
      </div>
    </div>
    <div class="mt-5">
      <!-- Button Pagination -->
      <div class="container flex">
        <PaginationButton
          :disabled="page === 1"
          @handleClick="prevPage"
          class="mx-[12px]"
        >
          <svg
            :class="{ 'stroke-[#2D2D2D]/50 stroke-[3px]': page === 1 }"
            class="stroke-[#2D2D2D] stroke-[3px]"
            width="16px"
            height="16px"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15.75 19.5 8.25 12l7.5-7.5"
            />
          </svg>
        </PaginationButton>

        <PaginationButton :disabled="page === total" @handleClick="nextPage">
          <svg
            :class="{
              'stroke-[#2D2D2D]/50 stroke-[3px]': page === total,
            }"
            class="stroke-[#2D2D2D] stroke-[3px]"
            width="16px"
            height="16px"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="m8.25 4.5 7.5 7.5-7.5 7.5"
            />
          </svg>
        </PaginationButton>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import CardTop from "~/components/global/mollecules/cards/card-article.vue";
import PaginationButton from "~/components/global/atoms/buttons/button-pagination.vue";

const top_article = [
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
    title: "djfknkasdf",
    created_at: "2024-01-02",
    author: "Seakun.id",
    label: "Film",
    image: "/images/netflix.jpg",
  },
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
    title: "Top 10 Most Streamed Songs on Spotify 2023",
    created_at: "2024-01-02",
    author: "Seakun.id",
    label: "Musik",
    image: "/images/netflix.jpg",
  },
];

const page = ref(1);
const limit = 6;

const topPaginated = computed(() => {
  const start = (page.value - 1) * limit;
  const end = start + limit;
  return top_article.slice(start, end);
});

const total = computed(() => Math.ceil(top_article.length / limit));

const prevPage = () => {
  if (page.value > 1) {
    page.value--;
  }
};

const nextPage = () => {
  if (page.value < total.value) {
    page.value++;
  }
};
</script>
