<script setup>
import AdSense from "~/components/global/mollecules/adsense";
import { API_MASTER_URL, API_BASE_URL } from "~/constants/api.ts";
import Label from "~/components/global/atoms/labels/label.vue";
import CardRecommend from "~/components/global/mollecules/cards/card-recommend.vue";
import CardLoading from "~/components/global/mollecules/cards/card-loading.vue";
import { unixToIndonesianDate } from "@/helpers/word-transformation.ts";
import AdModal from "~/components/global/mollecules/adsense/AdModal.vue";
import { normalizeText } from "~/helpers/utils";
const endpointBlog = API_MASTER_URL("/customer/blog");
const route = useRoute();
const router = useRouter();
const isWebView = useIsWebView();

const { toastSuccess } = useToast();

const label_type = ref("");
const blogUid = ref("");
const query = ref({});
let endpoint = API_MASTER_URL("/customer/blog/permalink");
if (route.params.slug) {
  blogUid.value = route.params.slug;
  query.value = {
    permalink: blogUid,
    isCustomer: true,
  };
}
// if (route.query.id) {
//   endpoint = API_MASTER_URL("/customer/blog/detail");

//   blogUid.value = route.query.id;
//   query.value = {
//     uid: blogUid,
//     isCustomer: true,
//   };
// }

const categoryRef = ref("");

const details = ref("");

const content = ref("");

const shareIconClass = "cursor-pointer rounded-full bg-[#F5F8FF] p-2 md:p-2";

const {
  data: blogDetail,
  status: blogDetailStatus,
  error,
} = await useFetch(endpoint, {
  query,
});

if (error.value || !blogDetail.value || !blogDetail.value.data) {
  console.error("Blog data error", error.value);
  blogDetail.value = { data: {} }; // fallback to prevent SSR crash
}

console.log("blogDetail:", blogDetail.value);
console.log("error:", error.value);

details.value = blogDetail.value?.data?.blogCategory[0] || {};
categoryRef.value = details.value.uid || "";
content.value = JSON.parse(
  blogDetail.value?.data?.content?.replace(/\r?\n/g, "<br>") || "{}"
);
const currentUrl = process.client ? window.location.href : API_BASE_URL("");

useHead({
  title: `Blog Seakun | ${blogDetail.value?.data?.title}`,
  meta: [
    { name: "description", content: blogDetail.value?.data?.metaDesc || "" },
    {
      property: "og:title",
      content: `Blog Seakun | ${blogDetail.value?.data?.metaTitle || ""}`,
    },
    {
      property: "og:description",
      content: blogDetail.value?.data?.metaDesc || "",
    },
    {
      property: "og:image",
      content: blogDetail.value?.data?.blogThumbnail?.fileUrl || "",
    },
    { property: "og:url", content: currentUrl },
    { property: "og:type", content: "article" },
    { name: "twitter:card", content: "summary_large_image" },
    {
      name: "twitter:title",
      content: `Blog Seakun | ${blogDetail.value?.data?.metaTitle || ""}`,
    },
    {
      name: "twitter:description",
      content: blogDetail.value?.data?.metaDesc || "",
    },
    {
      name: "twitter:image",
      content: blogDetail.value?.data?.blogThumbnail?.fileUrl || "",
    },
    { name: "twitter:site", content: "@OfficialSeakun" },
    { name: "twitter:creator", content: "@OfficialSeakun" },
  ],
});

const { status: latestStatus, data: latestArticle } = await useLazyFetch(
  endpointBlog,
  {
    query: {
      page: 1,
      limit: 5,
    },
    server: false,
    onResponseError({ response }) {
      console.log("error get blog data", response);
    },
  }
);
const isLoading = (status) => {
  return status == "pending" || status == "idle";
};

const toDetailPage = (permalink) => {
  router.push(`/detail/${permalink}`);
};

watch(
  () => route.query,
  () => {
    blogUid.value = route.query.id;
    query.value.uid = blogUid.value;
  },
  { immediate: true }
);

watch(
  () => route.params,
  () => {
    blogUid.value = route.params.slug;
    query.value.permalink = blogUid.value;
  },
  { immediate: true }
);

