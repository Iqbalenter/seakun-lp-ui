<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6 mb-2">
            <h1 class="m-0 text-dark">
              User
            </h1>
          </Column>
        </Row>
        <Row class="justify-content-between">
          <Column class="form-inline col-9">
            <Input
              v-model="paramGetUserList.keyword"
              placeholder="search by keyword"
              class="mr-1"
              @enterKey="onSearchUser"
            />
            <Button variant="primary" size="md" class="float-sm-left" @click="onSearchUser">
              Search
            </Button>
          </Column>
          <Column class="justify-content-end d-flex">
            <Row>
              <Column class="col-7">
                <form>
                  <select
                    v-model="selectedSort"
                    size="1"
                    class="form-control"
                    @change="onSortUser()"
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
              <Column class="">
                <form>
                  <select
                    v-model="selectedLimit"
                    size="1"
                    class="form-control"
                    @change="onSortUser()"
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
                <h4>User List</h4>
              </Column>
              <Column class="col-sm-6">
                <Button variant="primary" size="sm" class="float-sm-right" @click="onChangeModalCreate('CREATE')">
                  Add User
                </Button>
              </Column>
            </Row>
          </template>
          <template #card-body>
            <Table
              :data-user-list="dataUserList"
              :pagination="dataUserList.pagination"
              :is-loading-user-list="isLoadingUserList"
              @clickPagination="clickPagination"
              @onClickUpdateUser="onClickUpdateUser"
              @onClickRemoveUser="onClickRemoveUser"
              @onSubmitUpdateUser="onSubmitUpdateUser"
            />
          </template>
        </Card>
      </Container>
    </section>
    <ModalCreate
      :show-modal-create="showModalCreate"
      :is-loading-create-user="isLoadingCreateUser"
      :data-user="configModalCreateUser.data"
      :is-edit="configModalCreateUser.isEdit"
      @onSubmitCreateUser="onSubmitCreateUser"
      @onSubmitUpdateUser="onSubmitUpdateUser"
      @onChangeModalCreate="onChangeModalCreate"
    />
    <ModalConfirmation
      ref="modalConfirmation"
    />
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import Table from 'user/components/user/table-list'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import Card from 'components/card/card'
import Button from 'components/button'
import Input from 'components/input/input'
import UserServices from 'user/services'
import ModalCreate from 'user/components/user/modal-create'
import { ModalConfirmation } from 'components/modal'

