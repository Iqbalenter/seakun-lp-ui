<template>
  <div class="header__template">
    <p class="header__title">
      Chat Template
    </p>
    <div class="flex--between">
      <div>
        <InputButton
          v-model="searchTemplate"
          class="mt-4"
          placeholder="Search template"
          @enterKey="onSearchTemplate"
        />
      </div>
      <button class="add__template__btn" @click="goToTemplateEditor">
        Add New Template
      </button>
    </div>
  </div>
</template>

<script>
import InputButton from 'components/input/input-button'
import { mapActions } from 'vuex'

export default {
  components: {
    InputButton
  },
  data () {
    return {
      searchTemplate: ''
    }
  },
  methods: {
    ...mapActions({
      setFilterTemplateChat: 'chat/setFilterTemplateChat'
    }),
    onSearchTemplate () {
      const params = {
        page: 1,
        keyword: this.searchTemplate
      }
      this.setFilterTemplateChat(params)
    },
    goToTemplateEditor () {
      this.$router.push('/chat/template/editor')
    }
  }
}
</script>
<style scoped>
*{
    margin: 0px;
    padding: 0px;
}
.header__template{
    background-color: #F9FEFD;
    border-top-left-radius: 12px;
    border-top-right-radius: 12px;
    padding: 22px 26px;
    color: #2d2d2d;
}
.header__title{
    font-size: 20px;
    font-weight: 500;
}
.add__template__btn{
display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background-color: #08A081;
  color: #ffff;
  height: 40px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 500;
  padding-right: 12px;
  padding-left: 12px;
  margin-top: 16px;
}
.flex--between{
    display: flex;
    align-items: center;
    justify-content: space-between;
}
</style>
