<template>
  <div class="mt-1.5 md:mt-3">
    <!-- Carousel -->
    <Carousel />

    <!-- Review Film -->
    <Review />

    <!-- Recommendation Film -->
    <Recommendation />

    <!-- Lainnya Film -->
    <Others />
  </div>
</template>

<script setup>
import Carousel from "./components/carousel-section.vue";
import Others from "./components/others-section.vue";
import Recommendation from "./components/recommendation-section.vue";
import Review from "./components/review-section.vue";
</script>

<style></style>
