<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6 mb-2">
            <h1 class="m-0 text-dark">
              Referral
            </h1>
          </Column>
        </Row>
        <Row class="justify-content-between">
          <Column class="form-inline col-9">
            <Input
              v-model="paramsGetReferral.keyword"
              placeholder="search by keyword"
              class="mr-1"
              @enterKey="getReferralList"
            />
            <Button variant="primary" size="md" class="float-sm-left" @click="getReferralList">
              Search
            </Button>
          </Column>
          <Column class="justify-content-end float-right d-flex">
            <Row>
              <Column class="col-7">
                <form>
                  <select
                    v-model="filterSort"
                    size="1"
                    class="form-control"
                    @change="onSortReferral()"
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
                    v-model="filterLimit"
                    size="1"
                    class="form-control"
                    @change="onSortReferral()"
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
                <h4>Referral List</h4>
              </Column>
              <Column class="col-sm-6">
                <Button variant="primary" size="sm" class="float-sm-right" @click="onChangeModalCreate()">
                  Add Referral
                </Button>
              </Column>
            </Row>
          </template>
          <template #card-body>
            <Table
              :data-referral="dataReferral.list"
              :pagination="dataReferral.pagination"
              :is-loading-get-list-referral="isLoadingGetReferral"
              @clickPagination="clickPagination"
              @onClickUpdateReferral="onClickUpdateReferral"
              @copyUrlReferral="copyUrlReferral"
            />
          </template>
        </Card>
      </Container>
      <ModalCreate
        :show-modal-create="showModalCreate"
        :is-loading-create-referral="isLoadingCreateReferral"
        @onSubmitCreateReferral="onSubmitCreateReferral"
        @onChangeModalCreate="onChangeModalCreate"
      />
      <ModalEdit
        :show-modal-edit="showModalEdit"
        :is-loading-edit-referral="isLoadingEditReferral"
        :data-referral="selectedReferral"
        @onSubmitEditReferral="onSubmitUpdateReferral"
        @onChangeModalEdit="onChangeModalEdit"
      />
      <ModalConfirmation
        ref="modalConfirmation"
      />
    </section>
  </div>
</template>

