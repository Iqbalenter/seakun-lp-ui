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
                  <a href="#">Provider</a>
                </li>
              </ol>
            </nav>
          </Column>
        </Row> -->
        <Row>
          <Column class="col-sm-6">
            <h1 class="m-0 text-dark mb-2">
              Provider
            </h1>
          </Column>
        </Row>
        <Row class="justify-content-between">
          <Column class="form-inline col-9">
            <Input
              v-model="paramsGetProviderList.keyword"
              placeholder="search by keyword"
              class="mr-1"
              @enterKey="onSearchProvider"
            />
            <Button variant="primary" size="md" class="float-sm-left" @click="onSearchProvider">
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
                    @change="onSortProvider()"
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
                    @change="onSortProvider()"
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
                <h4>Provider List</h4>
              </Column>
              <Column class="col-sm-6">
                <Button variant="primary" size="sm" class="float-sm-right" @click="onChangeModalCreate('CREATE')">
                  Add Provider
                </Button>
              </Column>
            </Row>
          </template>
          <template #card-body>
            <Table
              :data-provider="dataProvider"
              :pagination="dataProvider.pagination"
              :is-loading-get-list-provider="isLoadingGetListProvider"
              @clickPagination="clickPagination"
              @onClickUpdateProvider="onClickUpdateProvider"
              @onClickRemoveProvider="onClickRemoveProvider"
              @onSubmitUpdateProvider="onSubmitUpdateProvider"
            />
          </template>
        </Card>
      </Container>
      <ModalCreate
        :show-modal-create="showModalCreate"
        :is-loading-create-provider="isLoadingCreateProvider"
        :data-provider="configModalCreateProvider.data"
        :is-edit="configModalCreateProvider.isEdit"
        @onSubmitCreateProvider="onSubmitCreateProvider"
        @onSubmitUpdateProvider="onSubmitUpdateProvider"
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
import Table from 'master/components/provider/table'
import ModalCreate from 'master/components/provider/modal-create'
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
  name: 'Package',
  components: {
    Container,
    Row,
    Column,
    Card,
    Table,
    Input,
    Button,
    ModalCreate,
    ModalConfirmation
  },
  layout: 'navigation',
  middleware: ['authorize'],

  data: () => ({
    MasterService,
    paramsGetProviderList: {
      limit: 10,
      page: 1,
      keyword: '',
      sort: '',
      order: ''
    },
    configModalCreateProvider: {
      data: {},
      isEdit: false
    },
    configModalRemoveProvider: {
      data: {}
    },
    dataProvider: {},
    selectedSort: '',
    selectedLimit: '',
    showModalCreate: false,
    showModalRemove: false,
    isLoadingCreateProvider: false,
    isLoadingRemoveProvider: false,
    isLoadingGetListProvider: true

  }),
  mounted () {
    this.MasterService = new MasterService(this)
    this.getProviderList()
    this.fetchPost()
  },
  methods: {
    async getProviderList () {
      this.isLoadingGetListProvider = true
      const { MasterService, paramsGetProviderList } = this
      try {
        const fetchProviderList = await MasterService.getProvider(paramsGetProviderList)
        if (fetchProviderList.data) {
          const { data, pagination } = fetchProviderList.data
          this.dataProvider = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchProviderList)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingGetListProvider = false
    },
    async onSearchProvider () {
      this.isLoadingGetListProvider = true
      this.dataProvider = {}
      const { MasterService, paramsGetProviderList } = this
      try {
        const fetchSearchProvider = await MasterService.getProvider(paramsGetProviderList)
        if (fetchSearchProvider.data) {
          const { data, pagination } = fetchSearchProvider.data
          this.dataProvider = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchProvider)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingGetListProvider = false
    },
    async onSortProvider () {
      if (this.selectedSort === 'modifiedAsc') {
        this.paramsGetProviderList.sort = 'modifiedAt'
        this.paramsGetProviderList.order = 'asc'
      }
      if (this.selectedSort === 'modifiedDsc') {
        this.paramsGetProviderList.sort = 'modifiedAt'
        this.paramsGetProviderList.order = 'desc'
      }
      if (this.selectedSort === 'createdAsc') {
        this.paramsGetProviderList.sort = 'createdAt'
        this.paramsGetProviderList.order = 'asc'
      }
      if (this.selectedSort === 'createdDsc') {
        this.paramsGetProviderList.sort = 'createdAt'
        this.paramsGetProviderList.order = 'desc'
      }

      if (this.selectedLimit !== '') {
        this.paramsGetProviderList.limit = parseInt(this.selectedLimit)
      }
      this.isLoadingGetListProvider = true
      this.dataProvider = {}
      const { MasterService, paramsGetProviderList } = this
      try {
        const fetchSearchProvider = await MasterService.getProvider(paramsGetProviderList)
        if (fetchSearchProvider.data) {
          const { data, pagination } = fetchSearchProvider.data
          this.dataProvider = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchProvider)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingGetListProvider = false
    },
    onChangeModalCreate (type) {
      if (type === 'CREATE') {
        this.configModalCreateProvider = {
          ...this.configModalCreateProvider,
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
      this.paramsGetProviderList = { ...this.paramsGetProviderList, page: item }
      this.getProviderList()
    },
    async onClickUpdateProvider (providerItem) {
      const { MasterService } = this
      this.isLoadingCreateProvider = true
      try {
        const fetchUpdateProvider = await MasterService.getProviderById(providerItem.uid)
        if (fetchUpdateProvider.status === 200) {
          this.configModalCreateProvider = {
            data: fetchUpdateProvider.data.data,
            isEdit: true
          }
          this.showModalCreate = true
        } else {
          throw new Error(fetchUpdateProvider)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingCreateProvider = false
    },
    async onClickRemoveProvider (providerItem) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Delete Provider',
        message: `Are you sure you want to delete this Provider: ${providerItem.name}`,
        okButton: 'Delete'
      })
      // If you throw an error, the method will terminate here unless you surround it wil try/catch
      if (confirmation) {
        this.onSubmitRemoveProvider(providerItem)
      }
    },
    async onSubmitCreateProvider (params) {
      const { MasterService } = this
      this.isLoadingCreateProvider = true
      try {
        const fetchCreateProvider = await MasterService.createProvider(params)
        if (fetchCreateProvider.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'New Provider is created', color: 'bg-success', title: 'Success' })
          this.getProviderList()
        } else {
          throw new Error(fetchCreateProvider)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.log(error)
      }
      this.isLoadingCreateProvider = false
    },
    async onSubmitUpdateProvider (params) {
      const { MasterService } = this
      this.isLoadingCreateProvider = true
      try {
        const fetchCreateProvider = await MasterService.updateProvider(params.uid, params)
        if (fetchCreateProvider.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'Provider is updated successfully', color: 'bg-success', title: 'Success' })
          this.getProviderList()
        } else {
          throw new Error(fetchCreateProvider)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.log(error)
      }
      this.isLoadingCreateProvider = false
    },
    async onSubmitRemoveProvider (item) {
      const { MasterService } = this
      this.$loadingBar.showLoading()

      try {
        const fetchDeleteProvider = await MasterService.deleteProvider(item.uid)
        if (fetchDeleteProvider.data) {
          this.$notifier.showMessage({ content: 'Provider is Deleted', color: 'bg-success', title: 'Success' })
          this.getProviderList()
        } else {
          throw new Error(fetchDeleteProvider)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.$loadingBar.hideLoading()
    },
    ...mapActions('Provider', [
      'fetchPost' // -> this.foo()
    ])
  }
}
</script>

<style>

</style>
