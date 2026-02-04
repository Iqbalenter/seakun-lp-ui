<template>
  <div class="main-font min-h-[60vh] w-full space-y-5">
    <div class="container">
      <AdSense
        styleAds="h-[150px] md:h-[300px] mb-4 md:mb-6"
        slotAds="2671260361"
      />
    </div>
    <HeroArticle
      v-if="!categoryUid"
      :articles="topBlog ? topBlog : []"
      :isLoading="topBlogStatus == 'pending' || topBlogStatus == 'idle'"
    />
    <LatestArticle />
  </div>
</template>

<script setup>
import LatestArticle from "./components/latest-article.vue";
import HeroArticle from "./components/hero-article.vue";
import AdSense from "~/components/global/mollecules/adsense";
import { API_MASTER_URL, API_BASE_URL } from "~/constants/api.ts";

useHead({
  title: `Blog Seakun | Info, Tips, dan Rekomendasi Terbaik`,
  meta: [
    {
      name: "description",
      content:
        "Platform pertama di Indonesia yang memberikan layanan Berlangganan Bersama agar lebih praktis, legal, aman dan murah.",
    },
    {
      property: "og:title",
      content: "Blog Seakun | Info, Tips, dan Rekomendasi Terbaik",
    },
    {
      property: "og:description",
      content:
        "Platform pertama di Indonesia yang memberikan layanan Berlangganan Bersama agar lebih praktis, legal, aman dan murah.",
    },
    { property: "og:image", content: `${API_BASE_URL("/images/logo.png")}` },
    { property: "og:url", content: `${API_BASE_URL("")}` },
    { property: "og:type", content: "article" },

    { name: "twitter:card", content: "summary_large_image" },
    {
      name: "twitter:title",
      content: "Blog Seakun | Info, Tips, dan Rekomendasi Terbaik",
    },
    {
      name: "twitter:description",
      content:
        "Platform pertama di Indonesia yang memberikan layanan Berlangganan Bersama agar lebih praktis, legal, aman dan murah.",
    },
    { name: "twitter:image", content: `${API_BASE_URL("/images/logo.png")}` },
    { name: "twitter:site", content: "@OfficialSeakun" },
    { name: "twitter:creator", content: "@OfficialSeakun" },
  ],
});

const { isLoggedIn, getCookie } = useCookieHandler();
const route = useRoute();
const router = useRouter();

const categoryUid = ref("");
categoryUid.value = route.query.category;

watch(
  () => route.query,
  () => {
    categoryUid.value = route.query.category;
  }
);

onMounted(() => {
  // Check for 'target' in query and redirect if present
  if (route.query.target && route.query.from && route.query.from == "app") {
    router.replace(route.query.target + "?from=app");
  }
});

const blogParams = {
  page: 1,
  limit: 8,
  category: categoryUid,
};
const topBlogParams = {
  page: 1,
  limit: 5,
  isTop: "1",
};

const endpointBlog = API_MASTER_URL("/customer/blog");

const params = (param) => {
  return {
    query: param,
    server: false,
  };
};

const { status: topBlogStatus, data: topBlog } = await useLazyFetch(
  endpointBlog,
  params(topBlogParams),
  {
    onResponseError({ response }) {
      console.log("error get top blog", response);
    },
  }
);

const toDetailPage = (permalink) => {
  router.push(`/detail/${permalink}`);
};
</script>
