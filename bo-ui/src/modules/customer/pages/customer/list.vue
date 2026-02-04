<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6 mb-2">
            <h1 class="m-0 text-dark">
              Customer
            </h1>
          </Column>
        </Row>
        <Row class="justify-content-between">
          <Column class="form-inline col-9">
            <Input
              v-model="paramGetCustomerList.keyword"
              placeholder="search by keyword"
              class="mr-1"
              @enterKey="onSearchCustomer"
            />
            <Button variant="primary" size="md" class="float-sm-left" @click="onSearchCustomer">
              Search
            </Button>
            <Button
              variant="primary"
              size="md"
              class="float-sm-left ml-2"
              @click="isShowMigrationOrderModal = !isShowMigrationOrderModal"
            >
              Migrate Orders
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
                    @change="onSortCustomer()"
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
                    @change="onSortCustomer()"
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
                <h4>Customer List</h4>
              </Column>
            </Row>
          </template>
          <template #card-body>
            <Table
              :data-customer="dataCustomer"
              :pagination="dataCustomer.pagination"
              :is-loading-customer-list="isLoadingCustomerList"
              @clickPagination="clickPagination"
              @onClickUpdateCustomer="onClickUpdateCustomer"
            />
          </template>
        </Card>
      </Container>
      <ModalEdit
        :show-modal-edit="configModalEditCustomer.isShow"
        :is-loading-edit-customer="configModalEditCustomer.isLoading"
        :data-customer="configModalEditCustomer.data"
        :data-user="selectedUser"
        @onChangeModalEdit="onChangeModalEdit"
        @onSubmitUpdateCustomer="onSubmitUpdateCustomer"
        @onResetLoginAttempt="onResetLoginAttempt"
      />
      <ModalConfirmation
        ref="modalConfirmation"
      />
      <OrderMigrationModal
        ref="orderMigrationModal"
        :is-show="isShowMigrationOrderModal"
        :is-order-migrating="isOrderMigrating"
        @onClose="isShowMigrationOrderModal = false"
        @migrateOrder="updateOrderMigration"
      />
    </section>
  </div>
</template>

<script>

import { mapActions } from 'vuex'
import Table from 'customer/components/customer/table'
import ModalEdit from 'customer/components/customer/modal-edit'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import Card from 'components/card/card'
import Button from 'components/button'
import Input from 'components/input/input'
import CustomerService from 'customer/services'
import UserService from 'user/services'
import { ModalConfirmation } from 'components/modal'
import OrderMigrationModal from '../../components/customer/order-migration-modal.vue'

