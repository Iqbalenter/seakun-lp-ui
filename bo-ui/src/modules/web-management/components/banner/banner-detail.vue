<template>
  <div>
    <section class="header__details pointer" @click="isShow = !isShow">
      <p class="title">
        Details
      </p>
      <img
        src="../../../../shared/assets/images/icon/chevron-gray.svg"
        alt="chevron"
        :class="{'rotate-90': !isShow}"
        class="transition__all"
      >
    </section>
    <div class="details__content transition__all" :class="[isShow ? 'height--max' :'height--0']">
      <section class="details__item">
        <p>Name:</p>
        <p>{{ formatText(data.name) }}</p>
      </section>
      <section class="details__item">
        <p>
          Internal URL:
        </p>
        <a v-if="data.internalURL" :href="internalUrl(data.internalURL)" class="truncate" target="_blank" rel="noopener noreferrer">
          {{ internalUrl(data.internalURL) }}
        </a>
        <p v-else class="text-primary">
          _
        </p>
      </section>
      <section class="details__item">
        <p>
          External URL:
        </p>
        <a :href="data.externalURL" class="truncate" target="_blank" rel="noopener noreferrer">
          {{ formatText(data.externalURL) }}
        </a>
      </section>
      <section>
        <p>Description:</p>
        <p class="description">
          {{ formatText(data.description) }}
        </p>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    data: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      isShow: false
    }
  },
  methods: {
    formatText (value) {
      if (value) {
        return value
      }
      return '_'
    },
    internalUrl (value) {
      if (value) {
        return `https://seakun.id${value}`
      }
    }
  }
}
</script>
<style scoped>
*{
    margin: 0;
    padding: 0;
}
.header__details{
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 8px;
}
.title{
    font-size: 14px;
    color:#A0A3BD;
}
.transition__all{
    transition-property: all;
    transition-timing-function: var(--default-transition-timing-function);
    transition-duration: var(--default-transition-duration);
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 100ms;
}
.rotate-90{
    rotate: 180deg;
}
.details__content{
    background-color: #ffff;
    padding: 0px 12px;
    font-size: 14px;
    border-radius: 8px;
    overflow: hidden;
    margin-top: 10px;
}

.details__content >  * + *{
  margin-top: 8px;
}
.height--0{
    height: 0px;
}
.height--max{
    height: max-content;
    padding-top: 8px;
    padding-bottom: 8px;
}
.truncate{
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.details__item{
  display: flex;
  gap: 8px;
  align-items: center;
  white-space: nowrap;
}
.description{
  font-size: 13px;
  color: #A0A3BD;
  font-weight: 500;
}
</style>
