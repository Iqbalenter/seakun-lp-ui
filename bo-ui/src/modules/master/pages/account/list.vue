<template>
  <div>
    <div class="content-header mb">
      <Container fluid>
        <Row>
          <Column class="col-sm-1">
            <h1 class="m-0 text-dark">
              Group
            </h1>
          </Column>
          <Column
            class="col-sm-11 d-flex justify-content-end align-items-center"
          >
            <Button
              variant="primary"
              size="sm"
              class="ml-3"
              @click="onChangeModalCreate('CREATE')"
            >
              Add Group
            </Button>
          </Column>
        </Row>
        <Row class="mt-3">
          <Column
            class="col-sm-12 d-flex flex-wrap justify-content-start align-items-center"
            style="gap: 10px"
          >
            <Input
              v-model="keyword"
              :init-value="keyword"
              placeholder="Search Group.."
              class="d-flex w-filter"
              @enterKey="onSubmitFilter"
            />
            <Input
              v-model="paymentDay"
              :init-value="paymentDay"
              placeholder="Payment Date.."
              class="d-flex w-filter"
              @enterKey="onSubmitFilter"
            />
            <Input
              v-model="group"
              :init-value="group"
              placeholder="Group Number.."
              class="d-flex w-filter"
              @enterKey="onSubmitFilter"
            />
            <Input
              v-model="accountPrice"
              :init-value="accountPrice"
              placeholder="Account Price.."
              class="d-flex w-filter"
              @enterKey="onSubmitFilter"
            />
            <Input
              v-model="groupMember"
              :init-value="groupMember"
              placeholder="Group Member.."
              class="d-flex w-filter"
              @enterKey="onSubmitFilter"
            />
            <Input
              v-model="paramGetAccountList.totalOccupied"
              :init-value="paramGetAccountList.totalOccupied"
              :disabled="disabledTotalOccupied"
              placeholder="Total Occupied"
              class="d-flex w-filter"
              type="number"
              @enterKey="onSubmitFilter"
            />
            <Input
              v-model="paramGetAccountList.totalAvailable"
              :init-value="paramGetAccountList.totalAvailable"
              :disabled="disabledTotalAvailable"
              placeholder="Total Available"
              class="d-flex w-filter"
              type="number"
              @enterKey="onSubmitFilter"
            />
            <SelectOptions
              class="d-flex w-filter"
              title="All Groups"
              :data-list="listFilterAvailable"
              :reset-value="isResetFilter"
              @chooseOption="onClickOptionsAvailable"
            />
            <SelectOptions
              class="d-flex w-filter"
              title="All Status"
              :data-list="ACCOUNT_STATUS"
              :reset-value="isResetFilter"
              @chooseOption="onClickOptionsStatus"
            />
            <SelectOptions
              class="d-flex w-filter"
              title="All Payment"
              :data-list="PAYMENT_STATUS"
              :reset-value="isResetFilter"
              @chooseOption="onClickOptionPaymentStatus"
            />
            <SelectOptions
              class="d-flex w-filter"
              title="All Type"
              :data-list="listFilterhost"
              :reset-value="isResetFilter"
              @chooseOption="onClickOptionHost"
            />
            <v-select
              v-model="paymentAdmin"
              class="bg-white w-filter-2"
              label="text"
              placeholder="Payment Card"
              :clearable="false"
              :options="seakunPaymentList"
              @search="onSearchSeakunPayment"
            >
              <template slot="no-options">
                no payment found
              </template>
              <template slot="option" slot-scope="option">
                <div class="d-center">
                  {{ option.text }}
                </div>
              </template>
              <template slot="selected-option" slot-scope="option">
                <div class="selected d-center">
                  {{ option.text }}
                </div>
              </template>
              <template #search="{ attributes, events }">
                <input class="vs__search" v-bind="attributes" v-on="events">
              </template>
            </v-select>
            <SelectOptions
              v-if="isFilterNetflix"
              class="d-flex w-filter"
              title="All Netflix"
              :data-list="listFilterNetflixTv"
              @chooseOption="onClickOptioNetflixTv"
            />
            <Input
              v-model="includeNotes"
              :init-value="includeNotes"
              placeholder="Include in notes.."
              class="d-flex w-filter"
              @enterKey="onSubmitFilter"
            />
            <Input
              v-model="excludeNotes"
              :init-value="excludeNotes"
              placeholder="Exclude in notes.."
              class="d-flex w-filter"
              @enterKey="onSubmitFilter"
            />
            <Button
              variant="primary"
              size="sm"
              class="px-3 d-flex align-items-center"
              @click="onSubmitFilter"
            >
              <IconFilter color="white" />
              Filter
            </Button>
            <Button
              variant="primary"
              size="sm"
              class="px-d-flex align-items-center"
              @click="onResetFilter"
            >
              <span>
                <IconRefresh color="white" />
              </span>
            </Button>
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
                <div v-if="providerList.loading">
                  <Shimmer />
                </div>
                <div v-else class="provider-container">
                  <div class="provider-container">
                    <div v-for="provider in providerFilter" :key="provider.id">
                      <div
                        v-if="provider.isAll"
                        :class="[
                          'icon-wrapper',
                          {
                            'is-active':
                              paramGetAccountList.providerUid === null,
                          },
                        ]"
                        @click="onClickTabProvider(provider)"
                      >
                        All
                      </div>
                      <div
                        v-else
                        :class="[
                          'icon-wrapper',
                          {
                            'is-active':
                              provider.uid === paramGetAccountList.providerUid,
                          },
                        ]"
                        @click="onClickTabProvider(provider)"
                      >
                        <img
                          class="icon-provider"
                          :src="`/images/icons/${provider.slug}.svg`"
                          :alt="`icon ${provider.name}`"
                        >
                      </div>
                    </div>
                  </div>
                </div>
              </Column>
            </Row>
          </template>
          <template #card-body>
            <div v-if="accountList.list && accountList.list.length > 0" class="text-right">
              Total: {{ accountList.pagination.numOfResults }}
            </div>
            <Table
              :account-list="accountList"
              :pagination="accountList.pagination"
              :is-loading-account-list="isLoadingAccountList"
              :is-show-welcome-card="isFirstOpen"
              @onClickEditMemberOrder="onClickEditMemberOrder"
              @onClickRemoveMemberOrder="onClickRemoveMemberOrder"
              @onClickAccountItem="onClickAccountItem"
              @clickPagination="clickPagination"
              @showNotes="showNotes"
              @onClickAddMember="addAccountGroup"
              @onClickPushNotifCredential="sendPushNotifCredential"
              @onClickEditProfile="onClickEditProfile"
              @onClickEmail="hanldeOpenEmailsDetails"
              @refresh="getAccountList"
              @onClickHistory="getAccountGroupOrderHistory"
              @onClickFetchAllHistory="fetchAllAccountGroupOrderHistory"
              @onClickMigrate="onClickMigrate"
            />
          </template>
        </Card>
      </Container>
      <ModalCreate
        :show-modal-create="showModalCreate"
        :is-loading-create-provider="isLoadingCreateProvider"
        :is-loading-email-available="isLoadingEmailAvailable"
        :provider-list="providerListDropDown"
        :email-list="emailList"
        :payment-bank-seakun="paymentBankSeakun"
        :payment-bank-customer="paymentBankCustomer"
        @onSubmitCreateAccount="onSubmitCreateAccount"
        @onChangeModalCreate="onChangeModalCreate"
      />
      <ModalMemberAssignOrder
        :show-modal-member-assign-order="showModalMemberAssignOrder"
        :data-member="dataDetailMember"
        :is-netflix="isNetflix"
        :provider-slug="providerSlug"
        @onSaveAssignOrder="onSaveAssignOrder"
        @onChangeModalAssignOrder="onChangeModalAssignOrder"
      />
      <ModalConfirmation ref="modalConfirmation" />
      <ModalNotes
        :show-modal-notes="isShowModalNotes"
        :notes="fullNotes"
        @onClose="onCloseModalNotes"
      />
      <ModalEditProfile
        :is-show="isShowModalEditProfile"
        :data-members="selectedAccountMembers"
        @onClose="onCloseEditProfile"
      />
      <ModalEmailDetails
        :is-show="isShowModalEmailDetails"
        :email-uid="emailUid"
        @onClose="isShowModalEmailDetails = !isShowModalEmailDetails"
      />
      <ModalSendNotificationCredential
        :show-modal-send-notification="showModalSendPushNotificationCredential"
        :data-account="account"
        :members="selectedMembers"
        @onSubmitSendNotification="onSubmitSendNotification"
        @onClose="showModalSendPushNotificationCredential = !showModalSendPushNotificationCredential"
      />
      <ModalAccountOrderHistory :data="configAccountOrderHistory" @onClose="onCloseModalHistory" />
      <ModalAccountMigration
        :data-account="account"
        :members="selectedMembers"
        :show="showModalAccountMigration"
        :is-host-exist="isHostExist"
        @onClose="showModalAccountMigration = !showModalAccountMigration"
        @refesh="getAccountList"
      />
    </section>
  </div>
