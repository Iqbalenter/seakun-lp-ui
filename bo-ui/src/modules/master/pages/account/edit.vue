<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6">
            <h1 class="m-0 text-dark">
              Edit  Group
            </h1>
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
                <h4 v-if="dataAccount.accountGroup && dataAccount.accountGroup[0].group">
                  {{ dataAccount.providerCode }} - {{ dataAccount.accountGroup[0].group }}
                </h4>
                <h4 v-else>
                  Edit Group
                </h4>
              </Column>
              <Column class="col-sm-6">
                <Button variant="primary" size="sm" class="float-sm-right" @click="showMemberListPopUp">
                  Show Member
                </Button>
              </Column>
            </Row>
          </template>
          <template #card-body>
            <FormGroupDetail
              :provider-list="providerList"
              :email-list="emailList"
              :data-account="dataAccount"
              :customer-bank="customerBank"
              :is-edit="true"
              :payment-bank-seakun="paymentBankSeakun"
              :package-list="packageList"
              @onSubmitUpdateAccount="onSubmitUpdateAccount"
            />
          </template>
        </Card>
      </Container>
      <ModalMemberList
        :show-modal-member-list="showModalMemberList"
        :fetch-data-member="fetchDataMember"
        :fetc-member-history="fetcMemberHistory"
        :data-account="dataAccount"
        @onClickMemberDetail="onClickMemberDetail"
        @onCloseModalMemberList="showModalMemberList = !showModalMemberList"
        @onClickEditMemberOrder="onClickEditMemberOrder"
        @onClickRemoveMemberOrder="onClickRemoveMemberOrder"
      />
      <ModalMemberAccountDetail
        :show-modal-member-detail="showModalMemberDetail"
        :data-account="dataAccount"
        :fetch-member-group-detail="fetchMemberGroupDetail"
        @onChangeModalDetail="showModalMemberDetail= !showModalMemberDetail"
        @onSubmitMemberUpdate="onSubmitMemberUpdate"
      />
      <ModalMemberAssignOrder
        :show-modal-member-assign-order="showModalMemberAssignOrder"
        :data-member="assignOrderMemberUid"
        @onSaveAssignOrder="onSaveAssignOrder"
        @onChangeModalAssignOrder="showModalMemberAssignOrder= !showModalMemberAssignOrder"
      />
      <ModalConfirmation
        ref="modalConfirmation"
      />
    </section>
  </div>
</template>

<script>
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import Card from 'components/card/card'
import Button from 'components/button'
import OrderServices from 'order/services'
import { ModalConfirmation } from 'components/modal'
import FormGroupDetail from 'master/components/account/edit/form'
import MasterService from 'master/services'
import ModalMemberList from 'master/components/account/edit/user-group-member'
import ModalMemberAccountDetail from 'master/components/account/edit/user-member-detail'
import ModalMemberAssignOrder from 'master/components/account/edit/user-member-assign-order'
import { toRupiah } from 'helper/utils/currency'