const shareByTwitter = (url) => {
  window.open(`https://twitter.com/intent/tweet?text=${url}`);
};
const shareByEmail = (url, title) => {
  window.open(`mailto:?subject=${title}&body=${url}`);
};
const shareByWhatsapp = (url) => {
  window.open(`whatsapp://send?text=${encodeURIComponent(url)}`);
};
const clickCopyHandler = (url) => {
  navigator.clipboard.writeText(url);
  toastSuccess("Berhasil disalin");
};
const sharePost = (media, title) => {
  let fullURL = window.location.href;
  if (media === "twitter") {
    shareByTwitter(
      `${fullURL}?utm_source=twitter&utm_medium=blog&utm_campaign=blog_share`
    );
  } else if (media === "email") {
    shareByEmail(
      `${fullURL}?utm_source=email&utm_medium=blog&utm_campaign=blog_share`
    );
  } else if (media === "whatsapp") {
    shareByWhatsapp(
      `${fullURL}?utm_source=whatsapp&utm_medium=blog&utm_campaign=blog_share`
    );
  } else if (media === "copy-link") {
    clickCopyHandler(
      `${fullURL}?utm_source=copy_link&utm_medium=blog&utm_campaign=blog_share`
    );
  }
};

const footerCopy = (copyableDiv, currentUrl) => {
  copyableDiv.addEventListener("copy", (e) => {
    const selection = window.getSelection();
    const copiedText = selection.toString();
    const additionalText =
      "\n\nArtikel ini dipublikasikan oleh Blog Seakun. Baca selengkapnya di " +
      currentUrl +
      " \n\nPatungan Netflix, Spotify, YouTube, dan berbagai layanan lainnya hanya di Platform Patungan #1 di Indonesia: https://seakun.id/";
    const newClipboardContent = copiedText + additionalText;

    e.clipboardData.setData("text/plain", newClipboardContent);
    e.preventDefault();
  });
};
</script>