</template>

<script>
import Table from 'master/components/account/list/table'
import ModalNotes from 'master/components/account/list/modal-notes'
import { Container, Row, Column } from 'components/grid/'
import Card from 'components/card/card'
import Button from 'components/button'
import Input from 'components/input/input'
import { ModalConfirmation } from 'components/modal'
import ModalCreate from 'master/components/account/modal-create-account'
import ModalEditProfile from 'master/components/account/list/modal-edit-profile'
import MasterService from 'master/services'
import ModalMemberAssignOrder from 'master/components/account/list/user-member-assign-order'
import OrderServices from 'order/services'
import SelectOptions from 'components/input/select-options'
import { ACCOUNT_STATUS, PAYMENT_STATUS } from 'master/constants/referential'
import paramQueryUrl from 'helper/mixin/paramQueryUrl'
import Shimmer from 'components/shimmer'
import { mapGetters } from 'vuex'
import debounce from 'shared/helper/utils/debounce'
import IconFilter from 'shared/components/icon/filter.vue'
import IconRefresh from 'shared/components/icon/refresh.vue'
import ModalSendNotificationCredential from 'master/components/account/modal-send-notification-credential'
import ModalEmailDetails from '../../components/account/modal-email-details.vue'
import ModalAccountOrderHistory from '../../components/account/modal-account-order-history.vue'
import ModalAccountMigration from '../../components/account/modal-account-migration.vue'

