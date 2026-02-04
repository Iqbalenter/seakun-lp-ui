<template>
  <div class="footer__wrapper">
    <PaginationNew :pagination="pagination" @goToPage="goToPage" />
  </div>
</template>

<script>
import PaginationNew from 'components/pagination/new.vue'
import { mapGetters, mapActions } from 'vuex'
export default {
  components: {
    PaginationNew
  },
  computed: {
    ...mapGetters({
      getChatTemplate: 'chat/getChatTemplate'
    }),
    pagination () {
      return this.getChatTemplate.pagination
    }
  },
  methods: {
    ...mapActions({
      setFilterTemplateChat: 'chat/setFilterTemplateChat'
    }),
    goToPage (page) {
      this.setFilterTemplateChat({ page })
    }
  }
}
</script>
<style scoped>
.footer__wrapper{
  background-color: #FBFBFD;
  height: 60px;
  width: 100%;
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
  display: flex;
  justify-content: center;
  padding: 0px 20px;
}
</style>
