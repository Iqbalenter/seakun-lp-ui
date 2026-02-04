<template>
  <div>
    about page

    <div v-for="(item, id) in posts" :key="id">
      <p>judul: {{ item.title }}</p>
      <p>tag: {{ item.tag }}</p>
    </div>
  </div>
</template>

<script lang="ts" setup>
const posts = [
  {
    title: "Top 3 Netflix Movies in 2023 You Must Watch",
    createdDate: "12 Nov 2023",
    tag: "Film",
  },
  {
    title: "Top 3 Netflix Movies in 2023 You Must Watch",
    createdDate: "12 Nov 2023",
    tag: "Film",
  },
  {
    title: "Top 3 Netflix Movies in 2023 You Must Watch",
    createdDate: "12 Nov 2023",
    tag: "Film",
  },
  {
    title: "Top 3 Netflix Movies in 2023 You Must Watch",
    createdDate: "12 Nov 2023",
    tag: "Film",
  },
];
</script>

<style></style>
