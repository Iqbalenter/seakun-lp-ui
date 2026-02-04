<template>
  <Modal :is-show="showModalMemberAssignOrder" title="Assign Order" @onClose="onChangeModalAssignOrder">
    <Row>
      <Column>
        <p> Order </p>
        <v-select v-model="selectedOrder" label="name" :filterable="false" :options="optionsOrder" @search="onSearchOrder">
          <template slot="no-options">
            type to search email or orderId
          </template>
          <template slot="option" slot-scope="option">
            <div class="d-center">
              {{ option.orderNumber }} - {{ option.email }}
            </div>
          </template>
          <template slot="selected-option" slot-scope="option">
            <div class="selected d-center">
              {{ option.orderNumber }} - {{ option.email }}
            </div>
          </template>
        </v-select>
      </Column>
    </Row>
    <div class="modal-footer justify-content-between">
      <Button
        @click="onChangeModalAssignOrder"
      >
        Close
      </Button>
      <Button
        :disabled="selectedOrder == null || !selectedOrder.uid "
        @click="onSaveAssignOrder"
      >
        Save
      </Button>
    </div>
  </Modal>
</template>

<script>
import Button from 'components/button'
import OrderServices from 'order/services'
import debounce from 'shared/helper/utils/debounce'
import { Modal } from 'components/modal'
import Toggle from 'components/input/togle'
import { Field } from 'components/field'
import {
  Row,
  Column
} from 'components/grid/'

export default {
  name: 'ModalCreat',
  components: {
    Button,
    Modal,
    Toggle,
    Row,
    Column

  },
  props: {
    showModalMemberAssignOrder: {
      type: Boolean,
      default: false
    },
    dataMember: {
      type: Object,
      default: () => ({
        orderUid: null,
        uid: null
      })

    },
    memberUid: {
      type: String,
      default: ''
    }
  },
  data: () => ({
    OrderServices,
    optionsOrder: [],
    selectedOrder: {}
  }),
  watch: {
    showModalMemberAssignOrder (val) {
      if (val) {
        if (this.dataMember.orderUid) {
          this.fetchGetOrderByUid()
        }
      } else {
        this.selectedOrder = {}
      }
    }
  },
  mounted () {
    this.OrderServices = new OrderServices(this)
  },
  methods: {
    onChangeModalAssignOrder () {
      this.$emit('onChangeModalAssignOrder')
    },
    async fetchGetOrderByUid () {
      const { OrderServices, dataMember } = this

      try {
        const fethcOrder = await OrderServices.getOrderById(dataMember.orderUid)
        const { data } = fethcOrder
        if (data) {
          this.selectedOrder = { ...data.data }
          this.optionsOrder = [this.selectedOrder]
        }
      } catch (error) {
        console.log(error)
      }
    },
    fetchSearchOrder: debounce(async function (search, loading, vm) {
      const { OrderServices, optionsOrder } = vm
      if (search.length) {
        try {
          loading(true)
          const fethcOrder = await OrderServices.getOrder({ assign: 0, search, page: 1, limit: 10 })
          const { data } = fethcOrder
          if (data) {
            vm.optionsOrder = [...data.data]
          }
        } catch (error) {
          console.log(error)
        }
        loading(false)
      }
    }, 350),
    onSearchOrder (search, loading) {
      if (search.length) {
        this.fetchSearchOrder(search, loading, this)
      }
    },
    onSaveAssignOrder () {
      this.$emit('onSaveAssignOrder', this.dataMember.uid, this.selectedOrder ? this.selectedOrder.uid : null)
    }
  }
}
</script>

<style>

</style>
