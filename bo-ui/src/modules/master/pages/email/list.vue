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
                  <a href="#">Account</a>
                </li>
              </ol>
            </nav>
          </Column>
        </Row> -->
        <Row>
          <Column class="col-sm-6 mb-2">
            <h1 class="m-0 text-dark">
              Email
            </h1>
          </Column>
        </Row>
        <Row class="justify-content-between">
          <Column class="form-inline col-9">
            <Input
              v-model="paramGetEmail.keyword"
              placeholder="search by keyword"
              class="mr-1"
              @enterKey="onSearchEmail"
            />
            <Button variant="primary" size="md" class="float-sm-left" @click="onSearchEmail">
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
                    @change="onSortEmail()"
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
                    @change="onSortEmail()"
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
                <h4>Email List</h4>
              </Column>
              <Column class="col-sm-6">
                <Button variant="primary" size="sm" class="float-sm-right" @click="onChangeModalCreate('CREATE')">
                  Add Email
                </Button>
              </Column>
            </Row>
          </template>
          <template #card-body>
            <Table
              :email-list="emailList"
              :pagination="emailList.pagination"
              :is-loading-email="isLoadingEmail"
              @clickPagination="clickPagination"
              @onClickUpdateEmail="onClickUpdateEmail"
              @onClickRemoveEmail="onClickRemoveEmail"
              @onSubmitUpdateEmail="onSubmitUpdateEmail"
            />
          </template>
        </Card>
      </Container>
    </section>
    <ModalCreate
      :show-modal-create="showModalCreate"
      :is-loading-create-email="isLoadingCreateEmail"
      :data-email="configModalCreateEmail.data"
      :provider-list="providerList"
      :is-edit="configModalCreateEmail.isEdit"
      @onSubmitCreateEmail="onSubmitCreateEmail"
      @onSubmitUpdateEmail="onSubmitUpdateEmail"
      @onChangeModalCreate="onChangeModalCreate"
    />
    <ModalConfirmation
      ref="modalConfirmation"
    />
  </div>
</template>

<script>

import { mapActions } from 'vuex'
import Table from 'master/components/email/table'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import Card from 'components/card/card'
import MasterService from 'master/services'
import Button from 'components/button'
import Input from 'components/input/input'
import ModalCreate from 'master/components/email/modal-create'
import { ModalConfirmation } from 'components/modal'
import paramQueryUrl from 'helper/mixin/paramQueryUrl'

