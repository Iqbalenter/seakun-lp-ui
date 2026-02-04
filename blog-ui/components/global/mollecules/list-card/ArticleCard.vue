<template>
  <NuxtLink
    :to="`/detail/${article.permalink}`"
    class="flex w-full cursor-pointer gap-3 rounded-[8px] p-2 shadow-md md:p-3 !no-underline"
  >
    <img
      :src="thumbnail"
      alt="thumbnail"
      class="h-[84px] w-[84px] shrink-0 rounded-[6px] bg-slate-200 object-cover md:h-[96px] md:w-[96px]"
    />
    <div>
      <p class="line-clamp-1 overflow-hidden text-xs font-medium md:text-sm">
        {{ article.title }}
      </p>
      <p
        class="mt-2 line-clamp-2 overflow-hidden text-xs text-[#66738F]"
        v-html="preview"
      />

      <div class="mt-3 flex items-center justify-between">
        <p class="text-[11px] text-[#A0A3BD] md:text-xs">
          {{ unixToIndonesianDate(article.publishedAt) }}
        </p>
        <CategoryTag :label="category" />
      </div>
    </div>
  </NuxtLink>
</template>

<script>
import CategoryTag from "@/components/global/mollecules/cards/CategoryTagBlog.vue"
import { unixToIndonesianDate } from "@/helpers/word-transformation.ts"

export default {
  components: {
    CategoryTag,
  },
  props: {
    article: {
      type: Object,
      default: () => ({}),
    },
  },
  computed: {
    preview() {
      const content = JSON.parse(this.article.content)
      const firstParagraph = content.blocks.find(
        (item) => item.type === "paragraph"
      )
      return firstParagraph ? firstParagraph.data.text : ""
    },
    category() {
      return this.article.blogCategory[0].name
    },
    thumbnail() {
      return this.article.blogThumbnail.fileUrl
    },
  },
  methods: {
    unixToIndonesianDate,
  },
}
</script>

<style></style>