export default {
  name: 'Account',
  components: {
    Container,
    Row,
    Column,
    Card,
    Table,
    Button,
    Input,
    SelectOptions,
    ModalCreate,
    ModalSendNotificationCredential,
    ModalConfirmation,
    ModalMemberAssignOrder,
    ModalNotes,
    Shimmer,
    IconFilter,
    IconRefresh,
    ModalEditProfile,
    ModalEmailDetails,
    ModalAccountOrderHistory,
    ModalAccountMigration
  },
  mixins: [paramQueryUrl('paramGetAccountList')],
  layout: 'navigation',
  middleware: ['authorize'],
  data: () => ({
    ACCOUNT_STATUS,
    PAYMENT_STATUS,
    MasterService,
    keyword: '',
    paymentDay: '',
    group: '',
    accountStatus: '',
    groupAvailability: '',
    paymentStatus: '',
    accountPrice: '',
    paymentAdmin: '',
    includeNotes: '',
    excludeNotes: '',
    groupMember: null,
    paramGetAccountList: {
      limit: 1,
      page: 1,
      providerUid: null,
      status: null,
      group: null,
      paymentDay: null,
      isAvailable: null,
      paymentStatusId: null,
      keyword: null,
      isHost: null,
      accountPrice: null,
      isNetflixTv: null,
      seakunPayment: null,
      includeNotes: null,
      excludeNotes: null,
      groupMember: null,
      totalOccupied: null,
      totalAvailable: null

    },
    configModalCreateAccount: {
      data: {},
      isEdit: false
    },
    accountList: {},
    paymentBankSeakun: [],
    paymentBankCustomer: [],
    isLoadingAccountList: true,
    showModalCreate: false,
    showModalSendPushNotificationCredential: false,
    isLoadingCreateProvider: false,
    isLoadingEmailAvailable: true,
    dataDetailMember: {},
    showModalMemberAssignOrder: false,
    isLoadingProviderList: true,
    emailList: [],
    isNetflix: false,
    isShowModalEmailDetails: false,
    emailUid: '',
    providerSlug: '',
    providerUid: '',
    listFilterAvailable: [
      {
        text: 'Available Groups',
        value: 2
      },
      {
        text: 'Full Groups',
        value: 1
      },
      {
        text: 'Empty Groups',
        value: 0
      }
    ],
    listFilterhost: [
      {
        text: 'Has User Host',
        value: 1
      },
      {
        text: 'All Reguler',
        value: 0
      }
    ],
    listFilterNetflixTv: [
      {
        text: 'Has TV',
        value: 1
      },
      {
        text: 'No TV yet',
        value: 0
      }
    ],
    fullNotes: '',
    isShowModalNotes: false,
    isFirstOpen: true,
    isFilterNetflix: false,
    filterSeakunPayment: {
      page: 1,
      limit: 200,
      keyword: ''
    },
    seakunPaymentList: [],
    isResetFilter: false,
    isShowModalEditProfile: false,
    selectedAccountMembers: [],
    account: null,
    configAccountOrderHistory: {
      isShow: false,
      data: [],
      isFetchingHistory: false
    },
    selectedMembers: [],
    showModalAccountMigration: false,
    isHostExist: false
  }),
  computed: {
    ...mapGetters({
      providerList: 'Provider/getProvider',
      providerListDropDown: 'Provider/getProviderDropDown'
    }),
    providerFilter () {
      return [
        {
          id: 0,
          providerUid: null,
          isAll: true
        },
        ...this.providerList.list
      ]
    },
    disabledTotalAvailable () {
      const { totalOccupied } = this.paramGetAccountList
      return totalOccupied !== null && totalOccupied !== '' && !isNaN(totalOccupied)
    },
    disabledTotalOccupied () {
      const { totalAvailable } = this.paramGetAccountList
      return totalAvailable !== null && totalAvailable !== '' && !isNaN(totalAvailable)
    }
  },
  watch: {
    paymentAdmin (val) {
      if (val) {
        this.paramGetAccountList = {
          ...this.paramGetAccountList,
          seakunPayment: val.value
        }
        this.getAccountList()
      }
    }
  },
  mounted () {
    this.getParamUrl()
    this.MasterService = new MasterService(this)
    this.OrderServices = new OrderServices(this)
    this.getIntialData()
  },
  methods: {
    async getIntialData () {
      if (Object.keys(this.paramGetAccountList).length > 2) {
        await this.getAccountList()
      }
      await this.getPaymentCustomer()
    },
    getParamUrl () {
      const { keyword, paymentDay, group } = this.paramGetAccountList
      this.keyword = keyword
      this.paymentDay = paymentDay
      this.group = group
    },
    onSubmitFilter () {
      const { totalAvailable, totalOccupied } = this.paramGetAccountList
      this.paramGetAccountList = {
        ...this.paramGetAccountList,
        group: this.group,
        limit: 5,
        page: 1,
        paymentDay: this.paymentDay,
        keyword: this.keyword,
        accountPrice: this.accountPrice,
        includeNotes: this.includeNotes,
        excludeNotes: this.excludeNotes,
        groupMember: this.groupMember,
        totalAvailable: totalAvailable || null,
        totalOccupied: totalOccupied || null
      }
      this.getAccountList()
    },
    onClickOptionsStatus (status) {
      this.paramGetAccountList = {
        ...this.paramGetAccountList,
        group: this.group,
        paymentDay: this.paymentDay,
        keyword: this.keyword,
        accountPrice: this.accountPrice,
        groupMember: this.groupMember,
        status: status === '' ? null : status,
        limit: 5,
        page: 1
      }
      this.getAccountList()
    },
    onClickOptionPaymentStatus (payment) {
      this.paramGetAccountList = {
        ...this.paramGetAccountList,
        group: this.group,
        paymentDay: this.paymentDay,
        keyword: this.keyword,
        accountPrice: this.accountPrice,
        groupMember: this.groupMember,
        paymentStatusId: payment === '' ? null : payment,
        limit: 5,
        page: 1
      }
      this.getAccountList()
    },
    onClickOptionsAvailable (available) {
      this.paramGetAccountList = {
        ...this.paramGetAccountList,
        group: this.group,
        paymentDay: this.paymentDay,
        keyword: this.keyword,
        accountPrice: this.accountPrice,
        groupMember: this.groupMember,
        isAvailable: available === '' ? null : available,
        limit: 5,
        page: 1
      }
      this.getAccountList()
    },
    onClickOptionHost (isHost) {
      this.paramGetAccountList = {
        ...this.paramGetAccountList,
        group: this.group,
        paymentDay: this.paymentDay,
        keyword: this.keyword,
        accountPrice: this.accountPrice,
        groupMember: this.groupMember,
        isHost: isHost === '' ? null : isHost,
        limit: 5,
        page: 1
      }
      this.getAccountList()
    },
    onClickOptioNetflixTv (isTv) {
      this.paramGetAccountList = {
        ...this.paramGetAccountList,
        group: this.group,
        paymentDay: this.paymentDay,
        keyword: this.keyword,
        accountPrice: this.accountPrice,
        groupMember: this.groupMember,
        isNetflixTv: isTv === '' ? null : isTv,
        limit: 5,
        page: 1
      }
      this.getAccountList()
    },
    onChangeModalAssignOrder () {
      this.showModalMemberAssignOrder = !this.showModalMemberAssignOrder
      this.isNetflix = false
      this.providerSlug = ''
    },
    showNotes (notes) {
      this.fullNotes = notes
      this.isShowModalNotes = true
    },
    onCloseModalNotes () {
      this.isShowModalNotes = false
    },
    onCloseEditProfile () {
      this.isShowModalEditProfile = false
    },
    onClickEditProfile (data) {
      this.selectedAccountMembers = data.accountGroup
      this.isShowModalEditProfile = true
    },
    async getAccountList () {
      this.isFirstOpen = false
      this.isLoadingAccountList = true
      const { MasterService, paramGetAccountList } = this
      try {
        const fetchAccountList = await MasterService.getAccount(
          paramGetAccountList
        )
        if (fetchAccountList.data) {
          const { data, pagination } = fetchAccountList.data
          this.accountList = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchAccountList)
        }
      } catch (error) {
        this.accountList = {
          list: [],
          pagination: {
            currentPage: 1,
            numOfPages: 1,
            numOfResults: 10,
            perPages: 10
          }
        }
        console.error(error)
      }
      this.isLoadingAccountList = false
    },
    onChangeModalCreate (type) {
      if (type === 'CREATE') {
        this.configModalCreateAccount = {
          ...this.configModalCreateAccount,
          isEdit: false,
          data: {}
        }
      }
      this.showModalCreate = !this.showModalCreate
    },
    async getEmailAvailable (providerUid) {
      const { MasterService } = this
      this.isLoadingEmailAvailable = true
      try {
        const fetchGetEmail = await MasterService.getEmail({
          page: 1,
          limit: 10000,
          exclude: providerUid
        })
        if (fetchGetEmail.data) {
          const { data } = fetchGetEmail.data

          this.emailList = data.map((value) => {
            return {
              ...value,
              value: value.uid,
              text: value.email
            }
          })
          this.isLoadingEmailAvailable = false
        } else {
          throw new Error(fetchGetEmail)
        }
      } catch (error) {
        console.error(error)
      }
    },
    async getPaymentCustomer () {
      const { MasterService } = this
      try {
        const fetchGetEmail = await MasterService.getSeakunPaymentFrom({
          page: 1,
          limit: 100
        })
        if (fetchGetEmail.data) {
          const { data } = fetchGetEmail.data

          this.paymentBankCustomer = data.map((value) => {
            return {
              ...value,
              value: value.bank.uid,
              text: value.bank.value
            }
          })
        } else {
          throw new Error(fetchGetEmail)
        }
      } catch (error) {
        console.error(error)
      }
    },
    onClickTabProvider (provider) {
      this.paramGetAccountList = {
        ...this.paramGetAccountList,
        page: 1,
        providerUid: provider.uid,
        isNetflixTv: null
      }
      this.providerUid = provider.uid
      this.isFilterNetflix = provider.slug === 'netflix'
      this.getAccountList()
    },
    clickPagination (item) {
      this.paramGetAccountList = { ...this.paramGetAccountList, page: item }
      this.getAccountList()
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },

    onClickAccountItem (uid) {
      this.$router.push(`account/${uid}`)
    },
    async onSubmitDeleteAccount (item) {
      const { MasterService } = this
      this.$loadingBar.showLoading()

      try {
        const fetchDeleteAccount = await MasterService.deleteAccount(item.uid)
        if (fetchDeleteAccount.data) {
          this.$notifier.showMessage({
            content: 'Account is Deleted',
            color: 'bg-success',
            title: 'Success'
          })
          this.getAccountList()
        } else {
          throw new Error(fetchDeleteAccount)
        }
      } catch (error) {
        console.error(error)
        this.$notifier.showMessage({
          content: 'Error occured, Please try again later',
          color: 'bg-danger',
          title: 'Error'
        })
      }
      this.$loadingBar.hideLoading()
    },
    async fetchGetDetailAccountByid (uid) {
      const { MasterService } = this

      const fetchCreateProvider = await MasterService.getAccountById(uid)
      if (fetchCreateProvider.status === 200) {
        return fetchCreateProvider.data.data
      } else {
        throw new Error(fetchCreateProvider)
      }
    },
    async getLatestGroupProvider (providerUid) {
      const { MasterService } = this
      try {
        const getLatestGroupProvider = await MasterService.getLatestGroup(
          providerUid
        )
        if (getLatestGroupProvider.data) {
          return getLatestGroupProvider.data
        }
      } catch (error) {
        if (error.response?.data?.code === 500) {
          return {
            data: 1
          }
        }
        return null
      }
      return null
    },
    async getPaymentSeakunBank () {
      const { MasterService } = this
      try {
        const accountBankSeakun = await MasterService.getPaymentBankSeakun(
          1,
          1050
        )
        if (accountBankSeakun.data.data) {
          const dataBank = accountBankSeakun.data.data
          const mappingBank = dataBank.map(bank => ({
            value: bank.uid,
            text: `${bank.bank.value} - ${bank.bankAccountName} ${
              bank.cardType.value ? `- ${bank.cardType.value}` : ''
            } - ${bank.bankAccountNumber}`,
            name: bank.bank.value
          }))
          this.paymentBankSeakun = mappingBank
        }
      } catch (error) {
        console.error(error)
        return null
      }
      return null
    },
    async onSubmitCreateAccount (params) {
      const { MasterService, getLatestGroupProvider } = this
      this.isLoadingCreateProvider = true
      this.$loadingBar.showLoading()
      try {
        const getLatestGroupprovider = await getLatestGroupProvider(
          params.providerUid
        )
        if (typeof getLatestGroupprovider.data === 'undefined') {
          this.$loadingBar.hideLoading()
          this.isLoadingCreateProvider = false
          this.showModalCreate = false
          this.$notifier.showMessage({
            content: 'Failed to get latest group in provider',
            color: 'bg-danger',
            title: 'Error'
          })

          return
        }
        const fetchCreateProvider = await MasterService.createAccount({
          ...params,
          group: getLatestGroupprovider.data + 1
        })
        if (fetchCreateProvider.data) {
          this.showModalCreate = false
          this.$notifier.showMessage({
            content: 'New Account is created',
            color: 'bg-success',
            title: 'Success'
          })
          const selectedProvider = this.providerList.list.find(provider => provider.uid === params.providerUid)
          this.$activityTracker.add(`Create new group ${selectedProvider?.providerCode || ''}-${getLatestGroupprovider.data + 1}`)
          this.getAccountList()
        } else {
          throw new Error(fetchCreateProvider)
        }
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Error occured, Please try again later',
          color: 'bg-danger',
          title: 'Error'
        })
        console.error(error)
      }
      this.$loadingBar.hideLoading()
      this.isLoadingCreateProvider = false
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
    onClickEditMemberOrder (params) {
      const proverGroupUid = this.handleObjectProviderUID(
        params.providerSlug,
        params[params.providerSlug]
      )
      this.dataDetailMember = {
        ...proverGroupUid,
        uid: params.accountGroupUid,
        accountUid: params.accountUid,
        // netflixUid: params.netflixUid,
        isHost: params.isHost,
        providerSlug: params.providerSlug,
        providerUid: params.providerUid
      }
      if (params.providerSlug === 'netflix') {
        this.isNetflix = true
      }
      this.providerSlug = params.providerSlug
      this.showModalMemberAssignOrder = true
    },
    async onSaveAssignOrder (payload) {
      this.showModalMemberAssignOrder = false
      this.isNetflix = false
      this.$loadingBar.showLoading()
      try {
        let fetchOrder
        if (this.dataDetailMember.accountUid) {
          fetchOrder = await this.OrderServices.assignGroup(payload)
        } else {
          const updateStatusPayload = { status: 5 }
          fetchOrder = await this.OrderServices.updateOrderStatus(
            payload.orderUid,
            updateStatusPayload
          )
        }
        if (fetchOrder.status === 200) {
          this.$notifier.showMessage({
            content: 'Order Assigned successfully',
            color: 'bg-success',
            title: 'Success'
          })
          this.$loadingBar.hideLoading()
          const selectedGroup = this.accountList.list.find(group => group.uid === payload.accountUid)
          this.$activityTracker.add(`Assign order ${payload.orderNumber} to group ${selectedGroup?.providerCode || ''}${payload.setActive ? ' and set to active' : ''}`)
          this.getIntialData()
        } else {
          throw fetchOrder
        }
      } catch (err) {
        console.error(err)
        this.$loadingBar.hideLoading()
        this.$notifier.showMessage({
          content: 'Failed to Assign Group, Please try again later',
          color: 'bg-danger',
          title: 'Error'
        })
      }
    },
    async changeStatusOrder (orderUid, status) {
      this.$loadingBar.showLoading()
      try {
        const payload = {
          status
        }
        const fetchChangeStatus = await this.OrderServices.updateOrderStatus(
          orderUid,
          payload
        )
        if (fetchChangeStatus) {
          this.$notifier.showMessage({
            content: 'Order Status Updated successfully',
            color: 'bg-success',
            title: 'Success'
          })
        }
      } catch (err) {
        console.error(err)
        this.$loadingBar.hideLoading()
        this.$notifier.showMessage({
          content: 'Failed to Change Status Order, Please try again later',
          color: 'bg-danger',
          title: 'Error'
        })
      }
    },
    async onSubmitRemoveOrder (member) {
      const { MasterService } = this
      this.$loadingBar.showLoading()

      try {
        const fetchRemoveOrder =
          await MasterService.removeGroupMemberByOrderUid(
            member.accountUid,
            member.uid,
            member.orderUid
          )
        if (fetchRemoveOrder.data) {
          this.$notifier.showMessage({
            content: 'Member is Removed',
            color: 'bg-success',
            title: 'Success'
          })
          const selectedAccount = this.accountList.list.find(
            account => account.uid === member.accountUid
          )
          if (selectedAccount && selectedAccount.accountGroup.length > 0) {
            const selectedMember = selectedAccount.accountGroup.find(
              account => account.uid === member.uid
            )
            this.$activityTracker.add(`Remove order ${selectedMember.orderNumber} from group ${selectedAccount.providerCode}`)
          }
          this.getIntialData()
        } else {
          throw new Error(fetchRemoveOrder)
        }
      } catch (error) {
        console.error(error)
        this.$notifier.showMessage({
          content: 'Error occured, Please try again later',
          color: 'bg-danger',
          title: 'Error'
        })
      }
      this.$loadingBar.hideLoading()
    },
    sendPushNotifCredential ({ order, selectedMembers }) {
      this.showModalSendPushNotificationCredential = true
      this.account = order
      this.selectedMembers = selectedMembers
    },

    async onSubmitSendNotification (payload) {
      const { MasterService } = this
      this.isLoadingCreateProvider = true
      this.$loadingBar.showLoading()
      try {
        const fetchCreateProvider = await MasterService.sendGroupNotification(payload)
        if (fetchCreateProvider.data) {
          this.showModalSendPushNotificationCredential = false
          this.$notifier.showMessage({
            content: 'Send Push Notification Success',
            color: 'bg-success',
            title: 'Success'
          })
          this.getAccountList()
        } else {
          throw new Error(fetchCreateProvider)
        }
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Error occured, Please try again later',
          color: 'bg-danger',
          title: 'Error'
        })
        console.error(error)
      }
      this.$loadingBar.hideLoading()
    },
    async addAccountGroup (dataAccount) {
      const { MasterService } = this
      this.$loadingBar.showLoading()
      try {
        const payload = {
          accountUid: dataAccount.uid
        }
        const addAccountMember = await MasterService.addAccountGroup(payload)
        if (addAccountMember.data) {
          this.$notifier.showMessage({
            content: 'Slot is added',
            color: 'bg-success',
            title: 'Success'
          })
          this.getIntialData()
        } else {
          throw new Error(addAccountMember)
        }
      } catch (error) {
        console.error(error)
        this.$notifier.showMessage({
          content: 'Error occured, Please try again later',
          color: 'bg-danger',
          title: 'Error'
        })
      }
      this.$loadingBar.hideLoading()
    },
    handleObjectProviderUID (slug, data) {
      return { [slug]: data }
    },
    fetchSearchSeakunPayment: debounce(async function (search, loading) {
      const { MasterService } = this
      if (search.length) {
        this.filterSeakunPayment = {
          ...this.filterSeakunPayment,
          keyword: search
        }
        try {
          loading(true)
          const { page, limit, keyword } = this.filterSeakunPayment
          const fetchGetPayment = await MasterService.getPaymentBankSeakun(
            page,
            limit,
            keyword
          )
          const { data } = fetchGetPayment.data
          if (data) {
            const result = data.map((bank) => {
              return {
                value: bank.uid,
                text: `${bank.bank.value} - ${bank.bankAccountName} ${
                  bank.cardType.value ? `- ${bank.cardType.value}` : ''
                } - ${bank.bankAccountNumber}`,
                name: bank.bank.value
              }
            })
            this.seakunPaymentList = [
              {
                value: '',
                text: 'All Payment',
                name: 'All Payment'
              },
              ...result
            ]
          }
        } catch (error) {
          console.error(error)
        }
        loading(false)
      }
    }, 350),
    onSearchSeakunPayment (search, loading) {
      if (search.length) {
        this.fetchSearchSeakunPayment(search, loading)
      }
    },
    hanldeOpenEmailsDetails (uid) {
      this.emailUid = uid
      this.isShowModalEmailDetails = !this.isShowModalEmailDetails
    },
    async getAccountGroupOrderHistory (account) {
      try {
        this.configAccountOrderHistory.isFetchingHistory = true
        this.configAccountOrderHistory.isShow = true

        const data = []
        try {
          const getRes = await this.MasterService.accountGroupOrderHistory(account.uid)
          const historyData = getRes?.data?.data
          data.push({
            historyData: historyData || []
          })
        } catch (err) {
          console.error('Failed to fetch history for this slot', err)
          data.push({
            historyData: []
          })
        }

        this.configAccountOrderHistory.data = data
      } catch (error) {
        console.error('error', error)
      } finally {
        this.configAccountOrderHistory.isFetchingHistory = false
      }
    },
    async fetchAllAccountGroupOrderHistory (members) {
      try {
        this.configAccountOrderHistory.isFetchingHistory = true
        this.configAccountOrderHistory.isShow = true
        const data = []
        for (const member of members) {
          try {
            const getRes = await this.MasterService.accountGroupOrderHistory(member.uid)
            const historyData = getRes?.data?.data

            data.push({
              name: member.name,
              historyData: historyData || []
            })
          } catch (err) {
            console.error(`Failed to fetch history for ${member.name}`, err)
            data.push({
              name: member.name,
              historyData: []
            })
          }
        }

        this.configAccountOrderHistory.data = data
      } catch (error) {
        console.error('error', error)
      } finally {
        this.configAccountOrderHistory.isFetchingHistory = false
      }
    },
    onCloseModalHistory () {
      this.configAccountOrderHistory = {
        isFetchingHistory: false,
        isShow: false,
        data: []
      }
    },
    onResetFilter () {
      this.paramGetAccountList = {
        limit: 1,
        page: 1,
        providerUid: null,
        status: null,
        group: null,
        paymentDay: null,
        isAvailable: null,
        paymentStatusId: null,
        keyword: null,
        isHost: null,
        accountPrice: null,
        isNetflixTv: null,
        seakunPayment: null,
        includeNotes: null,
        excludeNotes: null,
        groupMember: null
      }
      this.keyword = ''
      this.paymentDay = ''
      this.group = ''
      this.accountStatus = ''
      this.groupAvailability = ''
      this.paymentStatus = ''
      this.accountPrice = ''
      this.isFilterNetflix = false
      this.paymentAdmin = ''
      this.isResetFilter = true
      this.includeNotes = ''
      this.excludeNotes = ''
      this.groupMember = null
      setTimeout(() => {
        this.isResetFilter = false
      }, 100)
    },
    onClickMigrate ({ order, selectedMembers, isHostExist }) {
      this.showModalAccountMigration = true
      this.account = order
      this.selectedMembers = selectedMembers
      this.isHostExist = isHostExist
    }
  }
}
</script>

