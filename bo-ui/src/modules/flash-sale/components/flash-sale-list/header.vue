<template>
  <div class="header-wrapper">
    <h4 class="header-title">
      Flash Sale
    </h4>

    <Row class="row__filter">
      <Column class="col-sm-3 column_search">
        <InputSearch
          v-model="filters.innputSearch"
          variant="border"
          placeholder="Search by name"
          @enterKey="onSearch"
        />
      </Column>
      <Column class="col-sm-9 filter-right-section">
        <SelectOptions
          v-model="filters.orderBy"
          class="select-filter"
          title="Sort By"
          :data-list="sortingOptionList"
          variant="high"
          @chooseOption="onClickSort"
        />
        <SelectOptions
          v-model="filters.limit"
          class="select-filter"
          :data-list="limitOptionList"
          variant="high"
          @chooseOption="onClickSelectLimit"
        />
        <Button class="ml-2" version="new" size="sm" add-class="create-btn" @click="$router.push('/flash-sale/form')">
          Create Flash Sale
        </Button>
      </Column>
    </Row>
  </div>
</template>

<script>
import InputSearch from 'components/input/input-search'
import SelectOptions from 'components/input/select-options'
import Button from 'components/button'

import {
  Row,
  Column
} from 'components/grid/'

export default {
  components: {
    InputSearch,
    Row,
    Column,
    SelectOptions,
    Button
  },
  data () {
    return {
      filters: {
        innputSearch: '',
        orderBy: '',
        limit: 10
      },
      sortingOptionList: [
        {
          text: 'Newest',
          value: 'desc'
        },
        {
          text: 'Oldest',
          value: 'asc'
        }
      ],
      limitOptionList: [
        {
          text: '1-10',
          value: 10
        },
        {
          text: '1-20',
          value: 20
        },
        {
          text: '1-50',
          value: 50
        }
      ]
    }
  },
  methods: {
    onSearch () {
      this.$emit('search', this.filters.innputSearch)
    },
    onClickSort (sort) {
      this.$emit('click-sort', sort)
    },
    onClickSelectLimit (limit) {
      this.$emit('click-limit', limit)
    }
  }
}
</script>
<style scoped>

.header-wrapper{
    background-color: #DBEFEC;
    padding: 19px 26px 30px;
    width: 100%;
    border-top-left-radius: 12px;
    border-top-right-radius: 12px;
}
.header-title{
    font-size: 24px;
    color: #2d2d2d;
    font-weight: 500;
    letter-spacing: -0.25px;
    line-height: 140%;
}
.row__filter{
    height: 40px;
    display: flex;
    align-items: stretch;
}
.column_search{
    margin: 0px;
    display: flex;
    align-items: start;
    margin-top: -23px;
}
.select-filter{
    display: flex;
    align-items: stretch;
    width: 120px;
    height: 30px !important;
}
.filter-right-section{
    display: flex;
    justify-content: end;
    gap: 12px;
}
.create-btn{
    height: 48px;
}

</style>
