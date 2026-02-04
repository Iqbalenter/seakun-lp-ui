/* eslint-disable no-mixed-operators */
<template>
  <nav class="float-sm-right">
    <ul :class="['pagination', { disabled: disabled }]">
      <li
        ref="navPrev"
        :class="['page-item-icon', { disabled: isValueFirst }]"
        v-on="isValueFirst ? {} : { click: goPrevious }"
      >
        <p class=" pointer">
          <font-awesome-icon icon="chevron-left" />
        </p>
      </li>

      <li v-for="(item, index) in items" :key="'paging_' + index" :class="['page-item', { active: item === page }]">
        <span
          v-if="isNaN(Number(item))"
          class="page-link"
        >{{ item }}</span>

        <a
          v-else
          class="page-link pointer"
          @click="$emit('click', item)"
        >
          {{ item }}
        </a>
      </li>

      <li
        ref="navNext"
        :class="['page-item-icon', { disabled: isValueLast }]"
        v-on="isValueLast ? {} : { click: goNext }"
      >
        <a
          :class="['pointer']"
        >
          <font-awesome-icon icon="chevron-right" />

        </a>
      </li>
    </ul>
  </nav>
</template>

<script>
const debounce = (callback, time) => {
  let timeout
  return function (...args) {
    const fnCall = () => callback.apply(this, args)
    clearTimeout(timeout)
    timeout = setTimeout(fnCall, time)
  }
}

export default {
  name: 'AppPagination',
  props: {
    page: {
      type: Number,
      default: 0
    },
    length: {
      type: Number,
      default: 0
    }
  },
  data () {
    return {
      totalVisible: 5,
      containerWidth: 768, //
      maxButtons: 0,
      disabled: false
    }
  },
  computed: {
    isValueLast () {
      return this.page >= this.length
    },

    isValueFirst () {
      return this.page <= 1
    },

    items () {
      return this.getPagination(this.page, this.length)
    }
  },

  mounted () {
    this.setMaxButtons()

    window.addEventListener('resize', this.debouncedOnResize)
  },

  beforeDestory () {
    window.removeEventListener('resize', this.debouncedOnResize)
  },

  methods: {
    goNext (e) {
      e.preventDefault()
      this.$emit('click', this.page + 1)
      this.$emit('next')
    },

    goPrevious (e) {
      e.preventDefault()
      this.$emit('click', this.page - 1)
      this.$emit('previous')
    },

    getPagination (currentPage, totalPage) {
      const current = currentPage
      const delta = 2
      const last = totalPage
      const left = current - delta
      const right = current + delta + 1
      const range = []
      const rangeWithDots = []
      let l

      for (let i = 1; i <= last; i++) {
        // eslint-disable-next-line no-mixed-operators
        if (i === 1 || i === last || i >= left && i < right) {
          range.push(i)
        }
      }

      for (const i of range) {
        if (l) {
          if (i - l === 2) {
            rangeWithDots.push(l + 1)
          } else if (i - l !== 1) {
            rangeWithDots.push('...')
          }
        }
        rangeWithDots.push(i)
        l = i
      }

      return rangeWithDots
    },

    setMaxButtons () {
      const containerWidth = this.$el && this.$el.parentElement
        ? this.$el.parentElement.clientWidth
        : window.innerWidth

      const navButton = this.$refs.navNext.getBoundingClientRect()

      // width of the items considering navItem.height = item.width
      const itemWidth = navButton.height
      const navItemsWidth = navButton.width * 2

      this.maxButtons = Math.floor(
        (containerWidth - navItemsWidth) / itemWidth
      )
    },

    debouncedOnResize: debounce(function () {
      this.setMaxButtons()
    }, 200)
  }
}
</script>

<style lang="scss" scoped>
 .page-item{
   &-icon{
     margin: 8px 48px;
     color: #2D2D2D;
   }
 }
 .page-item.active .page-link{
    z-index: 3;
    color: #fff;
    border: none;
    /* background-color: #86D0C1; */
    border-color: #86D0C1;
    background: #417465;
    border-radius: 24px;
    min-width: 32px;
    height: 29px;
    display: flex;
    align-items: center;
    margin: 5px 14px;

 }
 .page-link{
    z-index: 3;
    color: #2D2D2D;
    border: none;
    background: #FFFFFF;
    border-radius: 24px;
    min-width: 32px;
    height: 29px;
    display: flex;
    align-items: center;
    margin: 5px 14px;
 }
</style>
