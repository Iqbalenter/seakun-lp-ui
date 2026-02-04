<template>
  <div class="main-font w-full">
    <DetailsArticle />
  </div>
</template>

<script lang="ts" setup>
import CardRecommend from "~/components/global/mollecules/cards/card-recommend.vue";
import ButtonPagination from "~/components/global/atoms/buttons/button-pagination.vue";
import DetailsArticle from "./components/details-article.vue";

const newsList = [
  {
    title: "Dropbox Review",
    date: "1 Nov 2023",
    label: "Produktivitas",
  },
  {
    title: "Dropbox Review",
    date: "1 Nov 2023",
    label: "Produktivitas",
  },
  {
    title: "Card 3",
    date: "1 Nov 2023",
    label: "Musik",
  },
  {
    title: "Card 4",
    date: "1 Nov 2023",
    label: "Musik",
  },
  {
    title: "Card 5",
    date: "1 Nov 2023",
    label: "Film",
  },
  {
    title: "Card 6",
    date: "1 Nov 2023",
    label: "Film",
  },
];
</script>