export default {
  name: 'Email',
  components: {
    Container,
    Row,
    Column,
    Card,
    Table,
    Button,
    Input,
    ModalCreate,
    ModalConfirmation
  },
  mixins: [paramQueryUrl('paramGetEmail')],
  layout: 'navigation',
  middleware: ['authorize'],

  data: () => ({
    MasterService,
    paramGetEmail: {
      limit: 10,
      page: 1,
      keyword: '',
      sort: '',
      order: ''
    },
    configModalCreateEmail: {
      data: {},
      isEdit: false
    },
    configModalRemoveEmail: {
      data: {}
    },
    emailList: {},
    providerList: [],
    selectedSort: '',
    selectedLimit: '',
    showModalCreate: false,
    showModalRemove: false,
    isLoadingEmail: true,
    isLoadingCreateEmail: false,
    isLoadingRemoveEmail: false
  }),
  mounted () {
    this.MasterService = new MasterService(this)
    this.getEmailList()
    this.getProvider()
  },
  methods: {
    async getEmailList () {
      this.isLoadingEmail = true
      const { MasterService, paramGetEmail } = this
      try {
        const fetchEmailList = await MasterService.getEmail(paramGetEmail)
        if (fetchEmailList.data) {
          const { data, pagination } = fetchEmailList.data
          this.emailList = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchEmailList)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingEmail = false
    },
    async onSearchEmail () {
      this.isLoadingEmail = true
      this.emailList = {}
      this.paramGetEmail.page = 1
      const { MasterService, paramGetEmail } = this
      try {
        const fetchSearchEmail = await MasterService.getEmail(paramGetEmail)
        if (fetchSearchEmail.data) {
          const { data, pagination } = fetchSearchEmail.data
          this.emailList = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchEmail)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingEmail = false
    },
    async onSortEmail () {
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
      this.paramGetEmail = { ...this.paramGetEmail, ...params }
      this.isLoadingEmail = true
      this.emailList = {}
      const { MasterService, paramGetEmail } = this
      try {
        const fetchSearchEmail = await MasterService.getEmail(paramGetEmail)
        if (fetchSearchEmail.data) {
          const { data, pagination } = fetchSearchEmail.data
          this.emailList = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchEmail)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingEmail = false
    },
    async getProvider () {
      const { MasterService } = this
      try {
        const fetchGetProvider = await MasterService.getProvider({ page: 1, limit: 60 })
        if (fetchGetProvider.data) {
          const { data } = fetchGetProvider.data

          this.providerList = data.map((value, index) => {
            return {
              ...value,
              value: value.uid,
              text: value.name
            }
          })
        } else {
          throw new Error(fetchGetProvider)
        }
      } catch (error) {
        console.log(error)
      }
    },
    async getEmailById () {
      this.isLoadingEmail = true
      const { MasterService, paramGetEmail } = this
      try {
        const fetchEmailList = await MasterService.getEmailById(paramGetEmail.uid)
        if (fetchEmailList.data) {
          const { data, pagination } = fetchEmailList.data
          this.emailList = {
            ...this.emailList,
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchEmailList)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingEmail = false
    },
    onChangeModalCreate (type) {
      if (type === 'CREATE') {
        this.configModalCreateEmail = {
          ...this.configModalCreateEmail,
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
      this.paramGetEmail = { ...this.paramGetEmail, page: item }
      this.getEmailList()
    },
    async onClickUpdateEmail (emailItem) {
      const { MasterService } = this
      this.isLoadingCreateEmail = true
      try {
        const fetchCreateEmail = await MasterService.getEmailById(emailItem.uid)
        if (fetchCreateEmail.status === 200) {
          this.configModalCreateEmail = {
            data: fetchCreateEmail.data.data,
            isEdit: true
          }
          this.showModalCreate = true
        } else {
          throw new Error(fetchCreateEmail)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingCreateEmail = false
    },
    async onClickRemoveEmail (userItem) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Delete Email',
        message: `Are you sure you want to delete this Email ${userItem.email}`,
        okButton: 'Delete'
      })
      // If you throw an error, the method will terminate here unless you surround it wil try/catch
      if (confirmation) {
        this.onSubmitRemoveEmail(userItem)
      }
    },
    async onSubmitCreateEmail (params) {
      const { MasterService } = this
      this.isLoadingCreateEmail = true
      try {
        const fetchCreateEmail = await MasterService.createEmail(params)
        if (fetchCreateEmail.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'New Email is created', color: 'bg-success', title: 'Success' })
          this.getEmailList()
        } else {
          throw new Error(fetchCreateEmail)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.log(error)
      }
      this.isLoadingCreateEmail = false
    },
    async onSubmitUpdateEmail (params) {
      const { MasterService } = this
      this.isLoadingCreateEmail = true
      try {
        const fetchCreateEmail = await MasterService.updateEmail(params.uid, params)
        if (fetchCreateEmail.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'Email is updated successfully', color: 'bg-success', title: 'Success' })
          this.getEmailList()
        } else {
          throw new Error(fetchCreateEmail)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.log(error)
      }
      this.isLoadingCreateEmail = false
    },
    async onSubmitRemoveEmail (item) {
      const { MasterService } = this
      this.$loadingBar.showLoading()

      try {
        const fetchDeleteEmail = await MasterService.deleteEmail(item.uid)
        if (fetchDeleteEmail.data) {
          this.$notifier.showMessage({ content: 'Email is Deleted', color: 'bg-success', title: 'Success' })
          this.getEmailList()
          console.log()
        } else {
          throw new Error(fetchDeleteEmail)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.$loadingBar.hideLoading()
    },
    ...mapActions('Email', [
      'fetchPost' // -> this.foo()
    ])
  }
}
</script>

<style>

</style>
