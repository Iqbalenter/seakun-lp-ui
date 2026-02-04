<template>
  <div class="mt-14">
    <label class="text-[16px] font-bold text-text-dark">Related</label>

    <label class="text-[16px] font-bold text-primary"> Article</label>
    <div
      v-if="isLoading(relatedStatus)"
      class="grid w-full grid-cols-1 flex-col items-center justify-between gap-3 md:grid-cols-3 md:flex-row md:gap-2 lg:grid-cols-3 xl:grid-cols-3"
    >
      <CardLoading />
      <CardLoading />
      <CardLoading />
    </div>
    <div class="title-font mb-5 mt-5" v-else>
      <div
        class="grid w-full grid-cols-1 flex-col items-center justify-between gap-3 md:grid-cols-3 md:flex-row md:gap-2 lg:grid-cols-3 xl:grid-cols-3"
      >
        <CardRelated
          card-type="category"
          v-for="(article, id) in relatedData.data"
          :article="article"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import CardRelated from "~/components/global/mollecules/cards/card-article.vue";
import CardLoading from "~/components/global/mollecules/cards/card-loading.vue";
import { ref } from "vue";
import { API_MASTER_URL } from "~/constants/api.ts";

const endpointBlog = API_MASTER_URL("/customer/blog");

const router = useRouter();

const props = defineProps({
  category: {
    type: String,
    default: "",
  },
});
const { category } = props;

const relatedArticleParam = ref({
  page: 1,
  limit: 3,
  category: category,
  orderBy: "publish"
});

const { status: relatedStatus, data: relatedData } = await useLazyFetch(
  endpointBlog,
  {
    query: {
      ...relatedArticleParam.value,
    },
    server: false,
    onResponseError({ response }) {
      console.log("error get top blog", response);
    },
  },
);
const isLoading = (status) => {
  return status == "pending" || status == "idle";
};
const toDetailPage = (permalink) => {
  router.push(`/detail/${permalink}`);
};
</script>
