<template>
  <div class="save__replies__container">
    <Header />
    <TemplateList />
    <Footer />
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import Header from '../components/template/header.vue'
import TemplateList from '../components/template/template-list.vue'
import Footer from '../components/template/footer.vue'
export default {
  components: {
    Header,
    TemplateList,
    Footer
  },
  layout: 'navigation',
  middleware: ['authorize'],
  mounted () {
    this.fetchChatTemplate()
  },
  methods: {
    ...mapActions({
      fetchChatTemplate: 'chat/fetchChatTemplate'
    })
  }

}
</script>

<style lang="scss" scoped>
*{
    margin: 0;
    padding: 0;
}
.save__replies__container{
    width: 100%;
    min-height: 100vh;
    background-color: #E3F6F3;
    padding: 30px 28px;
}
</style>
