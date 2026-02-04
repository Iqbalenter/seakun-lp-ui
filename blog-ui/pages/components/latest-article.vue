<template>
  <div class="container">
    <div class="title-font mb-5 relative w-fit">
      <label class="text-[16px] font-bold text-text-dark">Latest</label>
      <label class="text-[16px] font-bold text-primary"> Article</label>
    </div>

    <!-- Blog Articles Display -->
    <div>
      <div v-if="blogStatus == 'error' && blogs.length === 0">
        <div class="mt-8 flex w-full flex-col items-center justify-center">
          <img
            src="/images/illustration/not-found.svg"
            alt="not-found"
            class="!h-[120px] !w-[120px] md:!h-[150px] md:!w-[150px]"
          />
          <p class="mt-3 text-xs md:text-base">
            Maaf, hasil pencarian tidak ditemukan
          </p>
        </div>
      </div>
      <div v-else>
        <div
          class="grid w-full grid-cols-1 items-center justify-between gap-5 md:grid-cols-3 md:gap-4 lg:grid-cols-4"
        >
          <div v-for="(blog, id) in blogs" :key="id" class="relative z-0">
            <Card label_type="light" show-label show-date :article="blog" />
          </div>
        </div>

        <!-- Load More Button -->
        <div
          class="flex flex-col items-center justify-center mt-4"
          v-if="
            blogStatus !== 'pending' &&
            pagination &&
            pagination.numOfPages != pagination.currentPage
          "
        >
          <button
            class="bg-white border-2 border-[#08A081] text-[#08A081] text-[12px] lg:text-base font-bold pt-[12px] pb-[12px] pr-[16px] pl-[16px] rounded-[8px]"
            @click="loadMore"
          >
            Lihat lainnya
          </button>
        </div>
      </div>
    </div>
    <!-- Loading State -->
    <div
      v-if="blogStatus === 'pending'"
      class="grid w-full grid-cols-1 items-center justify-between gap-5 md:grid-cols-3 md:gap-4 lg:grid-cols-4"
    >
      <CardLoading />
      <CardLoading />
      <CardLoading />
      <CardLoading />
    </div>
  </div>
</template>

<script setup>
import Card from "~/components/global/mollecules/cards/card-article.vue";
import CardLoading from "~/components/global/mollecules/cards/card-loading.vue";
import { API_MASTER_URL } from "~/constants/api.ts";
const { isLoggedIn, getCookie } = useCookieHandler();

const route = useRoute();
const blogs = ref([]);
const pagination = ref({
  currentPage: 1,
  numOfPages: 1,
});
const blogParams = ref({
  page: 1,
  limit: 8,
  category: route.query.category || "",
  orderBy: "publish",
});
const blogStatus = ref("");

const endpointBlog = API_MASTER_URL("/customer/blog");

const fetchBlogs = async () => {
  blogStatus.value = "pending";
  try {
    const queryParams = new URLSearchParams(blogParams.value).toString();
    const response = await $fetch(`${endpointBlog}?${queryParams}`);
    if (response && response.data) {
      blogs.value.push(...response.data);
      pagination.value = response.pagination;
      blogStatus.value = "success";
    } else {
      blogStatus.value = "error";
    }
  } catch (error) {
    console.error("Error fetching blogs:", error);
    blogStatus.value = "error";
  }
};

const loadMore = () => {
  if (blogStatus.value === "pending") return;
  blogParams.value.page += 1;
  fetchBlogs();
};
const category = ref("");
if (route.query.category) {
  category.value = route.query.category;
}
watch(
  () => route.query,
  (newQuery) => {
    blogParams.value.category = newQuery.category || "";
    category.value = newQuery.category;
    blogParams.value.page = 1;
    blogs.value = [];
    fetchBlogs();
  }
);

fetchBlogs();
</script>
