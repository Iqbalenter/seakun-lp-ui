<template>
  <div class="header-wrapper">
    <h4 class="header-title">
      Transaction List
    </h4>

    <Row class="row__filter">
      <Column class="col-sm-12 filter-right-section">
        <SelectOptions
          v-model="filters.orderBy"
          class="select-filter"
          title="Status"
          :data-list=" validOptions"
          variant="high"
          @chooseOption="onClickStatus"
        />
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
      </Column>
    </Row>
  </div>
</template>

<script>
import SelectOptions from 'components/input/select-options'

import {
  Row,
  Column
} from 'components/grid/'

export default {
  components: {
    Row,
    Column,
    SelectOptions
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
          text: 'Desc',
          value: 'DESC'
        },
        {
          text: 'Asc',
          value: 'ASC'
        }
      ],
      validOptions: [
        {
          text: 'Valid',
          value: 1
        },
        {
          text: 'Invalid',
          value: 0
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
    onClickSort (sort) {
      this.$emit('click-sort', sort)
    },
    onClickSelectLimit (limit) {
      this.$emit('click-limit', limit)
    },
    onClickStatus (status) {
      this.$emit('status-change', status)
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
    justify-content: start;
    gap: 12px;
}
.create-btn{
    height: 48px;
}

</style>
