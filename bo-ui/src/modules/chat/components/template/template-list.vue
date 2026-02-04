<template>
  <div class="list__container">
    <section v-if="isLoading" class="list__wrapper">
      <ShimmerCard v-for="(item, index) in 10" :key="index" />
    </section>
    <section v-else>
      <IllustrationNotFound v-if="templateList.length === 0" description="Template Not Found" />
      <div v-else class="list__wrapper">
        <TemplateCard v-for="(item,idx) in templateList" :key="idx" :template="item" />
      </div>
    </section>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import IllustrationNotFound from 'components/illustration/not-found.vue'
import TemplateCard from './template-card.vue'
import ShimmerCard from './shimmer-card.vue'
export default {
  components: {
    TemplateCard,
    ShimmerCard,
    IllustrationNotFound
  },
  computed: {
    ...mapGetters({
      getChatTemplate: 'chat/getChatTemplate'
    }),
    isLoading () {
      return this.getChatTemplate.isFetchingTemplate
    },
    templateList () {
      return this.getChatTemplate.list
    }
  }
}
</script>
<style scoped>
.list__container{
    padding: 20px 26px;
    background-color: #ffff;
}
.list__wrapper{
   display: grid;
   grid-template-columns: repeat(2, minmax(0, 1fr));
   gap: 20px;
}
</style>