export default {
  name: 'Customer',
  components: {
    Container,
    Row,
    Column,
    Card,
    Table,
    Button,
    Input,
    ModalEdit,
    ModalConfirmation,
    OrderMigrationModal
  },
  layout: 'navigation',
  middleware: ['authorize'],

  data: () => ({
    CustomerService,
    UserService,
    paramGetCustomerList: {
      limit: 10,
      page: 1,
      keyword: '',
      sort: '',
      order: ''
    },
    configModalEditCustomer: {
      data: {},
      isShow: false,
      isLoading: false
    },
    configModalCreateCustomer: {
      data: {},
      isEdit: false,
      isEditEMail: false,
      isEditPhone: false
    },
    configModalRemoveCustomer: {
      data: {}
    },
    dataCustomer: {},
    selectedSort: '',
    selectedLimit: '',
    showModalCreate: false,
    showModalEmail: false,
    showModalPhone: false,
    showModalRemove: false,
    isLoadingCreateCustomer: false,
    isLoadingEditEmail: false,
    isLoadingEditPhone: false,
    isLoadingRemoveCustomer: false,
    isLoadingCustomerList: true,
    isShowMigrationOrderModal: false,
    isOrderMigrating: false,
    selectedUser: null
  }),
  mounted () {
    this.CustomerService = new CustomerService(this)
    this.UserService = new UserService(this)
    this.getCustomerList()
  },
  methods: {
    async getCustomerList () {
      this.isLoadingCustomerList = true
      const { CustomerService, paramGetCustomerList } = this
      try {
        const fetchCustomerList = await CustomerService.getCustomer(paramGetCustomerList)
        if (fetchCustomerList.data) {
          const { data, pagination } = fetchCustomerList.data
          this.dataCustomer = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchCustomerList)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingCustomerList = false
    },
    async onSearchCustomer () {
      this.paramGetCustomerList.keyword = this.paramGetCustomerList.keyword.replace(' ', '').replace('+', '').replace(/-/g, '')
      this.isLoadingCustomerList = true
      this.dataCustomer = {}
      const { CustomerService, paramGetCustomerList } = this
      try {
        const fetchSearchCustomer = await CustomerService.getCustomer(paramGetCustomerList)
        if (fetchSearchCustomer.data) {
          const { data, pagination } = fetchSearchCustomer.data
          this.dataCustomer = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchCustomer)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingCustomerList = false
    },
    async onSortCustomer () {
      if (this.selectedSort === 'modifiedAsc') {
        this.paramGetCustomerList.sort = 'modifiedAt'
        this.paramGetCustomerList.order = 'asc'
      }
      if (this.selectedSort === 'modifiedDsc') {
        this.paramGetCustomerList.sort = 'modifiedAt'
        this.paramGetCustomerList.order = 'desc'
      }
      if (this.selectedSort === 'createdAsc') {
        this.paramGetCustomerList.sort = 'createdAt'
        this.paramGetCustomerList.order = 'asc'
      }
      if (this.selectedSort === 'createdDsc') {
        this.paramGetCustomerList.sort = 'createdAt'
        this.paramGetCustomerList.order = 'desc'
      }

      if (this.selectedLimit !== '') {
        this.paramGetCustomerList.limit = parseInt(this.selectedLimit)
      }
      this.isLoadingCustomerList = true
      this.dataCustomer = {}
      const { CustomerService, paramGetCustomerList } = this
      try {
        const fetchSearchCustomer = await CustomerService.getCustomer(paramGetCustomerList)
        if (fetchSearchCustomer.data) {
          const { data, pagination } = fetchSearchCustomer.data
          this.dataCustomer = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchCustomer)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingCustomerList = false
    },
    onChangeModalCreate (type) {
      if (type === 'CREATE') {
        this.configModalCreateCustomer = {
          ...this.configModalCreateCustomer,
          isEdit: false,
          isEditEMail: false,
          isEditPhone: false,
          data: {}
        }
      }
      this.showModalCreate = !this.showModalCreate
    },
    onChangeModalRemove () {
      this.showModalRemove = !this.showModalRemove
    },
    onChangeModalEdit () {
      this.configModalEditCustomer.isShow = !this.configModalEditCustomer.isShow
    },
    clickPagination (item) {
      this.paramGetCustomerList = { ...this.paramGetCustomerList, page: item }
      this.getCustomerList()
    },
    async onClickUpdateCustomer (customer) {
      await this.getUserByUid(customer.userUid)
      this.configModalEditCustomer = {
        ...this.configModalEditCustomer,
        data: customer,
        isShow: true
      }
    },
    async getUserByUid (uid) {
      const { UserService } = this
      try {
        const fetchUserByUid = await UserService.getUserById(uid)
        if (fetchUserByUid.data) {
          const { data } = fetchUserByUid.data
          this.selectedUser = data
        } else {
          throw new Error(fetchUserByUid)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
    },
    async onResetLoginAttempt (uid) {
      this.configModalEditCustomer.isLoading = true
      const { UserService } = this
      try {
        const reset = await UserService.resetLoginAttempt(uid)
        if (reset.data) {
          this.$notifier.showMessage({ content: 'Customer is updated', color: 'bg-success', title: 'Success' })
          this.getUserByUid(uid)
        } else {
          throw new Error(reset)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.configModalEditCustomer.isLoading = false
    },
    async onSubmitUpdateCustomer (params) {
      const { CustomerService } = this
      this.configModalEditCustomer = {
        ...this.configModalEditCustomer,
        isLoading: true
      }
      try {
        const fetchEditCustomer = await CustomerService.updateCustomer(params.uid, params)
        if (fetchEditCustomer.data) {
          this.configModalEditCustomer = {
            ...this.configModalEditCustomer,
            isShow: false
          }
          this.$notifier.showMessage({ content: 'Customer is updated', color: 'bg-success', title: 'Success' })
          this.getCustomerList()
        } else {
          throw new Error(fetchEditCustomer)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.log(error)
      }
      this.configModalEditCustomer = {
        ...this.configModalEditCustomer,
        isLoading: false
      }
    },
    async onSubmitCreateCustomer (params) {
      const { CustomerService } = this
      this.isLoadingCreateCustomer = true
      try {
        const fetchCreateCustomer = await CustomerService.createCustomer(params)
        if (fetchCreateCustomer.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'New Customer is created', color: 'bg-success', title: 'Success' })
          this.getCustomerList()
        } else {
          throw new Error(fetchCreateCustomer)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.log(error)
      }
      this.isLoadingCreateCustomer = false
    },
    async onSubmitUpdateCustomerEmail (params) {
      const { CustomerService } = this
      this.isLoadingEditEmail = true
      try {
        const fetchCreateCustomer = await CustomerService.updateCustomerEmail(params.customerUid, params.uid, params)
        if (fetchCreateCustomer.data) {
          this.showModalEmail = false
          this.$notifier.showMessage({ content: 'Customer Email is updated successfully', color: 'bg-success', title: 'Success' })
          this.getCustomerList()
        } else {
          throw new Error(fetchCreateCustomer)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.log(error)
      }
      this.isLoadingEditEmail = false
    },
    async onSubmitUpdateCustomerPhone (params) {
      const { CustomerService } = this
      this.isLoadingEditPhone = true
      try {
        const fetchCreateCustomer = await CustomerService.updateCustomerPhone(params.customerUid, params.uid, params)
        if (fetchCreateCustomer.data) {
          this.showModalPhone = false
          this.$notifier.showMessage({ content: 'Customer Email is updated successfully', color: 'bg-success', title: 'Success' })
          this.getCustomerList()
        } else {
          throw new Error(fetchCreateCustomer)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.log(error)
      }
      this.isLoadingEditPhone = false
    },
    async onSubmitRemoveCustomer (item) {
      const { CustomerService } = this
      this.$loadingBar.showLoading()

      try {
        const fetchDeleteCustomer = await CustomerService.deleteCustomer(item.uid)
        if (fetchDeleteCustomer.data) {
          this.$notifier.showMessage({ content: 'Customer is Deleted', color: 'bg-success', title: 'Success' })
          this.getCustomerList()
        } else {
          throw new Error(fetchDeleteCustomer)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.$loadingBar.hideLoading()
    },
    async updateOrderMigration (payload) {
      try {
        this.isOrderMigrating = true
        const migrateRes = await this.CustomerService.updateOrderMigration(payload)
        if (migrateRes.status === 200) {
          const successMessage = migrateRes?.data?.meta?.message || 'Orders migrated successfully.'
          this.$notifier.showMessage({ content: successMessage, color: 'bg-success', title: 'Success' })
          this.isShowMigrationOrderModal = false
          this.$refs.orderMigrationModal.resetForm()
        }
      } catch (error) {
        const errorMessage = error?.response?.data?.message || 'Error Occured, please Try Again Later'
        this.$notifier.showMessage({
          content: errorMessage,
          color: 'bg-danger',
          title: 'Error'
        })
        console.error(error)
      } finally {
        this.isOrderMigrating = false
      }
    },
    ...mapActions('Customer', [
      'fetchPost' // -> this.foo()
    ])
  }
}
</script>

<style>

</style>
