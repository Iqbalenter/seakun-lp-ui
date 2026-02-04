<template>
  <div class="w-100 px-3 mb-4">
    <div class="d-flex align-items-center">
      <h2 v-if="newDataTemplate.isHost === 1">
        User Host <span>{{ statusCode(newDataTemplate.extentionCode) }}</span>
      </h2>
      <h2 v-else>
        User Reguler <span>{{ statusCode(newDataTemplate.extentionCode) }}</span>
      </h2>
      <Labels
        v-if="newDataTemplate.isPO === 1"
        variant="success"
        class="ml-3 text-lg"
        text="Pre-Order"
      />
    </div>
    <Card class="w-100 shadow-sm mt-2">
      <template #card-header>
        <div class="d-flex justify-content-between">
          <Button variant="primary" size="sm" @click="clickCopyHandler(newDataTemplate.template)">
            Copy Template
          </Button>
        </div>
      </template>
      <template #card-body>
        <div class="d-flex">
          <textarea
            v-model="newDataTemplate.template"
            style="width: 100%"
            class="form-control"
            name="template"
            rows="8"
            :disabled="!newDataTemplate.isEdit"
          />
          <div v-if="newDataTemplate.isEdit" class="px-3 variable-container">
            <p v-for="(variable, id) in dataVariables" :key="id" role="button" @click="clickCopyHandler(variable)">
              {{ variable }}
            </p>
          </div>
        </div>
      </template>
      <template #card-footer>
        <div class="d-flex justify-content-end">
          <Button v-if="!newDataTemplate.isEdit" variant="primary" size="sm" class="mr-2 btn-temp" @click="$emit('onClickEdit', newDataTemplate)">
            Edit
          </Button>
          <div v-else>
            <Button :disabled="isLoading" variant="outline-primary" size="sm" class="mr-2 btn-temp" @click="onClickCancel(newDataTemplate)">
              Cancel
            </Button>
            <Button variant="primary" size="sm" class="btn-temp" @click="saveTemplate">
              Save
            </Button>
          </div>
        </div>
      </template>
    </Card>
  </div>
</template>

<script>
import {
  Row,
  Column
} from 'components/grid/'
import Card from 'components/card/card'
import Button from 'components/button'
import Shimmer from 'components/shimmer'
import Labels from 'components/label'
export default {
  components: {
    Card,
    Button,
    Shimmer,
    Row,
    Column,
    Labels
  },
  props: {
    isLoading: {
      type: Boolean,
      default: false
    },
    dataTemplate: {
      type: Object,
      default: () => ({})
    },
    dataVariables: {
      type: Array,
      default: () => ([])
    }
  },
  data () {
    return {
      newDataTemplate: {
        uid: '',
        providerUid: '',
        type: '',
        isHost: null,
        isPO: null,
        orderStatusId: null,
        extentionCode: '',
        template: '',
        isEdit: true
      }
    }
  },
  mounted () {
    this.getDataFrom(this.dataTemplate)
  },
  methods: {
    statusCode (code) {
      if (code === 'R1') {
        return '- Reminder 1'
      } else if (code === 'R2') {
        return '- Reminder 2'
      } else if (code === 'E1') {
        return '- Extend'
      } else {
        return ''
      }
    },
    onClickCancel (dataTemplate) {
      this.newDataTemplate.template = this.dataTemplate.template
      this.$emit('onClickCancel', dataTemplate)
    },
    clickCopyHandler (value) {
      this.$emit('clickCopyHandler', value)
    },
    saveTemplate () {
      this.$emit('editTemplate', this.newDataTemplate)
    },
    getDataFrom (data) {
      let tempData = {}
      tempData = {
        ...this.newDataTemplate,
        uid: data.uid,
        providerUid: data.providerUid,
        type: data.type,
        isHost: data.isHost,
        isPO: data.isPO,
        orderStatusId: data.orderStatusId,
        extentionCode: data.extentionCode,
        template: data.template,
        isEdit: data.isEdit
      }
      this.newDataTemplate = tempData
    }
  }
}
</script>

<style>
.variable-container {
  margin-left: 20px;
  border: 1px solid rgb(196, 196, 196);
  width: 300px;
  height: 200px;
  overflow-y: auto;
}
.btn-temp {
  width: 150px;
}
</style>
