<template>
  <div>
    <Row>
      <template v-if="!isLoading && !isLoadingVariable">
        <template v-if="dataTemplateList && dataTemplateList.length > 0">
          <TemplateCard
            v-for="(template, id) in dataTemplateList"
            :key="id"
            :data-template="template"
            :data-variables="dataVariables"
            @clickCopyHandler="clickCopyHandler"
            @onClickEdit="onClickEdit"
            @onClickCancel="onClickCancel"
            @editTemplate="editTemplate"
          />
        </template>
        <template v-else>
          <ListItemEmpty />
        </template>
      </template>
      <template v-else>
        <ListItemLoading />
      </template>
    </Row>
  </div>
</template>

<script>
import {
  Row,
  Column
} from 'components/grid/'
import TemplateCard from 'template/components/template-card'
import ListItemLoading from './list-item-loading'
import ListItemEmpty from './list-item-empty'

export default {
  name: 'TableCustomer',
  components: {
    Row,
    Column,
    ListItemLoading,
    ListItemEmpty,
    TemplateCard
  },
  props: {
    dataTemplateList: {
      type: Array,
      default: () => ([])
    },
    dataVariables: {
      type: Array,
      default: () => ([])
    },
    isLoading: {
      type: Boolean,
      default: true
    },
    isLoadingVariable: {
      type: Boolean,
      default: true
    }
  },
  data: () => ({
  }),
  methods: {
    clickCopyHandler (value) {
      this.$emit('clickCopyHandler', value)
    },
    onClickEdit (template) {
      this.$emit('onClickEdit', template)
    },
    onClickCancel (template) {
      this.$emit('onClickCancel', template)
    },
    editTemplate (template) {
      this.$emit('editTemplate', template)
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
