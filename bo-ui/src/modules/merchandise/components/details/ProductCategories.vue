<template>
  <div>
    <p>
      Categories
    </p>
    <div v-if="categoryList.length > 0" class="categories___wrapper">
      <section v-for="(item, index) in categoryList" :key="index">
        <input
          :id="item.name"
          type="checkbox"
          :name="item.name"
          :checked="isCheked(item)"
          @change="handleCheckboxChange($event,item)"
        >
        <label :for="item.name" style="cursor: pointer;">{{ item.name }}</label>
      </section>
    </div>
  </div>
</template>

<script>

import MasterService from '../../services/master'
export default {

  props: {
    productCategories: {
      type: Array,
      default: () => []
    }
  },
  data () {
    return {
      MasterService,
      categoryList: [],
      selectedCategories: [],
      isFetchingCategories: true,
      gerCategoriesParams: {
        page: 1,
        limit: 100
      }
    }
  },
  watch: {
    productCategories: {
      handler (newVal) {
        if (newVal) {
          this.selectedCategories = newVal
        }
      }

    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
    this.getCategoryList()
  },
  methods: {
    async getCategoryList () {
      try {
        this.isFetchingCategories = true
        if (this.categoryList.length === 0) {
          const getRes = await this.MasterService.getCategories(this.gerCategoriesParams)
          const { data } = getRes.data
          if (data) {
            this.categoryList = data
          }
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isFetchingCategories = false
      }
    },
    isCheked ({ uid }) {
      return this.selectedCategories.some(item => item.uid === uid)
    },
    handleCheckboxChange (event, item) {
      if (event.target.checked) {
        this.selectedCategories.push(item)
        this.$emit('onChange', this.selectedCategories)
      } else {
        this.selectedCategories = this.selectedCategories.filter(category => category.uid !== item.uid)
        this.$emit('onChange', this.selectedCategories)
      }
    }
  }
}
</script>
<style scoped>
.categories___wrapper{
  display: flex;
  gap: 13px;
  flex-wrap: wrap;
}
</style>
