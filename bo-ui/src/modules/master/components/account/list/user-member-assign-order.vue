<template>
  <Modal :is-show="showModalMemberAssignOrder" title="Assign Order" @onClose="onChangeModalAssignOrder">
    <Row>
      <Column>
        <p> Order (search by order number / email)</p>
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
        <div v-if="requireProfileName(providerSlug, selectedOrder)">
          <Input
            v-model="profileName"
            class="my-2"
            :error="errorProfileName"
            label="Profile Name"
            name="profileName"
          />
        </div>
        <div v-if="requireProfilePassword(providerSlug, selectedOrder)">
          <Input
            v-model="profilePassword"
            class="my-2"
            :error="errorProfilePassword"
            label="Pin Profile"
            name="profilePassword"
          />
        </div>
        <div class="font-italic text-danger text-sm">
          <p v-show="errorTypePackage">
            *{{ errorTypePackage }}
          </p>
          <p v-show="errorProvider">
            *{{ errorProvider }}
          </p>
        </div>
        <div class="white-space" />
      </Column>
    </Row>
    <template #modal-footer>
      <div class="w-100 d-flex justify-content-between">
        <SwipeButton :disabled="selectedOrder == null || !selectedOrder.uid" confirm-label="Assign and activate" swipe-width="220px" @click="onSaveAssignOrder('active')" />
        <Button
          :disabled="selectedOrder == null || !selectedOrder.uid"
          @click="onSaveAssignOrder"
        >
          Assign
        </Button>
      </div>
    </template>
  </Modal>
</template>

<script>
import Button from 'components/button'
import Input from 'components/input/input'
import OrderServices from 'order/services'
import debounce from 'shared/helper/utils/debounce'
import { Modal } from 'components/modal'
import {
  Row,
  Column
} from 'components/grid/'
import SwipeButton from 'components/button/swipe-button'

export default {
  name: 'ModalCreat',
  components: {
    Button,
    Modal,
    Row,
    Column,
    Input,
    SwipeButton
  },
  props: {
    isNetflix: {
      type: Boolean,
      default: false
    },
    showModalMemberAssignOrder: {
      type: Boolean,
      default: false
    },
    dataMember: {
      type: Object,
      default: () => ({})
    },
    memberUid: {
      type: String,
      default: ''
    },
    providerSlug: {
      type: String,
      default: ''
    }
  },
  data: () => ({
    OrderServices,
    optionsOrder: [],
    selectedOrder: {},
    errorProfileName: '',
    errorProfilePassword: '',
    errorTypePackage: '',
    errorProvider: '',
    profileName: '',
    profilePassword: ''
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
      this.errorTypePackage = ''
      this.errorProvider = ''

      // Reset all form data when modal closes
      this.profileName = ''
      this.profilePassword = ''
      this.errorProfileName = ''
      this.errorProfilePassword = ''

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
    requireProfileName (slug, order) {
      const paymentCycle = order?.payment?.paymentCycle

      return paymentCycle === 1 && ['netflix'].includes(slug)
    },
    requireProfilePassword (slug, dataOrder) {
      const paymentCycle = dataOrder?.payment?.paymentCycle

      return paymentCycle === 1 && ['netflix'].includes(slug)
    },
    onSaveAssignOrder (orderStatus) {
      let isValid = true

      if (this.dataMember.isHost !== this.selectedOrder.package.isHost) {
        if (this.dataMember.isHost === 1) {
          this.errorTypePackage = "The order type you chosed doesn't match the userhost type slot. Please choose userhost type order"
        } else {
          this.errorTypePackage = "The order type you chosed doesn't match the reguler type slot. Please choose reguler type order"
        }
        isValid = false
      } else if (this.dataMember.providerUid !== this.selectedOrder.packageVariant.providerUid) {
        this.errorProvider = "The order you chosed doesn't match the group provider. Please choose order with the same provider"
        isValid = false
      } else {
        let payload = {
          accountUid: this.dataMember.accountUid,
          accountGroupUid: this.dataMember.uid,
          orderUid: this.selectedOrder ? this.selectedOrder.uid : null,
          orderNumber: this.selectedOrder.orderNumber
          // isPo: this.selectedOrder ? this.selectedOrder.package.isPo : null,
          // isSetToActive: orderStatus === 'active'
        }
        if (this.profileName) {
          payload.profileName = this.profileName
        }
        if (this.profilePassword) {
          payload.profilePassword = this.profilePassword
        }

        if (this.requireProfileName(this.providerSlug, this.selectedOrder) && !this.profileName) {
          this.errorProfileName = 'this field is required'
          isValid = false
        }
        if (this.requireProfilePassword(this.providerSlug, this.selectedOrder) && !this.profilePassword) {
          this.errorProfilePassword = 'this field is required'
          isValid = false
        }

        if (isValid) {
          payload = {
            ...payload,
            setActive: orderStatus === 'active'
          }
          this.profileName = ''
          this.profilePassword = ''
          this.errorProfileName = ''
          this.errorProfilePassword = ''
          this.$emit('onSaveAssignOrder', payload)
        }
      }
    }
  }
}
</script>

<style>
.white-space {
  width: 100%;
  height: 30px;
}
</style>