<script>
import Table from 'master/components/referral/list/table'
import ModalCreate from 'master/components/referral/list/modal-create'
import ModalEdit from 'master/components/referral/list/modal-edit'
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
  name: 'Referral',
  components: {
    Container,
    Row,
    Column,
    Card,
    Table,
    ModalCreate,
    ModalEdit,
    Button,
    Input,
    ModalConfirmation
  },
  layout: 'navigation',
  middleware: ['authorize'],

  data: () => ({
    MasterService,
    paramsGetReferral: {
      limit: 10,
      page: 1,
      keyword: '',
      sort: '',
      order: ''
    },
    dataReferral: {
      list: [],
      pagination: {}
    },
    selectedReferral: {},
    filterSort: '',
    filterLimit: '',
    showModalCreate: false,
    showModalEdit: false,
    showModalRemove: false,
    isLoadingCreateReferral: false,
    isLoadingEditReferral: false,
    isLoadingGetReferral: true,
    isLoadingRemoveReferral: false

  }),
  mounted () {
    this.MasterService = new MasterService(this)
    this.getReferralList()
  },
  methods: {
    async getReferralList () {
      this.isLoadingGetReferral = true
      const { MasterService, paramsGetReferral } = this
      try {
        const fetchReferralList = await MasterService.getReferral(paramsGetReferral)
        if (fetchReferralList.data) {
          const { data, pagination } = fetchReferralList.data
          this.dataReferral = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchReferralList)
        }
      } catch (error) {
        console.error(error)
      }
      this.isLoadingGetReferral = false
    },
    onSortReferral () {
      let sort
      let order
      if (this.filterSort === 'modifiedAsc') {
        sort = 'modifiedAt'
        order = 'asc'
      } else if (this.filterSort === 'modifiedDsc') {
        sort = 'modifiedAt'
        order = 'desc'
      } else if (this.filterSort === 'createdAsc') {
        sort = 'createdAt'
        order = 'asc'
      } else if (this.filterSort === 'createdDsc') {
        sort = 'createdAt'
        order = 'desc'
      }
      const limit = this.filterLimit ? parseInt(this.filterLimit) : 10

      this.paramsGetReferral = {
        ...this.paramsGetReferral,
        sort,
        order,
        limit
      }
      this.getReferralList()
    },
    onChangeModalCreate () {
      this.showModalCreate = !this.showModalCreate
    },
    onChangeModalEdit () {
      this.showModalEdit = !this.showModalEdit
    },
    onChangeModalRemove () {
      this.showModalRemove = !this.showModalRemove
    },
    clickPagination (item) {
      this.paramsGetReferral = { ...this.paramsGetReferral, page: item }
      this.getReferralList()
    },
    onClickUpdateReferral (referralItem) {
      this.selectedReferral = referralItem
      this.showModalEdit = true
    },
    async onClickRemoveReferral (referralItem) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Turn Off Referral',
        message: `Are you sure you want to turn off this Referral "${referralItem.code}"?`,
        okButton: 'Turn Off'
      })
      // If you throw an error, the method will terminate here unless you surround it wil try/catch
      if (confirmation) {
        this.onSubmitRemoveReferral(referralItem)
      }
    },
    async onSubmitCreateReferral (params) {
      const { MasterService } = this
      this.isLoadingCreateReferral = true
      try {
        const fetchCreateReferral = await MasterService.createReferral(params)
        if (fetchCreateReferral.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'New Referral is created', color: 'bg-success', title: 'Success' })
          this.getReferralList()
        } else {
          throw new Error(fetchCreateReferral)
        }
      } catch (error) {
        this.showModalCreate = false
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error(error)
      }
      this.isLoadingCreateReferral = false
    },
    async onSubmitUpdateReferral (params) {
      const { MasterService } = this
      this.isLoadingEditReferral = true
      try {
        const fetchEditReferral = await MasterService.updateReferral(params.uid, params)
        if (fetchEditReferral.data) {
          this.showModalEdit = false
          this.$notifier.showMessage({ content: 'Referral is updated successfully', color: 'bg-success', title: 'Success' })
          this.getReferralList()
        } else {
          throw new Error(fetchEditReferral)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.error(error)
      }
      this.isLoadingEditReferral = false
    },
    async onSubmitRemoveReferral (item) {
      const { MasterService } = this
      this.$loadingBar.showLoading()
      const payload = {
        isActive: 0
      }
      try {
        const fetchDeleteReferral = await MasterService.deleteReferral(item.uid, payload)
        if (fetchDeleteReferral.data) {
          this.$notifier.showMessage({ content: 'Referral is Turned Off', color: 'bg-success', title: 'Success' })
          this.getReferralList()
        } else {
          throw new Error(fetchDeleteReferral)
        }
      } catch (error) {
        console.error(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.$loadingBar.hideLoading()
    },
    copyUrlReferral (code) {
      const webUrl = process.env.WEB_BASE_URL.replace(/\\/g, '')
      const copyLink = `${webUrl}?ref=${code}`
      this.clickCopyHandler(copyLink)
    },
    clickCopyHandler (target) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(target).then(
          () => {
            this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
          },
          err => console.log(err)
        )
      } else {
        this.fallbackCopyText(target)
      }
    },
    fallbackCopyText (value) {
      const textArea = document.createElement('textarea')
      textArea.value = value

      // Avoid scrolling to bottom
      textArea.style.top = '0'
      textArea.style.left = '0'
      textArea.style.position = 'fixed'

      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()

      try {
        const successful = document.execCommand('copy')
        if (successful) {
          this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
        }
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err)
      }
      document.body.removeChild(textArea)
    }
  }
}
</script>

<style>

</style>