export default {
  name: 'User',
  components: {
    Container,
    Row,
    Column,
    Card,
    Button,
    Input,
    Table,
    ModalCreate,
    ModalConfirmation
  },
  layout: 'navigation',
  middleware: ['authorize'],

  data: () => ({
    UserServices,
    paramGetUserList: {
      limit: 10,
      page: 1,
      keyword: '',
      sort: '',
      order: ''
    },
    configModalCreateUser: {
      data: {},
      isEdit: false
    },
    configModalRemoveUser: {
      data: {}
    },
    dataUserList: {},
    selectedSort: '',
    selectedLimit: '',
    showModalCreate: false,
    showModalRemove: false,
    isLoadingUserList: true,
    isLoadingCreateUser: false,
    isLoadingRemoveUser: false

  }),
  mounted () {
    this.UserServices = new UserServices(this)
    this.getUserList()
  },
  methods: {
    async getUserList () {
      this.isLoadingUserList = true
      const { UserServices, paramGetUserList } = this
      try {
        const feetchUserList = await UserServices.getUserList(paramGetUserList)
        if (feetchUserList.data) {
          const { data, pagination } = feetchUserList.data
          this.dataUserList = {
            list: data,
            pagination
          }
        } else {
          throw new Error(feetchUserList)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingUserList = false
    },
    async onSearchUser () {
      this.isLoadingUserList = true
      this.dataUser = {}
      const { UserServices, paramGetUserList } = this
      try {
        const fetchSearchUser = await UserServices.getUserList(paramGetUserList)
        if (fetchSearchUser.data) {
          const { data, pagination } = fetchSearchUser.data
          this.dataUserList = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchUser)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingUserList = false
    },
    async onSortUser () {
      if (this.selectedSort === 'modifiedAsc') {
        this.paramGetUserList.sort = 'modifiedAt'
        this.paramGetUserList.order = 'asc'
      }
      if (this.selectedSort === 'modifiedDsc') {
        this.paramGetUserList.sort = 'modifiedAt'
        this.paramGetUserList.order = 'desc'
      }
      if (this.selectedSort === 'createdAsc') {
        this.paramGetUserList.sort = 'createdAt'
        this.paramGetUserList.order = 'asc'
      }
      if (this.selectedSort === 'createdDsc') {
        this.paramGetUserList.sort = 'createdAt'
        this.paramGetUserList.order = 'desc'
      }

      if (this.selectedLimit !== '') {
        this.paramGetUserList.limit = parseInt(this.selectedLimit)
      }
      this.isLoadingUserList = true
      this.dataUserList = {}
      const { UserServices, paramGetUserList } = this
      try {
        const fetchSearchUser = await UserServices.getUserList(paramGetUserList)
        if (fetchSearchUser.data) {
          const { data, pagination } = fetchSearchUser.data
          this.dataUserList = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchSearchUser)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.isLoadingUserList = false
    },
    onChangeModalCreate (type) {
      if (type === 'CREATE') {
        this.configModalCreateUser = {
          ...this.configModalCreateUser,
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
      this.paramGetUserList = { ...this.paramGetUserList, page: item }
      this.getUserList()
    },
    async onClickUpdateUser (userItem) {
      const { UserServices } = this
      this.isLoadingCreateUser = true
      try {
        const fetchCreateUser = await UserServices.getUserById(userItem.uid)
        if (fetchCreateUser.status === 200) {
          this.configModalCreateUser = {
            data: fetchCreateUser.data.data,
            isEdit: true
          }
          this.showModalCreate = true
        } else {
          throw new Error(fetchCreateUser)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingCreateUser = false
    },
    async onClickRemoveUser (userItem) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Delete User',
        message: `Are you sure you want to delete this User ${userItem.username}`,
        okButton: 'Delete'
      })
      // If you throw an error, the method will terminate here unless you surround it wil try/catch
      if (confirmation) {
        this.onSubmitRemoveUser(userItem)
      }
    },
    async onSubmitRemoveUser (item) {
      const { UserServices } = this
      this.$loadingBar.showLoading()

      try {
        const fetchDeleteUser = await UserServices.deleteUser(item.uid)
        if (fetchDeleteUser.data) {
          this.$notifier.showMessage({ content: 'User is Deleted', color: 'bg-success', title: 'Success' })
          this.getUserList()
        } else {
          throw new Error(fetchDeleteUser)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.$loadingBar.hideLoading()
    },
    async onSubmitCreateUser (params) {
      const { UserServices } = this
      this.isLoadingCreateUser = true
      try {
        const fetchCreateUser = await UserServices.createUser(params)
        if (fetchCreateUser.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'New User is created', color: 'bg-success', title: 'Success' })
          this.getUserList()
        } else {
          throw new Error(fetchCreateUser)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.log(error)
      }
      this.isLoadingCreateUser = false
    },
    async onSubmitUpdateUser (params) {
      const { UserServices } = this
      this.isLoadingCreateUser = true
      try {
        const fetchCreateUser = await UserServices.editUser(params.uid, params)
        if (fetchCreateUser.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({ content: 'User is updated successfully', color: 'bg-success', title: 'Success' })
          this.getUserList()
        } else {
          throw new Error(fetchCreateUser)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.log(error)
      }
      this.isLoadingCreateUser = false
    },
    ...mapActions('User', [
      'fetchPost' // -> this.foo()
    ])
  }
}
</script>

<style>

</style>
