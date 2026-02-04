<template>
  <div>
    <p v-if="label" :class="labelClass">
      {{ label }}
    </p>

    <div class="transition__all mt-1 select__wrapper" :class="[isShow ?'border__bottom--none' :'']">
      <div class="d-flex justify-content-between pointer" style="gap: 20px;" @click="isShow = !isShow">
        <p class="placeholder__class">
          {{ textValue }}
        </p>
        <img
          src="../../../shared/assets/images/icon/chevron-gray.svg"
          alt="chevron"
          :class="{'rotate-90': !isShow}"
          class="transition__all"
        >
      </div>
      <div class="transition__all options__wrapper shadow" :class="[isShow ? 'height--max' :'height--0']">
        <section v-for="(item,idx) in options" :key="idx" class="item__option" @click="onClickOption(item)">
          <p>{{ item.key }}</p>
        </section>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    options: {
      type: Array,
      default: () => []
    },
    label: {
      type: String,
      default: ''
    },
    placeHolder: {
      type: String,
      default: ''
    },
    labelClass: {
      type: String,
      default: ''
    },
    initValue: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      isShow: false,
      value: {
        key: 'key',
        value: 'value'
      }
    }
  },
  computed: {
    textValue () {
      if (this.value) {
        return this.value.key
      }
      if (!this.initValue && this.placeHolder) {
        return this.placeHolder
      }
      return ''
    }
  },
  watch: {
    initValue: {
      handler (newVal) {
        if (newVal) {
          this.value = newVal
        }
      },
      immediate: true
    }
  },
  methods: {
    onClickOption (item) {
      this.value = item
      this.$emit('onSelect', item)
      this.isShow = !this.isShow
    }
  }
}
</script>
<style scoped>
*{
    margin:0;
    padding:0;
}

.select__wrapper{
    position: relative;
    background-color: #ffff;
    padding: 12px 18px;
    border-radius: 8px;
    border: 1px solid #d1d3e2;
}

.options__wrapper{
    position: absolute;
    top: 104%;
    left: -1px;
    right: -1px;
    background-color: #ffff;
    padding: 0px 12px;
    border-bottom-right-radius: 8px;
    border-bottom-left-radius: 8px;
    overflow: hidden;
    z-index: 40;

}
.options__wrapper > * + *{
    margin-top: 0.5rem;
}
.placeholder__class{
    font-size: 14px;
    color:#A0A3BD;
    overflow: hidden;
    width: 100px;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.pointer{
    cursor: pointer;
}
.height--0{
    height: 0px;
}
.height--max{
    height: max-content;
    padding-top: 8px;
    padding-bottom: 8px;
}
.border__bottom--none{
    border-bottom-left-radius: 0px !important;
    border-bottom-right-radius: 0px !important;

}
.transition__all{
    transition-property: all;
    transition-timing-function: var(--default-transition-timing-function);
    transition-duration: var(--default-transition-duration);
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 100ms;
}
.shadow{
    box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
}
.rotate-90{
    rotate: 180deg;
}
.item__option:hover{
    color: #08A081;

}
.item__option{
    cursor: pointer;

    font-size: 14px;
    color: #A0A3BD;
}
</style>