<template>
  <div class="container mt-1.5 md:mt-3 lg:mt-3 xl:mt-3 font-config">
    <!-- Breadcrumbs -->

    <div v-if="isLoading(blogDetailStatus)">
      <ArticleDetailShimmer />
    </div>
    <div v-else-if="blogDetail?.data" class="article__wrapper">
      <!-- Konten -->
      <div
        class="flex flex-col gap-[48px] md:flex-col lg:flex-row xl:flex-row copy-text"
      >
        <!-- Article Details -->
        <div class="w-full md:w-full lg:w-3/4">
          <AdSense
            styleAds="h-[150px] md:h-[200px] mb-4 md:mb-5"
            slotAds="2318533422"
          />
          <nav
            class="mb-6 mt-4 flex text-xs font-normal text-mono"
            aria-label="Breadcrumb"
          >
            <ol
              class="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse"
            >
              <li class="inline-flex items-center">
                <nuxt-link to="/">
                  <I-Home class="text-[#A0A3BD]" />
                </nuxt-link>
              </li>
              <li>
                <I-RightArrow class="text-[#A0A3BD]" />
              </li>
              <li>
                <p
                  class="ms-1 cursor-pointer"
                  @click="$router.push(`/?category=${details.uid}`)"
                >
                  {{ details.name }}
                </p>
              </li>
              <li>
                <I-RightArrow class="text-[#A0A3BD]" />
              </li>
              <li>
                <p class="ms-1 line-clamp-1">{{ blogDetail.data.title }}</p>
              </li>
            </ol>
          </nav>

          <!-- Intro -->
          <div class="relative mb-5">
            <h1 class="text-2xl font-bold inline-flex items-end">
              {{ blogDetail.data.title }}
            </h1>
          </div>

          <!-- Article Information -->
          <div class="mt-2 flex flex-col justify-between md:flex-row">
            <div class="flex items-center relative">
              <p class="mr-4 text-sm font-bold">
                {{ blogDetail.data.publisherName }}
              </p>
              <div class="mr-2 flex items-center text-mono">
                <svg
                  class="h-[14px] w-[14px] fill-current"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M3.9711 0C4.10106 0 4.22569 0.0516249 4.31758 0.143518C4.40948 0.23541 4.4611 0.360044 4.4611 0.49V1.4063H9.723V0.4963C9.723 0.366344 9.77462 0.24171 9.86652 0.149818C9.95841 0.0579249 10.083 0.0063 10.213 0.0063C10.343 0.0063 10.4676 0.0579249 10.5595 0.149818C10.6514 0.24171 10.703 0.366344 10.703 0.4963V1.4063H12.6C12.9712 1.4063 13.3272 1.5537 13.5897 1.8161C13.8522 2.0785 13.9998 2.43442 14 2.8056V12.6007C13.9998 12.9719 13.8522 13.3278 13.5897 13.5902C13.3272 13.8526 12.9712 14 12.6 14H1.4C1.02882 14 0.672829 13.8526 0.410298 13.5902C0.147767 13.3278 0.000185591 12.9719 0 12.6007L0 2.8056C0.000185591 2.43442 0.147767 2.0785 0.410298 1.8161C0.672829 1.5537 1.02882 1.4063 1.4 1.4063H3.4811V0.4893C3.48129 0.359465 3.53299 0.235012 3.62487 0.14327C3.71674 0.0515286 3.84126 -1.32484e-07 3.9711 0ZM0.98 5.4194V12.6007C0.98 12.6559 0.990864 12.7105 1.01197 12.7614C1.03308 12.8124 1.06401 12.8587 1.10302 12.8977C1.14202 12.9367 1.18832 12.9676 1.23927 12.9887C1.29023 13.0098 1.34484 13.0207 1.4 13.0207H12.6C12.6552 13.0207 12.7098 13.0098 12.7607 12.9887C12.8117 12.9676 12.858 12.9367 12.897 12.8977C12.936 12.8587 12.9669 12.8124 12.988 12.7614C13.0091 12.7105 13.02 12.6559 13.02 12.6007V5.4292L0.98 5.4194ZM4.6669 10.2333V11.3995H3.5V10.2333H4.6669ZM7.5831 10.2333V11.3995H6.4169V10.2333H7.5831ZM10.5 10.2333V11.3995H9.3331V10.2333H10.5ZM4.6669 7.4494V8.6156H3.5V7.4494H4.6669ZM7.5831 7.4494V8.6156H6.4169V7.4494H7.5831ZM10.5 7.4494V8.6156H9.3331V7.4494H10.5ZM3.4811 2.3856H1.4C1.34484 2.3856 1.29023 2.39646 1.23927 2.41757C1.18832 2.43868 1.14202 2.46961 1.10302 2.50862C1.06401 2.54762 1.03308 2.59392 1.01197 2.64487C0.990864 2.69583 0.98 2.75044 0.98 2.8056V4.4401L13.02 4.4499V2.8056C13.02 2.75044 13.0091 2.69583 12.988 2.64487C12.9669 2.59392 12.936 2.54762 12.897 2.50862C12.858 2.46961 12.8117 2.43868 12.7607 2.41757C12.7098 2.39646 12.6552 2.3856 12.6 2.3856H10.703V3.0359C10.703 3.16586 10.6514 3.29049 10.5595 3.38238C10.4676 3.47428 10.343 3.5259 10.213 3.5259C10.083 3.5259 9.95841 3.47428 9.86652 3.38238C9.77462 3.29049 9.723 3.16586 9.723 3.0359V2.3856H4.4611V3.0296C4.4611 3.15956 4.40948 3.28419 4.31758 3.37608C4.22569 3.46798 4.10106 3.5196 3.9711 3.5196C3.84114 3.5196 3.71651 3.46798 3.62462 3.37608C3.53272 3.28419 3.4811 3.15956 3.4811 3.0296V2.3856Z"
                  />
                </svg>
                <p class="px-2 text-[10px] text-date md:text-xs">
                  {{
                    unixToIndonesianDate(
                      blogDetail.data.publishedAt
                        ? blogDetail.data.publishedAt
                        : blogDetail.data.createdAt
                    )
                  }}
                </p>
              </div>
              <div class="relative">
                <Label :title="details.name" :type="label_type" size="small" />
              </div>
            </div>

            <!-- Share Icon -->
            <div class="mt-3 flex gap-2 md:mt-0">
              <div :class="shareIconClass">
                <I-Twitter
                  class="text-[#55ACEE]"
                  @click="sharePost('twitter')"
                />
              </div>
              <div :class="shareIconClass">
                <I-Gmail
                  class="text-[#FF6E79]"
                  @click="sharePost('email', blogDetail.data.title)"
                />
              </div>
              <div :class="shareIconClass">
                <I-Whatsapp
                  class="text-[#4EC664]"
                  @click="sharePost('whatsapp')"
                />
              </div>
              <div :class="shareIconClass">
                <I-Clip
                  class="text-[#8DA0CB]"
                  @click="sharePost('copy-link')"
                />
              </div>
            </div>
          </div>

          <!-- Content -->
          <div class="mt-4 space-y-2">
            <div
              v-for="(block, id) in content.blocks"
              :key="id"
              class="relative"
            >
              <!-- image -->
              <template v-if="block.type == 'image'">
                <div class="relative">
                  <div class="bg-gray-200 rounded-[10px]">
                    <img
                      class="max-h-[450px] w-full rounded-[10px] object-contain"
                      :src="block.data.url"
                      :alt="block.data.caption"
                    />
                  </div>

                  <span class="mt-2 text-xs font-normal">{{
                    block.data.caption
                  }}</span>
                </div>
              </template>
              <!-- image -->

              <!-- paragraph -->
              <template v-if="block.type == 'paragraph'">
                <p
                  v-if="block.data.text == '...'"
                  class="text-sm font-normal leading-6"
                >
                  <br />
                </p>
                <p
                  v-else-if="block.data.text == '---'"
                  class="text-sm font-normal border-t border-gray-200 leading-6"
                />

                <p
                  v-else
                  class="text-sm font-normal leading-6 !font-config normal-case"
                  v-html="normalizeText(block.data.text)"
                ></p>
              </template>
              <!-- paragraph -->

              <!-- header -->
              <template v-if="block.type == 'header'">
                <div class="relative">
                  <div class="relative z-10">
                    <h2
                      v-if="block.data.level == 2"
                      class="pt-2 text-xl font-bold"
                      v-html="normalizeText(block.data.text)"
                    ></h2>
                    <h3
                      v-else-if="block.data.level == 3"
                      class="pt-2 text-base font-bold"
                      v-html="normalizeText(block.data.text)"
                    ></h3>
                  </div>
                </div>
              </template>
              <!-- header -->

              <!-- list -->
              <template v-if="block.type == 'list'">
                <ul
                  class="pl-4 text-sm font-normal leading-6"
                  :class="`${
                    block.data.style == 'unordered'
                      ? 'list-disc'
                      : 'list-decimal'
                  }`"
                >
                  <li
                    v-for="(item, id) in block.data.items"
                    :key="id"
                    v-html="normalizeText(item)"
                  ></li>
                </ul>
              </template>
              <!-- list -->
            </div>
            <div
              class="flex flex-col items-center justify-center relative w-fit mx-auto"
            >
              <NuxtLink
                v-if="!isWebView"
                to="https://seakun.id"
                target="_blank"
                class="!bg-[#08A081] !text-white text-[12px] lg:text-base font-bold mt-4 w-[225px] lg:w-[270px] text-center py-3 rounded-[6px] !no-underline"
              >
                Patungan Sekarang di Seakun
              </NuxtLink>
            </div>
          </div>

          <!-- Content -->

          <!-- Related Article -->
          <div class="mt-14">
            <div
              v-if="isLoading(blogDetailStatus)"
              class="grid w-full grid-cols-1 flex-col items-center justify-between gap-3 md:grid-cols-3 md:flex-row md:gap-2 lg:grid-cols-3 xl:grid-cols-3"
            >
              <CardLoading />
              <CardLoading />
              <CardLoading />
            </div>
            <div v-else class="relative">
              <ArticleRelated :category="categoryRef" />
            </div>
          </div>
        </div>

        <!-- Latest Article and Comment Text Area Mobile -->
        <div
          class="sticky top-4 hidden h-max w-full bg-white md:block md:w-full lg:w-[400px]"
        >
          <div class="title-font">
            <label class="text-[16px] font-bold text-text-dark">Latest</label>
            <label class="text-[16px] font-bold text-primary"> Article</label>
          </div>

          <!-- Shimmer -->
          <div class="mt-5 space-y-3" v-if="isLoading(latestStatus)">
            <div class="flex gap-3">
              <div
                class="bg-animate h-[54px] w-[54px] animate-pulse rounded-lg bg-slate-100 shadow md:h-[54px] md:w-[54px]"
              ></div>
              <div>
                <div
                  class="h-4 w-[150px] animate-pulse rounded bg-slate-100"
                ></div>
                <div
                  class="mt-2 h-4 w-[80px] animate-pulse rounded bg-slate-100"
                ></div>
              </div>
            </div>
            <div class="flex gap-3">
              <div
                class="bg-animate h-[54px] w-[54px] animate-pulse rounded-lg bg-slate-100 shadow md:h-[54px] md:w-[54px]"
              ></div>
              <div>
                <div
                  class="h-4 w-[150px] animate-pulse rounded bg-slate-100"
                ></div>
                <div
                  class="mt-2 h-4 w-[80px] animate-pulse rounded bg-slate-100"
                ></div>
              </div>
            </div>
            <div class="flex gap-3">
              <div
                class="bg-animate h-[54px] w-[54px] animate-pulse rounded-lg bg-slate-100 shadow md:h-[54px] md:w-[54px]"
              ></div>
              <div>
                <div
                  class="h-4 w-[150px] animate-pulse rounded bg-slate-100"
                ></div>
                <div
                  class="mt-2 h-4 w-[80px] animate-pulse rounded bg-slate-100"
                ></div>
              </div>
            </div>
          </div>
          <!-- Shimmer -->
          <div class="mt-5" v-else>
            <CardRecommend
              size="small"
              date-type="blog_details"
              show-date
              v-for="(article, id) in latestArticle.data"
              :key="id"
              :article="article"
              class="mb-[16px]"
            />

            <AdSense
              styleAds="h-[200px] md:h-[260px] mt-5"
              slotAds="8097210388"
            />
          </div>
        </div>
      </div>

      <!-- <AdModal /> -->
    </div>
  </div>
</template>

<style>
.article__wrapper a {
  color: #08a081;
  text-decoration: underline;
}
</style>
