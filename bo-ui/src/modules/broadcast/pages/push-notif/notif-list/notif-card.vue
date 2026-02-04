<template>
  <div class="notif__card">
    <header class="d-flex justify-content-between">
      <section>
        <div style="text-transform: capitalize; gap:10px" class="d-flex">
          <Labels class="label-green" variant="white" :text="notif.type" />
          <Labels variant="gray" :text="createdAt" />
        </div>
      </section>

      <Button
        style="padding: 4px; padding-top: 2px;"
        @click="$emit('onClickEdit', notif)"
      >
        <IconEdit color="white" />
      </Button>
    </header>
    <div class="mt-2">
      <p class="notif__title">
        {{ notif.title }}
      </p>
      <p class="text__content " v-html="notif.content" />
      <a v-if="notif.redirectUrl" class="text-sm" :href="notif.redirectUrl" target="_blank" rel="noopener noreferrer">
        {{ notif.redirectUrl }}
      </a>
    </div>
  </div>
</template>

<script>
import Labels from 'components/label'
import moment from 'moment/moment'
import Button from 'components/button'
import IconEdit from 'shared/components/icon/edit.vue'

export default {
  components: {
    Labels,
    Button,
    IconEdit
  },
  props: {
    notif: {
      type: Object,
      default: () => {}
    }
  },
  computed: {
    createdAt () {
      const { createdAt } = this.notif
      if (createdAt) {
        return moment.unix(createdAt).format('LL')
      }
      return ''
    }
  }
}
</script>
<style scoped>
*{
    margin: 0;
    padding: 0;
}
.notif__card{
    padding: 12px;
    border: 1px solid rgb(209, 203, 203);
    border-radius: 10px;
}
.notif__title{
    font-weight: 700;
    font-size: 16px;
}
.text__content{
    font-size: 14px;
    margin-top: 4px;
}
.label-green {
  background-color: green !important;
  color: white !important;
}
</style>
