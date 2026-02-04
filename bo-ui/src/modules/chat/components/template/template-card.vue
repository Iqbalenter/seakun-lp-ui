<template>
  <div class="template__card">
    <div>
      <p class="template__title">
        {{ template.title }}
      </p>
      <p class="template__message text__truncate">
        {{ template.message }}
      </p>
    </div>
    <div style="position: relative;">
      <div v-if="isShowOption" class="modal__option">
        <p class="edit__btn pointer" @click="onClickEdit">
          Edit
        </p>
      </div>
      <IconKebab class="pointer" @click="isShowOption = !isShowOption" />
    </div>
  </div>
</template>

<script>
import IconKebab from 'components/icon/kebab.vue'
export default {
  components: {
    IconKebab
  },
  props: {
    template: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      isShowOption: false
    }
  },
  methods: {
    onClickEdit () {
      this.$router.push({
        path: '/chat/template/editor',
        query: { id: this.template.uid }
      })
    }
  }
}
</script>
<style scoped>
*{
  margin: 0px;
  padding: 0px;
}
.template__card{
    border: 1px solid #E6F1EE;
    padding: 20px 16px 20px 24px;
    border-radius: 10px;
    color: #2d2d2d;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
}
.template__title{
  font-size: 16px;
  line-height: 165%;
  letter-spacing: 0px;
}
.template__message{
  color: #66738F;
  font-size: 16px;
  line-height: 165%;
  letter-spacing: 0px;
}

.text__truncate{
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
 display: block;

}
@media (max-width:1024px) {
  .text__truncate{
    max-width: 200px;
  }
}
@media (min-width:1280px) {
  .text__truncate{
    max-width: 300px !important;
  }
}
@media (min-width:1440px) {
  .text__truncate{
    max-width: 400px !important;
  }
}
@media (min-width:1680px) {
  .text__truncate{
    max-width: 500px !important;
  }
}
.modal__option{
  position: absolute;
  background-color: #ffff;
  border: 1px solid #384E961A;
  box-shadow: 0px -2px 5px #384E960D;
  min-width: 100px;
  right: 0%;
  top: 100%;
  padding: 10px 12px;
  border-radius: 8px;
}
.edit__btn:hover{
  color: #08A081;
}
</style>
