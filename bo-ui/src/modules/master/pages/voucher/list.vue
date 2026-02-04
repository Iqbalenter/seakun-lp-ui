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
              Voucher
            </h1>
          </Column>
        </Row>
        <Row class="justify-content-between">
          <Column class="form-inline col-9">
            <Input
              v-model="paramsGetVoucherList.keyword"
              placeholder="search by keyword"
              class="mr-1"
              @enterKey="onSearchVoucher"
            />
            <Button variant="primary" size="md" class="float-sm-left" @click="onSearchVoucher">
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
                    @change="onSortVoucher()"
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
                    @change="onSortVoucher()"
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
                <h4>Voucher List</h4>
              </Column>
              <Column class="col-sm-6">
                <Button variant="primary" size="sm" class="float-sm-right" @click="onChangeModalCreate('CREATE')">
                  Add Voucher
                </Button>
              </Column>
            </Row>
          </template>
          <template #card-body>
            <Table
              :data-voucher="dataVoucher"
              :pagination="dataVoucher.pagination"
              :is-loading-get-list-voucher="isLoadingGetListVoucher"
              :data-voucher-list="configModalCreateVoucher.data"
              @clickPagination="clickPagination"
              @onClickUpdateVoucher="onClickUpdateVoucher"
              @onClickRemoveVoucher="onClickRemoveVoucher"
              @onSubmitUpdateVoucher="onSubmitUpdateVoucher"
            />
          </template>
        </Card>
      </Container>
      <ModalCreate
        :show-modal-create="showModalCreate"
        :is-loading-create-voucher="isLoadingCreateVoucher"
        :data-voucher="configModalCreateVoucher.data"
        :is-edit="configModalCreateVoucher.isEdit"
        @onSubmitCreateVoucher="onSubmitCreateVoucher"
        @onSubmitUpdateVoucher="onSubmitUpdateVoucher"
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
import Table from 'master/components/voucher/table'
import ModalCreate from 'master/components/voucher/modal-create'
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
  layout: 'navigation',
  middleware: ['authorize'],

  data: () => ({
    MasterService,
    paramsGetVoucherList: {
      limit: 10,
      page: 1,
      keyword: '',
      sort: '',
      order: ''
    },
    configModalCreateVoucher: {
      data: {},
      isEdit: false
    },
    configModalRemoveVoucher: {
      data: {}
    },
    dataVoucher: {},
    selectedSort: '',
    selectedLimit: '',
    showModalCreate: false,
    showModalRemove: false,
    isLoadingCreateVoucher: false,
    isLoadingGetListVoucher: true,
    isLoadingRemoveVoucher: false

  }),
  mounted () {
    this.MasterService = new MasterService(this)
    this.getVoucherList()
  },
  methods: {
    async getVoucherList () {
      this.isLoadingGetListVoucher = true
      const { MasterService, paramsGetVoucherList } = this
      try {
        const fetchVoucerList = await MasterService.getVoucher(paramsGetVoucherList)
        if (fetchVoucerList.data) {
          const { data, pagination } = fetchVoucerList.data
          this.dataVoucher = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchVoucerList)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingGetListVoucher = false
    },
    async onSearchVoucher () {
      this.isLoadingGetListVoucher = true
      this.dataVoucher = {}
      const { MasterService, paramsGetVoucherList } = this
      try {
        const fetchSearchVoucher = await MasterService.getVoucher(paramsGetVoucherList)
        if (fetchSearchVoucher.data) {
          const { data, pagination } = fetchSearchVoucher.data
          this.dataVoucher = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchVoucher)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingGetListVoucher = false
    },
    async onSortVoucher () {
      if (this.selectedSort === 'modifiedAsc') {
        this.paramsGetVoucherList.sort = 'modifiedAt'
        this.paramsGetVoucherList.order = 'asc'
      }
      if (this.selectedSort === 'modifiedDsc') {
        this.paramsGetVoucherList.sort = 'modifiedAt'
        this.paramsGetVoucherList.order = 'desc'
      }
      if (this.selectedSort === 'createdAsc') {
        this.paramsGetVoucherList.sort = 'createdAt'
        this.paramsGetVoucherList.order = 'asc'
      }
      if (this.selectedSort === 'createdDsc') {
        this.paramsGetVoucherList.sort = 'createdAt'
        this.paramsGetVoucherList.order = 'desc'
      }

      if (this.selectedLimit !== '') {
        this.paramsGetVoucherList.limit = parseInt(this.selectedLimit)
      }
      this.isLoadingGetListVoucher = true
      this.dataVoucher = {}
      const { MasterService, paramsGetVoucherList } = this
      try {
        const fetchSearchVoucher = await MasterService.getVoucher(paramsGetVoucherList)
        if (fetchSearchVoucher.data) {
          const { data, pagination } = fetchSearchVoucher.data
          this.dataVoucher = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchVoucher)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingGetListVoucher = false
    },
    onChangeModalCreate (type) {
      if (type === 'CREATE') {
        this.configModalCreateVoucher = {
          ...this.configModalCreateVoucher,
          isEdit: false,
          data: {}
        }
      }
      this.showModalCreate = !this.showModalCreate
    },
    onChangeModalRemove (type) {
      this.showModalRemove = !this.showModalRemove
    },
    clickPagination (item) {
      this.paramsGetVoucherList = { ...this.paramsGetVoucherList, page: item }
      this.getVoucherList()
    },
    async onClickUpdateVoucher (voucherItem) {
      const { MasterService } = this
      this.isLoadingCreateVoucher = true
      try {
        const fetchCreateVoucher = await MasterService.getVoucherById(voucherItem.uid)
        if (fetchCreateVoucher.status === 200) {
          this.configModalCreateVoucher = {
            data: fetchCreateVoucher.data.data,
            isEdit: true
          }
          this.showModalCreate = true
        } else {
          throw new Error(fetchCreateVoucher)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingCreateVoucher = false
    },
    async onClickRemoveVoucher (voucherItem) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Delete Voucher',
        message: `Are you sure you want to delete this Voucher ${voucherItem.code}`,
        okButton: 'Delete'
      })
      // If you throw an error, the method will terminate here unless you surround it wil try/catch
      if (confirmation) {
        this.onSubmitRemoveVoucher(voucherItem)
      }
    },
    async onSubmitCreateVoucher (params) {
      const { MasterService } = this
      this.isLoadingCreateVoucher = true
      try {
        const fetchCreateVoucher = await MasterService.createVoucher(params)
        if (fetchCreateVoucher.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'New Voucher is created', color: 'bg-success', title: 'Success' })
          this.getVoucherList()
        } else {
          throw new Error(fetchCreateVoucher)
        }
      } catch (error) {
        this.showModalCreate = false

        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.log(error)
      }
      this.isLoadingCreateVoucher = false
    },
    async onSubmitUpdateVoucher (params) {
      const { MasterService } = this
      this.isLoadingCreateVoucher = true
      try {
        const fetchCreateVoucher = await MasterService.updateVoucher(params.uid, params)
        if (fetchCreateVoucher.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'Voucher is updated successfully', color: 'bg-success', title: 'Success' })
          this.getVoucherList()
        } else {
          throw new Error(fetchCreateVoucher)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.log(error)
      }
      this.isLoadingCreateVoucher = false
    },
    async onSubmitRemoveVoucher (item) {
      const { MasterService } = this
      this.$loadingBar.showLoading()

      try {
        const fetchDeleteVoucher = await MasterService.deleteVoucher(item.uid)
        if (fetchDeleteVoucher.data) {
          this.$notifier.showMessage({ content: 'Voucher is Deleted', color: 'bg-success', title: 'Success' })
          this.getVoucherList()
          console.log()
        } else {
          throw new Error(fetchDeleteVoucher)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.$loadingBar.hideLoading()
    },
    ...mapActions('Voucher', [
      'fetchPost' // -> this.foo()
    ])
  }
}
</script>

<style>

</style>
