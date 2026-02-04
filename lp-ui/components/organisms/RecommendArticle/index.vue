<template>
  <div>
    <div class="mt-[24px] lg:mt-0">
      <!-- Header -->
      <header class="flex justify-between items-center">
        <p class="text-[14px] lg:text-[16px] font-semibold text-gray-secondary">
          Rekomendasi Artikel
        </p>
        <a
          class="flex items-center gap-1"
          href="https://blog.seakun.id/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p class="text-primary text-[12px] m-0">See all</p>
          <img
            src="/images/icons/atoms/arrow-green.svg"
            alt="see all"
            class="w-4 h-4"
          />
        </a>
      </header>

      <div class="mt-3 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-1">
        <section v-for="(article, id) in articles" :key="id">
          <a
            class="flex items-center gap-1"
            :href="`https://blog.seakun.id/detail/${article.permalink}`"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div class="flex items-center gap-2">
              <img
                :src="`${article?.blogThumbnail?.fileUrl}`"
                alt=""
                class="w-[88px] h-[88px] lg:w-[62px] lg:h-[62px] rounded object-cover"
              />
              <div>
                <div
                  class="text-primary bg-[#08A081]/10 rounded-[10px] h-[18px] w-max px-2 flex items-center justify-center font-medium text-[10px]"
                >
                  <p>{{ article.blogCategory[0].name }}</p>
                </div>
                <p
                  class="mt-2 text-xs text-gray-secondary font-medium line-clamp-2"
                >
                  {{ article.title }}
                </p>
                <p class="mt-[2px] text-[#66738F] text-[11px] font-[300]">
                  {{ unixToIndonesianDate(article.publishedAt) }}
                </p>
              </div>
            </div>
          </a>
        </section>
      </div>
    </div>
  </div>
</template>

<script>
import MasterService from '~/services/MasterServices.js';
import { unixToIndonesianDate } from '~/helpers/word-transformation';

export default {
  mounted() {
    this.MasterService = new MasterService(this);
    this.dataBlog();
  },
  data() {
    return {
      articles: [],
    };
  },
  methods: {
    unixToIndonesianDate,
    async dataBlog() {
      try {
        const { MasterService } = this;
        const data = await MasterService.getBlogs({
          page: 1,
          limit: 5,
          isTop: '1',
        });
        this.articles = data.data.data;
      } catch (error) {
        console.log('err:', error);
      }
    },
  },
};
</script>

<style scoped></style>
