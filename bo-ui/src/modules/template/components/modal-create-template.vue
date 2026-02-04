<template>
  <Modal :is-show="showModalCreateTemplate" size="modal-lg" title="Add New Template" @onClose="onClose">
    <div class="">
      <Row>
        <Column>
          <div class="mb-2">
            <SelectOptions
              v-model="dataTemplate.providerUid"
              :data-list="providerList"
              :error="errorProvider"
              label="Provider"
              name="provider"
            />
          </div>
          <div class="my-2">
            <SelectOptions
              :data-list="ORDER_STATUS_DETAIL"
              :error="errorStatus"
              label="Order Status"
              name="orderStatus"
              @chooseOption="onClickStatus"
            />
          </div>
          <Toggle
            v-model="dataTemplate.isHost"
            name="isHost"
            class="my-2"
            label="Userhost"
            :true-value="1"
            :false-value="0"
            :checked="dataTemplate.isHost === 1"
          />
          <Toggle
            v-model="dataTemplate.isPo"
            class="my-2"
            name="isPo"
            label="Pre-Order"
            :true-value="1"
            :false-value="0"
            :checked="dataTemplate.isPo === 1"
          />
        </Column>
        <Column>
          <div class="var-container">
            <div class="px-3 variable">
              <p v-for="(variable, id) in dataVariables" :key="id" role="button" @click="clickCopyHandler(variable)">
                {{ variable }}
              </p>
            </div>
          </div>
        </Column>
      </Row>
      <Row>
        <Column>
          <div>
            <textarea
              v-model="dataTemplate.template"
              class="form-control my-2 w-100"
              rows="8"
              placeholder="Input template..."
            />
            <p v-if="isErrorTemplate" class="text-xs text-danger mt-m1">
              This field is required
            </p>
          </div>
        </Column>
      </Row>
    </div>
    <div class="button-chat-user d-flex float-right w-50">
      <Button variant="outline-primary" class="w-50 mr-2" @click="$emit('onClose')">
        Cancel
      </Button>
      <Button :is-loading="isLoading" variant="primary" class="w-50" @click="createTemplate">
        Save
      </Button>
    </div>
  </Modal>
</template>

<script>
import { ORDER_STATUS_DETAIL } from 'template/constant/referential.js'
import Button from 'components/button'
import Toggle from 'components/input/togle'
import SelectOptions from 'components/input/select-options'
import { Modal } from 'components/modal'
import {
  Row,
  Column
} from 'components/grid/'

export default {
  name: 'ModalChatUser',
  components: {
    Button,
    Modal,
    Column,
    Row,
    SelectOptions,
    Toggle
  },
  props: {
    showModalCreateTemplate: {
      type: Boolean,
      default: false
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    providerList: {
      type: Array,
      default: () => ([])
    },
    dataVariables: {
      type: Array,
      default: () => ([])
    }
  },
  data () {
    return {
      dataTemplate: {
        providerUid: '',
        type: 'WA',
        isHost: 0,
        isPo: 0,
        orderStatusId: null,
        extentionCode: 'NONE',
        template: ''
      },
      ORDER_STATUS_DETAIL,
      errorProvider: {
        isError: false,
        message: 'This field is required'
      },
      errorStatus: {
        isError: false,
        message: 'This field is required'
      },
      isErrorTemplate: false,
      isValid: true
    }
  },
  mounted () {
    const { providerUid } = this.$router.history.current.params
    this.dataTemplate.providerUid = providerUid
  },
  methods: {
    onClose () {
      this.$emit('onClose')
    },
    createTemplate () {
      this.isValid = true
      if (!this.dataTemplate.providerUid) {
        this.errorProvider.isError = true
        this.isValid = false
      }
      if (!this.dataTemplate.orderStatusId) {
        this.errorStatus.isError = true
        this.isValid = false
      }
      if (!this.dataTemplate.template) {
        this.isErrorTemplate = true
        this.isValid = false
      }
      if (this.isValid) {
        this.$emit('createTemplate', this.dataTemplate)
      }
    },
    onClickStatus (status) {
      const newArr = status.split(' ')
      this.dataTemplate = {
        ...this.dataTemplate,
        orderStatusId: parseInt(newArr[0]),
        extentionCode: newArr[1]
      }
    },
    clickCopyHandler (value) {
      this.$emit('clickCopyHandler', value)
    }
  }
}
</script>

<style lang="scss" scoped>
.button-chat-user {
    padding : 10px 4px
}
.variable {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 230px;
  overflow-y: auto;
}
.var-container {
  border-radius: 10px;
  width: 100%;
  overflow: hidden;
  border: 1px solid rgb(196, 196, 196);
}
</style>