export default {
  name: 'Package',
  components: {
    Container,
    Row,
    Column,
    Card,
    ModalConfirmation,
    FormGroupDetail,
    ModalMemberList,
    ModalMemberAccountDetail,
    ModalMemberAssignOrder,
    Button
  },
  layout: 'navigation',
  middleware: ['authorize'],

  data: () => ({
    MasterService,
    isLoadingAccountList: true,
    showModalMemberList: false,
    showModalMemberDetail: false,
    showModalMemberAssignOrder: false,
    assignOrderMemberUid: {
      orderUid: null,
      uid: null
    },
    filterSeakunEmail: {
      page: 1,
      limit: 10,
      exclude: null
    },
    fetchDataMember: {
      loading: false,
      data: []
    },
    fetcMemberHistory: {
      loading: true,
      page: 1,
      limit: 10,
      data: []
    },
    fetchMemberGroupDetail: {
      loading: false,
      data: {
        netflix: {},
        spotify: {}
      }
    },
    paymentBankSeakun: [],
    dataAccount: {
      provider: {}
    },
    dataEmailAccount: {},
    providerList: [],
    emailList: [],
    customerBank: [],
    packageList: []

  }),
  mounted () {
    this.MasterService = new MasterService(this)
    this.OrderServices = new OrderServices(this)

    this.intialData()
  },
  methods: {
    toRupiah,
    async intialData () {
      this.$loadingBar.showLoading()
      await this.getAccountById()
      await this.getProvider()
      await this.getPaymentCustomerBank()
      this.$loadingBar.hideLoading()
    },
    async onClickMemberDetail (accountGroupDetailUid) {
      await this.getDataMemberDetail(accountGroupDetailUid)
      this.showModalMemberList = true
    },
    onClickEditMemberOrder (memberUid, orderUid) {
      this.assignOrderMemberUid = {
        uid: memberUid,
        orderUid
      }
      this.showModalMemberAssignOrder = true
    },
    async getDataMemberDetail (accountGroupDetailUid) {
      const { MasterService } = this
      this.fetchMemberGroupDetail = {
        ...this.fetchMemberGroupDetail,
        loading: true
      }
      try {
        const fetchDataDetailMember = await MasterService.getMemberGroupDetail(
          this.$route.params.id,
          accountGroupDetailUid
        )
        if (fetchDataDetailMember) {
          this.fetchMemberGroupDetail = {
            ...this.fetchMemberGroupDetail,
            data: fetchDataDetailMember.data.data
          }
          this.showModalMemberDetail = true
        }
      } catch (error) {
        console.error(error)
      }
    },
    async showMemberListPopUp () {
      try {
        this.showModalMemberList = true
        await this.getMemberListByAccountId(this.$route.params.id)
        await this.getMemberHistoryByGroupId(this.$route.params.id)
      } catch (error) {
        console.error(error)
      }
    },
    async onSaveAssignOrder (memberUid, orderUid) {
      this.showModalMemberAssignOrder = false
      this.showModalMemberList = false
      this.$loadingBar.showLoading()

      try {
        let fetchOrder
        if (this.dataAccount.uid) {
          fetchOrder = await this.OrderServices.assignGroup(orderUid, 3, this.dataAccount.uid)
        } else {
          const payload = {
            status: 5
          }
          fetchOrder = await this.OrderServices.updateOrderStatus(orderUid, payload)
        }
        if (fetchOrder) {
          this.$notifier.showMessage({ content: 'Order Assigned successfully', color: 'bg-success', title: 'Success' })
          this.$loadingBar.hideLoading()
        } else {
          throw fetchOrder
        }
      } catch (err) {
        console.error(err)
        this.$loadingBar.hideLoading()
        this.$notifier.showMessage({ content: 'Failed to Assign Group, Please try again later', color: 'bg-danger', title: 'Error' })
      }
    },
    async getMemberListByAccountId (accountId) {
      this.fetchDataMember = {
        ...this.fetchDataMember,
        loading: true
      }
      const { MasterService } = this
      try {
        const fetchDataMemberReq = await MasterService.getMemberByAccountUid(accountId)
        if (fetchDataMemberReq) {
          this.fetchDataMember = {
            ...this.fetchDataMember,
            loading: false,
            data: fetchDataMemberReq.data.data
          }
        } else {
          throw new Error(fetchDataMemberReq)
        }
      } catch (error) {
        console.error(error)
      }

      this.fetchDataMember = {
        ...this.fetchDataMember,
        loading: false
      }
    },
    async getMemberHistoryByGroupId (accountId) {
      this.fetcMemberHistory = {
        ...this.fetcMemberHistory,
        loading: true
      }
      const { MasterService, fetcMemberHistory } = this
      try {
        const fetchDataMember = await MasterService.getMemberHistoryByAccountUid(
          accountId,
          {
            page: fetcMemberHistory.page,
            limit: fetcMemberHistory.limit
          })
        if (fetchDataMember) {
          this.fetcMemberHistory = {
            ...fetcMemberHistory,
            loading: false,
            data: fetchDataMember.data.data
          }
        } else {
          throw new Error(fetchDataMember)
        }
      } catch (error) {
        console.error(error)
      }

      this.fetcMemberHistory = {
        ...this.fetcMemberHistory,
        loading: false
      }
    },
    async getAccountById () {
      this.isLoadingAccountList = true
      const { fetchGetDetailAccountByid } = this
      try {
        const fetchDataAccount = await fetchGetDetailAccountByid(this.$route.params.id)
        if (fetchDataAccount) {
          this.dataAccount = fetchDataAccount
          const providerUid = fetchDataAccount?.providerUid
          if (providerUid) {
            await this.getProviderList(providerUid)
          }
        } else {
          throw new Error(fetchDataAccount)
        }
      } catch (error) {
        console.error(error)
      }

      this.isLoadingAccountList = false
    },
    async fetchGetDetailAccountByid (uid) {
      const { MasterService } = this
      const fetchAccountByUid = await MasterService.getAccountById(uid)
      if (fetchAccountByUid.status === 200) {
        return fetchAccountByUid.data.data
      } else {
        throw new Error(fetchAccountByUid)
      }
    },
    async onSubmitUpdateAccount (uid, params) {
      const { MasterService } = this
      this.$loadingBar.showLoading()
      try {
        const fetchUpdateAccount = await MasterService.updateAccount(uid, params)
        if (fetchUpdateAccount.data) {
          this.$notifier.showMessage({ content: 'Account is Updated', color: 'bg-success', title: 'Success' })
          // this.getAccountById()
          this.$loadingBar.hideLoading()
          this.$activityTracker.add(`Update group ${params.providerCode}-${params.group}`)
          this.$router.go(-1)
        } else {
          throw new Error(fetchUpdateAccount)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        this.$loadingBar.hideLoading()
        console.error(error)
      }
    },
    async getEmail () {
      const { MasterService } = this
      try {
        const fetchGetEmail = await MasterService.getEmail({ page: 1, limit: 10000, exclude: this.dataEmailAccount.providerUid })
        if (fetchGetEmail.data) {
          const { data } = fetchGetEmail.data

          this.emailList = data.map((value) => {
            return {
              value: value.uid,
              text: value.email,
              password: value.password
            }
          })

          if (this.dataEmailAccount.email) {
            const newArr = {
              value: this.dataEmailAccount.email.uid,
              text: this.dataEmailAccount.email.email,
              password: this.dataEmailAccount.email.password
            }
            this.emailList.unshift(newArr)
          }
          this.dataAccount = this.dataEmailAccount
        } else {
          throw new Error(fetchGetEmail)
        }
      } catch (error) {
        console.error(error)
      }
    },
    async getProvider () {
      const { MasterService } = this
      try {
        const fetchGetProvider = await MasterService.getProvider({ page: 1, limit: 60 })
        if (fetchGetProvider.data) {
          const { data } = fetchGetProvider.data

          this.providerList = data.map((value) => {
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
        console.error(error)
      }
    },
    async onSubmitMemberUpdate (AccountGroupUid, params) {
      const { MasterService } = this
      this.showModalMemberDetail = false
      this.showModalMemberList = false
      this.$loadingBar.showLoading()
      try {
        const fetchUpdateAccount = await MasterService.updateAccountMember(this.$route.params.id, AccountGroupUid, params)
        if (fetchUpdateAccount.data) {
          this.showModalMemberDetail = false
          this.$notifier.showMessage({ content: 'Account is Updated', color: 'bg-success', title: 'Success' })
        } else {
          throw new Error(fetchUpdateAccount)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })

        console.error(error)
      }
      this.$loadingBar.hideLoading()
    },
    async getPaymentSeakunBank () {
      const { MasterService } = this
      try {
        const accountBankSeakun = await MasterService.getPaymentBankSeakun(1, 1050)
        if (accountBankSeakun.data.data) {
          const dataBank = accountBankSeakun.data.data
          const mappingBank = dataBank.map(bank => ({
            value: bank.uid,
            bank: bank.bank.refId,
            text: `${bank.bank.value} - ${bank.bankAccountName} ${bank.cardType.value ? `- ${bank.cardType.value}` : ''}  - ${bank.bankAccountNumber}`,
            name: bank.uid

          }))
          this.paymentBankSeakun = mappingBank
        }
      } catch (error) {
        console.error(error)
        return null
      }
      return null
    },
    async getPaymentCustomerBank () {
      const { MasterService } = this
      try {
        const fetchGetBank = await MasterService.getSeakunPaymentFrom({ page: 1, limit: 100 })
        if (fetchGetBank.data) {
          const { data } = fetchGetBank.data

          this.customerBank = data.map((value) => {
            return {
              ...value,
              value: value.bank.uid,
              text: value.bank.value
            }
          })
        } else {
          throw new Error(fetchGetBank)
        }
      } catch (error) {
        console.error(error)
      }
    },
    async onClickRemoveMemberOrder (member) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Remove Member',
        message: `Are you sure you want to remove this member ${member.name}?`,
        okButton: 'Remove'
      })
      // If you throw an error, the method will terminate here unless you surround it wil try/catch
      if (confirmation) {
        this.onSubmitRemoveOrder(member)
      }
    },
    async onSubmitRemoveOrder (member) {
      const { MasterService } = this
      this.$loadingBar.showLoading()

      try {
        const fetchRemoveOrder = await MasterService.removeGroupMemberByOrderUid(member.uid, member.orderUid)
        if (fetchRemoveOrder.data) {
          this.$notifier.showMessage({ content: 'Member is Removed', color: 'bg-success', title: 'Success' })
          this.getMemberListByAccountId(member.accountUid)
        } else {
          throw new Error(fetchRemoveOrder)
        }
      } catch (error) {
        console.error(error)
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
      }
      this.$loadingBar.hideLoading()
    },
    async getProviderList (providerUid) {
      try {
        if (!providerUid) {
          return
        }
        const payload = {
          page: 1,
          limit: 10,
          providerUid
        }
        const getRes = await this.MasterService.getPackage(payload)
        const data = getRes?.data?.data
        if (data) {
          this.packageList = data.map((value) => {
            return {
              ...value,
              value: value.uid,
              text: value.name,
              key: `${value.name} (${value.memberLimit} Member) - ${this.toRupiah(value.providerPrice)} `
            }
          })
        }
      } catch (error) {
        console.error(error)
      }
    }
  }

}
</script>

<style>

</style>
