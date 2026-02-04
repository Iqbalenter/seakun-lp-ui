<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <!-- <Row>
          <Column class="col-sm-6">
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb">
                <li class="breadcrumb-item">
                  <a href="/">Home</a>
                </li>
                <li class="breadcrumb-item">
                  <a href="#">Voucher</a>
                </li>
              </ol>
            </nav>
          </Column>
        </Row> -->
        <Row>
          <Column class="col-sm-6 mb-2">
            <h1 class="m-0 text-dark">
              Payment
            </h1>
          </Column>
        </Row>
        <Row class="justify-content-between">
          <Column class="form-inline col-9">
            <Input
              v-model="paramsGetPaymentList.keyword"
              placeholder="search by keyword"
              class="mr-1"
              @enterKey="onSearchPayment"
            />
            <Button variant="primary" size="md" class="float-sm-left" @click="onSearchPayment">
              Search
            </Button>
          </Column>
          <Column class="justify-content-end float-right d-flex">
            <Row>
              <Column class="col-7">
                <form>
                  <select
                    v-model="selectedSort"
                    size="1"
                    class="form-control"
                    @change="onSortPayment()"
                  >
                    <option value="" disabled hidden>
                      Sort list
                    </option>
                    <option value="modifiedAsc">
                      Modified Asc
                    </option>
                    <option value="modifiedDsc">
                      Modified Dsc
                    </option>
                    <option value="createdAsc">
                      Created Asc
                    </option>
                    <option value="createdDsc">
                      Created Dsc
                    </option>
                  </select>
                </form>
              </Column>
              <Column class="col-5">
                <form>
                  <select
                    v-model="selectedLimit"
                    size="1"
                    class="form-control"
                    @change="onSortPayment()"
                  >
                    <option value="" disabled hidden>
                      1-10
                    </option>
                    <option value="10">
                      1-10
                    </option>
                    <option value="20">
                      1-20
                    </option>
                    <option value="40">
                      1-40
                    </option>
                    <option value="80">
                      1-80
                    </option>
                  </select>
                </form>
              </Column>
            </Row>
          </Column>
        </Row>
      </Container>
    </div>
    <section class="content">
      <Container fluid>
        <Card>
          <template #card-header>
            <Row>
              <Column class="col-sm-6">
                <h4>Payment List</h4>
              </Column>
              <Column class="col-sm-6">
                <Button variant="primary" size="sm" class="float-sm-right" @click="onChangeModalCreate('CREATE')">
                  Add Payment
                </Button>
              </Column>
            </Row>
          </template>
          <template #card-body>
            <Table
              :data-payment="dataPayment"
              :pagination="dataPayment.pagination"
              :is-loading-get-list-payment="isLoadingGetListPayment"
              :data-payment-list="configModalCreatePayment.data"
              @clickPagination="clickPagination"
              @onClickUpdatePayment="onClickUpdatePayment"
              @onClickRemovePayment="onClickRemovePayment"
              @onSubmitUpdatePayment="onSubmitUpdatePayment"
            />
          </template>
        </Card>
      </Container>
      <ModalCreate
        :show-modal-create="showModalCreate"
        :is-loading-create-payment="isLoadingCreatePayment"
        :is-loading-get-list-referential="isLoadingGetListReferential"
        :data-payment="configModalCreatePayment.data"
        :data-detail-referential="dataReferential"
        :is-edit="configModalCreatePayment.isEdit"
        @onSubmitCreatePayment="onSubmitCreatePayment"
        @onSubmitUpdatePayment="onSubmitUpdatePayment"
        @onChangeModalCreate="onChangeModalCreate"
      />
      <ModalConfirmation
        ref="modalConfirmation"
      />
    </section>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import Table from 'master/components/payment/table'
import ModalCreate from 'master/components/payment/modal-create'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import Card from 'components/card/card'
import Button from 'components/button'
import Input from 'components/input/input'
import MasterService from 'master/services'
import { ModalConfirmation } from 'components/modal'
import paramQueryUrl from 'helper/mixin/paramQueryUrl'

