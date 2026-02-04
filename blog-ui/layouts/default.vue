<script lang="ts" setup>
import Navbar from "~/components/global/mollecules/navigations/navbar.vue";
import Footer from "~/components/global/mollecules/navigations/footer.vue";
import ListCard from "~/components/global/mollecules/list-card/index.vue";

const searchBlog = useSearchBlog();
</script>

<template>
  <div class="w-full relative !font-config">
    <Navbar />
    <div v-if="searchBlog" class="min-h-[70vh] pb-5 md:pb-8 lg:pb-10 xl:pb-12">
      <ListCard />
    </div>
    <div class="pb-5 md:pb-8 lg:pb-10 xl:pb-12" v-else>
      <slot />
    </div>
    <Footer />
  </div>
</template>
