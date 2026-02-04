<template>
  <div class="container pt-3">
    <div class="mx-auto max-w-[600px]">
      <nav class="flex items-center gap-2">
        <I-ArrowBack class="cursor-pointer text-lg" @click="searchBlog = ''" />

        <div class="text-sm md:text-base">
          <p
            v-if="isLoading(blogStatus)"
            class="h-4 w-[150px] animate-pulse rounded bg-slate-200 md:h-5"
          ></p>
          <p v-else>
            <b>{{ blogs.pagination.numOfResults }}</b> Hasil Pencarian
          </p>
        </div>
      </nav>

      <div>
        <section
          v-if="isLoading(blogStatus)"
          class="w-full space-y-3 pt-8 md:px-4"
        >
          <CardLoading />
          <CardLoading />
        </section>
        <section v-else>
          <div v-for="(blog, id) in blogList" class="mt-3 space-y-3 md:px-4">
            <Card :article="blog" :key="id" />
          </div>
          <div
            class="mx-auto w-max"
            v-if="blogs.pagination.numOfResults > blogList.length"
          >
            <button
              @click="onClickShowMore"
              class="my-5 rounded-lg border border-primary bg-white p-3 font-medium text-primary"
            >
              Lihat Lainnya
            </button>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import CardLoading from "~/components/global/mollecules/cards/card-loading.vue";
import { ref } from "vue";
import { API_MASTER_URL } from "~/constants/api.ts";
import Card from "./ArticleCard.vue";

const endpointBlog = API_MASTER_URL("/customer/blog");

const searchBlog = useSearchBlog();

const blogParam = ref({
  page: 1,
  limit: 10,
  keyword: searchBlog,
});

const blogList = ref([]);

let currentKeyword = ref("");

const { status: blogStatus, data: blogs } = await useFetch(endpointBlog, {
  query: blogParam,
  server: false,
  onResponse({ response }) {
    if (currentKeyword.value == searchBlog.value) {
      blogList.value.push(...blogList.value, ...response._data.data);
    } else blogList.value = [...response._data.data];
  },
  onResponseError({ response }) {
    console.log("error get blog", response);
  },
});

const isLoading = (status) => {
  return status == "pending" || blogStatus == "idle";
};

watch(
  () => searchBlog.value,
  () => {
    currentKeyword.value = "";
    blogParam.value.page = 1;
  }
);

const onClickShowMore = () => {
  currentKeyword.value = searchBlog.value;
  blogParam.value.page++;
};

const toDetailPage = (permalink) => {
  searchBlog.value = "";
  return navigateTo(`/detail/${permalink}`);
};
</script>

<style lang="scss" scoped></style>