export default {
  name: 'Voucher',
  components: {
    Container,
    Row,
    Column,
    Card,
    Table,
    ModalCreate,
    Button,
    Input,
    ModalConfirmation
  },
  mixins: [paramQueryUrl('paramsGetPaymentList')],
  layout: 'navigation',
  middleware: ['authorize'],

  data: () => ({
    MasterService,
    paramsGetPaymentList: {
      limit: 10,
      page: 1,
      keyword: '',
      sort: '',
      order: ''
    },
    paramsGetReferentialList: {
      limit: 200,
      page: 1
    },
    configModalCreatePayment: {
      data: {},
      isEdit: false
    },
    configModalRemoveVoucher: {
      data: {}
    },
    dataPayment: {},
    dataReferential: {},
    selectedSort: '',
    selectedLimit: '',
    showModalCreate: false,
    showModalRemove: false,
    isLoadingCreatePayment: false,
    isLoadingGetListPayment: true,
    isLoadingGetListReferential: true,
    isLoadingRemoveVoucher: false

  }),
  mounted () {
    this.MasterService = new MasterService(this)
    this.getPaymentList()
    this.getReferentialList()
  },
  methods: {
    async getReferentialList () {
      this.isLoadingGetListReferential = true
      const { MasterService, paramsGetReferentialList } = this
      try {
        const fetchReferentialList = await MasterService.getReferential(paramsGetReferentialList)
        if (fetchReferentialList.data) {
          const { data, pagination } = fetchReferentialList.data
          this.dataReferential = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchReferentialList)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingGetListReferential = false
    },
    async getPaymentList () {
      this.isLoadingGetListPayment = true
      const { MasterService, paramsGetPaymentList } = this
      // console.log(MasterService)
      try {
        const fetchPaymentList = await MasterService.getPayment(paramsGetPaymentList)
        if (fetchPaymentList.data) {
          const { data, pagination } = fetchPaymentList.data
          this.dataPayment = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchPaymentList)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingGetListPayment = false
    },
    async onSearchPayment () {
      this.isLoadingGetListPayment = true
      this.dataPayment = {}
      const { MasterService, paramsGetPaymentList } = this
      try {
        const fetchSearchPayment = await MasterService.getPayment(paramsGetPaymentList)
        if (fetchSearchPayment.data) {
          const { data, pagination } = fetchSearchPayment.data
          this.dataPayment = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchPayment)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingGetListPayment = false
    },
    async onSortPayment () {
      const params = {}

      if (this.selectedSort === 'modifiedAsc') {
        params.sort = 'modifiedAt'
        params.order = 'asc'
      }
      if (this.selectedSort === 'modifiedDsc') {
        params.sort = 'modifiedAt'
        params.order = 'desc'
      }
      if (this.selectedSort === 'createdAsc') {
        params.sort = 'createdAt'
        params.order = 'asc'
      }
      if (this.selectedSort === 'createdDsc') {
        params.sort = 'createdAt'
        params.order = 'desc'
      }

      if (this.selectedLimit) {
        params.limit = parseInt(this.selectedLimit)
      }
      this.paramsGetPaymentList = { ...this.paramsGetPaymentList, ...params }

      this.isLoadingGetListPayment = true
      this.dataPayment = {}
      const { MasterService, paramsGetPaymentList } = this
      try {
        const fetchSearchPayment = await MasterService.getPayment(paramsGetPaymentList)
        if (fetchSearchPayment.data) {
          const { data, pagination } = fetchSearchPayment.data
          this.dataPayment = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchPayment)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingGetListPayment = false
    },
    onChangeModalCreate (type) {
      if (type === 'CREATE') {
        this.configModalCreatePayment = {
          ...this.configModalCreatePayment,
          isEdit: false,
          data: {}
        }
      }
      this.showModalCreate = !this.showModalCreate
      // this.getReferentialList()
    },
    onChangeModalRemove (type) {
      this.showModalRemove = !this.showModalRemove
    },
    clickPagination (item) {
      this.paramsGetPaymentList = { ...this.paramsGetPaymentList, page: item }
      this.getPaymentList()
    },
    async onClickUpdatePayment (paymentItem) {
      // this.getReferentialList()
      const { MasterService } = this
      this.isLoadingCreatePayment = true
      try {
        const fetchCreatePayment = await MasterService.getPaymentById(paymentItem.uid)
        if (fetchCreatePayment.status === 200) {
          this.configModalCreatePayment = {
            data: fetchCreatePayment.data.data,
            isEdit: true
          }
          this.showModalCreate = true
        } else {
          throw new Error(fetchCreatePayment)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingCreatePayment = false
    },
    async onClickRemovePayment (paymentItem) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Delete Payment',
        message: `Are you sure you want to delete this Payment ${paymentItem.value}`,
        okButton: 'Delete'
      })
      // If you throw an error, the method will terminate here unless you surround it wil try/catch
      if (confirmation) {
        this.onSubmitRemovePayment(paymentItem)
      }
    },
    async onSubmitCreatePayment (params) {
      const { MasterService } = this
      this.isLoadingCreatePayment = true
      try {
        const fetchCreatePayment = await MasterService.createPayment(params)
        if (fetchCreatePayment.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'New Payment is created', color: 'bg-success', title: 'Success' })
          this.getPaymentList()
        } else {
          throw new Error(fetchCreatePayment)
        }
      } catch (error) {
        this.showModalCreate = false

        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.log(error)
      }
      this.isLoadingCreatePayment = false
    },
    async onSubmitUpdatePayment (params) {
      const { MasterService } = this
      this.isLoadingCreatePayment = true
      try {
        const fetchCreatePayment = await MasterService.updatePayment(params.uid, params)
        if (fetchCreatePayment.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'Payment is updated successfully', color: 'bg-success', title: 'Success' })
          this.getPaymentList()
        } else {
          throw new Error(fetchCreatePayment)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.log(error)
      }
      this.isLoadingCreatePayment = false
    },
    async onSubmitRemovePayment (item) {
      const { MasterService } = this
      this.$loadingBar.showLoading()

      try {
        const fetchDeletePayment = await MasterService.deletePayment(item.uid)
        if (fetchDeletePayment.data) {
          this.$notifier.showMessage({ content: 'Payment is Deleted', color: 'bg-success', title: 'Success' })
          this.getPaymentList()
          console.log()
        } else {
          throw new Error(fetchDeletePayment)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.$loadingBar.hideLoading()
    },
    ...mapActions('Payment', [
      'fetchPost' // -> this.foo()
    ])
  }
}
</script>

<style>

</style>
