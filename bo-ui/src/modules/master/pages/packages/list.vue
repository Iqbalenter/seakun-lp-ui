<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6 mb-3">
            <h1 class="m-0 text-dark">
              Package
            </h1>
          </Column>
          <Column class="col-sm-6">
            <Button variant="primary" size="sm" class="float-sm-right" @click="$router.push('/master/packages/create')">
              Add Package
            </Button>
          </Column>
        </Row>
        <Row class="justify-content-between">
          <Column class="form-inline col-9">
            <Input
              v-model="paramGetPackageList.keyword"
              placeholder="search by keyword"
              class="mr-1"
              @enterKey="onSearchPackage"
            />
            <Button variant="primary" size="md" class="float-sm-left" @click="onSearchPackage">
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
                    @change="onSortPackage()"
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
                    @change="onSortPackage()"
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
              <Column class="col-sm-12">
                <div class="provider-container">
                  <div
                    v-for="provider in providerFilter"
                    :key="provider.id"
                  >
                    <div
                      v-if="provider.isAll"
                      :class="['icon-wrapper',{ 'is-active' : paramGetPackageList.providerUid === null}]"
                      @click="onClickTabProvider(provider)"
                    >
                      All
                    </div>
                    <div
                      v-else
                      :class="['icon-wrapper',{ 'is-active' : provider.uid === paramGetPackageList.providerUid}]"
                      @click="onClickTabProvider(provider)"
                    >
                      <img class="icon-provider" :src="`/images/icons/${provider.slug}.svg`" :alt="`icon ${provider.name}`">
                    </div>
                  </div>
                </div>
              </Column>
            </Row>
          </template>
          <template #card-body>
            <Table
              :data-package="dataPackage"
              :pagination="dataPackage.pagination"
              :is-loading-get-package-list="isLoadingGetPackageList"
              @clickPagination="clickPagination"
              @onClickUpdatePackage="onClickUpdatePackage"
              @onClickRemovePackage="onClickRemovePackage"
              @onSubmitUpdatePackage="onSubmitUpdatePackage"
              @onChangeStatusPackage="onChangeStatusPackage"
            />
          </template>
        </Card>
      </Container>
      <ModalCreate
        :show-modal-create="showModalCreate"
        :is-loading-create-package="isLoadingCreatePackage"
        :provider-list="providerList"
        :data-package="configModalCreatePackage.data"
        :is-edit="configModalCreatePackage.isEdit"
        @onSubmitCreatePackage="onSubmitCreatePackage"
        @onSubmitUpdatePackage="onSubmitUpdatePackage"
        @onChangeModalCreate="onChangeModalCreate"
      />
      <ModalConfirmation
        ref="modalConfirmation"
      />
      <ModalPackageStatus
        :show-modal-package-status="configModalPackageStatus.isShow"
        :data-package="configModalPackageStatus.data"
        :is-loading="configModalPackageStatus.isLoading"
        @onClose="onCloseModalPackageStatus"
        @onSubmitPackageStatus="onSubmitPackageStatus"
      />
    </section>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import Table from 'master/components/packages/table'
import ModalCreate from 'master/components/packages/modal-create'
import ModalPackageStatus from 'master/components/packages/modal-package-status'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import { Tabs, Tab } from 'components/tabs/'
import Card from 'components/card/card'
import Button from 'components/button'
import Input from 'components/input/input'
import MasterService from 'master/services'
import { ModalConfirmation } from 'components/modal'
import paramQueryUrl from 'helper/mixin/paramQueryUrl'