<style>
.w-filter {
  width: 150px !important;
}
.selected {
  max-width: 220px;
  overflow: hidden !important;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.w-filter-2 {
  width: 311px !important;
}
.w-filter-2 .vs__search::placeholder {
  color: #7c7c7c !important;
}
.vs__search {
  padding: 1px 10px;
}
.tab-container {
  align-items: center;
}
.tab-provider {
  padding: 10px !important;
}
.provider-container {
  display: flex !important;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.all-btn {
  max-width: max-content;
  background-color: green;
}
.icon-wrapper {
  width: 30px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  padding-bottom: 8px;
  --underline-color: #86d0c1;
  --underline-size: 5px;
  --animation-time: 200ms;
}
.icon-wrapper::after {
  content: '';
  display: block;
  bottom: 0;
  left: 0;
  width: 30px;
  height: var(--underline-size, 2px);
  position: absolute;
  background-color: var(--underline-color, currentColor);
  transition: transform ease var(--animation-time, 200ms),
    opacity ease 0ms 200ms;
  transform: translateX(100%);
  opacity: 0;
}
.icon-wrapper.is-active::after,
.icon-wrapper:hover::after {
  transform: translateX(0%);
  opacity: 1;
  color: #52af9c;
}
.icon-wrapper:hover ~ .icon-wrapper::after {
  transform: translateX(-100%);
  color: #52af9c;
}
.icon-wrapper:hover::after,
.icon-wrapper:hover::after {
  transition-delay: 0ms, 0ms;
}
.icon-wrapper.is-active {
  color: #52af9c;
}
.icon-provider {
  width: 100%;
}
</style>
