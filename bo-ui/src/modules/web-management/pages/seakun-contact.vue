<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6 mb-2 col-sm-10">
            <h1 class="m-0 text-dark">
              Contact Management
            </h1>
          </Column>
          <Column>
            <Button @click="configModalCreateContact.isShow = !configModalCreateContact.isShow">
              Add Contact
            </Button>
          </Column>
        </Row>
      </Container>
    </div>
    <section class="content">
      <Container fluid>
        <Card>
          <template #card-body>
            <Table
              :data-contact="dataContact"
              :pagination="dataContact.pagination"
              :is-loading-contact-list="dataContact.isLoading"
              @clickPagination="clickPagination"
              @onClickUpdateContact="onClickUpdateContact"
              @onSubmitUpdateContact="onSubmitUpdateContact"
            />
          </template>
        </Card>
      </Container>
      <ModalEdit
        :show-modal="configModalEditContact.isShow"
        :is-loading="configModalEditContact.isLoading"
        :data-contact="configModalEditContact.data"
        @onChangeModalEdit="onChangeModalEdit"
        @onSubmitEditContact="onSubmitUpdateContact"
      />
      <ModalCreate
        :show-modal="configModalCreateContact.isShow"
        :is-loading="configModalCreateContact.isLoading"
        @onSubmitCreateContact="onSubmitCreateContact"
        @onChangeModalCreate="onChangeModalCreate"
      />
    </section>
  </div>
</template>

<script>

import Table from 'webManagement/components/seakun-contact/table'
import ModalEdit from 'webManagement/components/seakun-contact/modal-edit'
import ModalCreate from 'webManagement/components/seakun-contact/modal-create'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import Card from 'components/card/card'
import MasterService from 'webManagement/services'
import Button from 'components/button'

export default {
  name: 'Contact',
  components: {
    Container,
    Row,
    Column,
    Card,
    Table,
    ModalEdit,
    ModalCreate,
    Button
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data: () => ({
    MasterService,
    paramGetContactList: {
      limit: 10,
      page: 1,
      keyword: '',
      sort: '',
      order: ''
    },
    configModalEditContact: {
      data: {},
      isShow: false,
      isLoading: false
    },
    configModalCreateContact: {
      isShow: false,
      isLoading: false
    },
    dataContact: {
      list: [],
      pagination: {},
      isLoading: true
    }
  }),
  mounted () {
    this.MasterService = new MasterService(this)
    this.getContactList()
  },
  methods: {
    async getContactList () {
      this.dataContact.isLoading = true
      const { MasterService, paramGetContactList } = this
      try {
        const fetchContactList = await MasterService.getSeakunContact(paramGetContactList)
        if (fetchContactList.data) {
          const { data, pagination } = fetchContactList.data
          this.dataContact = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchContactList)
        }
      } catch (error) {
        console.error(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.dataContact.isLoading = false
    },
    onChangeModalEdit () {
      this.configModalEditContact.isShow = !this.configModalEditContact.isShow
    },
    onChangeModalCreate () {
      this.configModalCreateContact.isShow = !this.configModalCreateContact.isShow
    },
    clickPagination (page) {
      this.paramGetContactList = { ...this.paramGetContactList, page }
      this.getContactList()
    },
    onClickUpdateContact (contact) {
      this.configModalEditContact = {
        ...this.configModalEditContact,
        data: contact,
        isShow: true
      }
    },
    async onSubmitUpdateContact (params) {
      const { MasterService } = this
      this.configModalEditContact.isLoading = true
      try {
        const fetchEditContact = await MasterService.editSeakunContact(params.uid, params)
        if (fetchEditContact.data) {
          this.$notifier.showMessage({ content: 'Contact is updated', color: 'bg-success', title: 'Success' })
          this.getContactList()
        } else {
          throw new Error(fetchEditContact)
        }
      } catch (error) {
        console.error(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.configModalEditContact.isLoading = false
      this.configModalEditContact.isShow = false
    },
    async onSubmitCreateContact (params) {
      const { MasterService } = this
      this.configModalCreateContact.isLoading = true
      try {
        const fetchCreateContact = await MasterService.addSeakunContact(params)
        if (fetchCreateContact.data) {
          this.$notifier.showMessage({ content: 'New Contact is created', color: 'bg-success', title: 'Success' })
          this.getContactList()
        } else {
          throw new Error(fetchCreateContact)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error(error)
      }
      this.configModalCreateContact.isLoading = false
      this.configModalCreateContact.isShow = false
    }
  }
}
</script>