export default {
  name: 'Package',
  components: {
    Container,
    Row,
    Column,
    Card,
    Table,
    ModalCreate,
    Tabs,
    Tab,
    Button,
    Input,
    ModalConfirmation,
    ModalPackageStatus
  },
  mixins: [paramQueryUrl('paramGetPackageList')],

  layout: 'navigation',
  middleware: ['authorize'],

  data: () => ({
    MasterService,
    paramGetPackageList: {
      limit: 10,
      page: 1,
      providerUid: null,
      keyword: '',
      sort: '',
      order: ''
    },
    configModalCreatePackage: {
      data: {},
      isEdit: false
    },
    configModalRemovePackage: {
      data: {}
    },
    dataProvider: [],
    providerList: [],
    dataPackage: {},
    selectedSort: '',
    selectedLimit: '',
    showModalCreate: false,
    showModalRemove: false,
    isLoadingGetPackageList: true,
    isLoadingCreatePackage: false,
    isLoadingRemovePackage: false,
    configModalPackageStatus: {
      data: {},
      id: 0,
      isShow: false,
      isLoading: false
    }
  }),
  computed: {
    ...mapGetters({
      provider: 'Provider/getProvider'
    }),
    providerFilter () {
      return [
        {
          id: 0,
          providerUid: null,
          isAll: true
        },
        ...this.provider.list
      ]
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
    this.getPackageList()
    this.getProviderList()
  },
  methods: {
    async getPackageList () {
      this.isLoadingGetPackageList = true
      const { MasterService, paramGetPackageList } = this
      try {
        const fetchPackageList = await MasterService.getPackage(paramGetPackageList)
        if (fetchPackageList.data) {
          const { data, pagination } = fetchPackageList.data
          this.dataPackage = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchPackageList)
        }
      } catch (error) {
        console.error(error)
      }
      this.isLoadingGetPackageList = false
    },
    async onSubmitPackageStatus (payload) {
      try {
        const { MasterService } = this
        this.configModalPackageStatus = {
          ...this.configModalPackageStatus,
          isLoading: true
        }

        const fetchEditPackageStatus = await MasterService.editPackageStatus(payload.uid, payload)
        if (fetchEditPackageStatus.data) {
          if (payload.isActive === 1) {
            this.sendWishlistNotification(payload)
          }
          this.$notifier.showMessage({ content: 'Package status is updated successfully', color: 'bg-success', title: 'Success' })
          this.getPackageList()
        } else {
          throw new Error(fetchEditPackageStatus)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error(error)
      } finally {
        this.configModalPackageStatus = {
          ...this.configModalPackageStatus,
          isShow: false,
          isLoading: false
        }
      }
    },
    onCloseModalPackageStatus () {
      this.configModalPackageStatus = {
        ...this.configModalPackageStatus,
        isShow: false
      }
      const selectedPackageId = this.configModalPackageStatus.id
      this.dataPackage.list[selectedPackageId].isActive = this.dataPackage.list[selectedPackageId].isActive === 1 ? 0 : 1
    },
    onChangeStatusPackage (dataPackage) {
      this.configModalPackageStatus = {
        ...this.configModalPackageStatus,
        data: dataPackage.data,
        id: dataPackage.id,
        isShow: true
      }
    },
    async onSearchPackage () {
      this.isLoadingGetPackageList = true
      this.dataPackage = {}
      const { MasterService, paramGetPackageList } = this
      try {
        paramGetPackageList.page = 1
        const fetchSearchPackage = await MasterService.getPackage(paramGetPackageList)
        if (fetchSearchPackage.data) {
          const { data, pagination } = fetchSearchPackage.data
          this.dataPackage = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchPackage)
        }
      } catch (error) {
        console.error(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingGetPackageList = false
    },
    async onSortPackage () {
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

      if (this.selectedLimit !== '') {
        params.limit = parseInt(this.selectedLimit)
      }
      this.paramGetPackageList = { ...this.paramGetPackageList, ...params }

      this.isLoadingGetPackageList = true
      this.dataPackage = {}
      const { MasterService, paramGetPackageList } = this
      try {
        const fetchSearchPackage = await MasterService.getPackage(paramGetPackageList)
        if (fetchSearchPackage.data) {
          const { data, pagination } = fetchSearchPackage.data
          this.dataPackage = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchPackage)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingGetPackageList = false
    },
    onClickTabProvider (provider) {
      this.paramGetPackageList = { ...this.paramGetPackageList, providerUid: provider.uid, page: 1 }
      this.getPackageList()
    },
    onChangeModalCreate (type) {
      if (type === 'CREATE') {
        this.configModalCreatePackage = {
          ...this.configModalCreatePackage,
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
      this.paramGetPackageList = { ...this.paramGetPackageList, page: item }
      this.getPackageList()
    },
    getProviderList () {
      if (this.provider.list.length > 0) {
        this.providerList = this.provider.list.map((value, index) => {
          return {
            ...value,
            value: value.uid,
            text: value.name
          }
        })
      }
    },
    async onClickUpdatePackage (packageItem) {
      const { MasterService } = this
      this.isLoadingCreatePackage = true
      try {
        const fetchCreatePackage = await MasterService.getPackageById(packageItem.uid)
        if (fetchCreatePackage.status === 200) {
          this.configModalCreatePackage = {
            data: fetchCreatePackage.data.data,
            isEdit: true
          }
          this.showModalCreate = true
        } else {
          throw new Error(fetchCreatePackage)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingCreatePackage = false
    },
    async onClickRemovePackage (packageItem) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Delete Package',
        message: `Are you sure you want to delete this Package ${packageItem.name}`,
        okButton: 'Delete'
      })
      // If you throw an error, the method will terminate here unless you surround it wil try/catch
      if (confirmation) {
        this.onSubmitRemovePackage(packageItem)
      }
    },
    async onSubmitCreatePackage (params) {
      const { MasterService } = this
      this.isLoadingCreatePackage = true
      try {
        const fetchCreatePackage = await MasterService.createPackage(params)
        if (fetchCreatePackage.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'New Package is created', color: 'bg-success', title: 'Success' })
          this.getPackageList()
        } else {
          throw new Error(fetchCreatePackage)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.log(error)
      }
      this.isLoadingCreatePackage = false
    },
    async onSubmitUpdatePackage (params) {
      const { MasterService } = this
      this.isLoadingCreatePackage = true
      try {
        const fetchCreatePackage = await MasterService.updatePackage(params.uid, params)
        if (fetchCreatePackage.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'Package is updated successfully', color: 'bg-success', title: 'Success' })
          this.getPackageList()
        } else {
          throw new Error(fetchCreatePackage)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.log(error)
      }
      this.isLoadingCreatePackage = false
    },
    async onSubmitRemovePackage (item) {
      const { MasterService } = this
      this.$loadingBar.showLoading()

      try {
        const fetchDeletePackage = await MasterService.deletePackage(item.uid)
        if (fetchDeletePackage.data) {
          this.$notifier.showMessage({ content: 'Package is Deleted', color: 'bg-success', title: 'Success' })
          this.getPackageList()
        } else {
          throw new Error(fetchDeletePackage)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.$loadingBar.hideLoading()
    },
    sendWishlistNotification (params) {
      try {
        const { uid, providerUid, providerName, packageName } = params
        const payload = {
          providerUid,
          packageUid: uid,
          notifTitle: `Slot ${providerName} Tersedia!`,
          notifContent: `Kamu bisa memesan paket ${packageName} sekarang.`
        }
        this.MasterService.sendWishlistNotification(payload)
      } catch (error) {
        console.error(error)
      }
    },
    ...mapActions('Package', [
      'fetchPost' // -> this.foo()
    ])
  }
}
</script>

<style>

</style>
