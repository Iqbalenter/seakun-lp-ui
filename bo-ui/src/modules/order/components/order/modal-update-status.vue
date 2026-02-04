<template>
  <Modal :is-show="showModalUpdateStatus" :title="`Edit Status Order ${dataOrder.orderNumber}`" @onClose="onClose">
    <div class="my-2">
      <SelectOptions
        :data-list="statusList"
        :error="errorStatusList"
        label="Choose Status"
        name="statusList"
        @chooseOption="onClickStatusList"
      />
    </div>
    <div class="modal-footer justify-content-between">
      <Button
        @click="onClose"
      >
        Close
      </button>
      <Button
        type="button"
        variant="primary"
        :is-loading="isLoading"
        :disabled="!status"
        @click="onSubmitUpdateStatus"
      >
        Save
      </button>
    </div>
  </Modal>
</template>

<script>
import Button from 'components/button'
import { Modal } from 'components/modal'
import { mapActions, mapGetters } from 'vuex'
import SelectOptions from 'components/input/select-options'

export default {
  components: {
    Button,
    Modal,
    SelectOptions
  },
  data: () => ({
    status: null,
    errorStatusList: {
      isError: false,
      message: 'This field is required'
    },
    statusList: [
      {
        text: 'Register',
        value: 1
      },
      {
        text: 'Waiting for follow-up',
        value: 7
      },
      // {
      //   text: 'Waiting for confirmation',
      //   value: 2
      // },
      {
        text: 'Active',
        value: 3
      },
      {
        text: 'Pending',
        value: 4
      }
    ]
  }),
  computed: {
    ...mapGetters({
      dataKebabUpdateStatus: 'order/getKebabUpdateStatusData'
    }),
    dataOrder () {
      return this.dataKebabUpdateStatus.data
    },
    isLoading () {
      return this.dataKebabUpdateStatus.loading
    },
    showModalUpdateStatus () {
      return this.dataKebabUpdateStatus.showModal
    }
  },
  methods: {
    ...mapActions({
      fetchKebabUpdateStatusOrder: 'order/fetchKebabUpdateStatusOrder',
      setShowModalUpdateStatus: 'order/setShowModalKebabUpdateStatus'
    }),
    onClose () {
      this.setShowModalUpdateStatus(false)
    },
    onSubmitUpdateStatus () {
      this.errorStatusList.isError = false
      if (this.status) {
        const payload = {
          status: this.status
        }
        this.fetchKebabUpdateStatusOrder({ uid: this.dataOrder.uid, payload })
      } else {
        this.errorStatusList.isError = true
      }
    },
    onClickStatusList (status) {
      this.status = status
    }
  }
}
</script>

  <style>

  </style>
