<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-12 d-flex justify-content-between">
            <h1 class="m-0 text-dark">
              Order List
            </h1>
            <div class="mt-3 nowrap">
              Total Orders:
              <span
                v-if="orders.pagination && orders.pagination.numOfResults"
              >
                {{ orders.pagination.numOfResults }}
              </span>
              <span v-else>0</span>
            </div>
          </Column>
        </Row>
      </Container>
    </div>
    <section class="content">
      <Container fluid>
        <Card class="order-list">
          <template #card-header>
            <Tabs>
              <Tab
                :active="filterOrder.status == undefined"
                @click="onClickTab(undefined)"
              >
                All
              </Tab>
              <Tab
                :active="
                  filterOrder.status === ORDER_STATUS.WAITING_FOR_FOLLOWUP
                "
                @click="onClickTab(ORDER_STATUS.WAITING_FOR_FOLLOWUP)"
              >
                Waiting For Follow-up
              </Tab>
              <Tab
                :active="filterOrder.status === ORDER_STATUS.REGISTERED"
                @click="onClickTab(ORDER_STATUS.REGISTERED)"
              >
                Registered
              </Tab>
              <Tab
                :active="
                  filterOrder.status === ORDER_STATUS.WAITING_FOR_CONFIRMATION
                "
                @click="onClickTab(ORDER_STATUS.WAITING_FOR_CONFIRMATION)"
              >
                Waiting For Confirmation
              </Tab>
              <Tab
                :active="filterOrder.status === ORDER_STATUS.ACTIVE"
                @click="onClickTab(ORDER_STATUS.ACTIVE)"
              >
                Active
              </Tab>
              <Tab
                :active="filterOrder.status === ORDER_STATUS.PENDING"
                @click="onClickTab(ORDER_STATUS.PENDING)"
              >
                Pending
              </Tab>
              <Tab
                :active="filterOrder.status === ORDER_STATUS.CANCEL"
                @click="onClickTab(ORDER_STATUS.CANCEL)"
              >
                Cancel
              </Tab>
              <Tab
                :active="filterOrder.status === ORDER_STATUS.REFUND"
                @click="onClickTab(ORDER_STATUS.REFUND)"
              >
                Refund
              </Tab>
            </Tabs>
          </template>
          <template #card-body>
            <Row class="my-n3">
              <Column
                class="col-sm-12 d-flex flex-wrap justify-content-start align-items-center mt-4"
                style="gap: 10px"
              >
                <Input
                  v-model="inputSearchOrder"
                  :init-value="inputSearchOrder"
                  placeholder="Search email, phone, order"
                  class="d-flex w-filter"
                  @enterKey="onSubmitFilter('search')"
                />
                <Input
                  v-model="profileName"
                  :init-value="profileName"
                  placeholder="Profile name"
                  class="d-flex w-filter"
                  @enterKey="onSubmitFilter"
                />

                <Input
                  v-model="profileEmail"
                  :init-value="profileEmail"
                  placeholder="Profile email"
                  class="d-flex w-filter"
                  @enterKey="onSubmitFilter"
                />
                <Input
                  v-model="profilePhone"
                  :init-value="profilePhone"
                  placeholder="Profile phone"
                  class="d-flex w-filter"
                  @enterKey="onSubmitFilter"
                />
                <SelectOptions
                  v-model="orderBy"
                  class="d-flex w-filter"
                  title="Sort By"
                  :data-list="sortingOptionList"
                  :reset-value="isResetFilter"
                  @chooseOption="onClickSortAscending"
                />
                <SelectOptions
                  class="d-flex w-filter"
                  :init-value="null"
                  title="Host & Reguler"
                  :data-list="sortingOptionHost"
                  :reset-value="isResetFilter"
                  @chooseOption="onSelectHaveHost"
                />
                <SelectOptions
                  v-if="filterOrder.status === ORDER_STATUS.PENDING"
                  :init-value="filterOrder.typeReminder"
                  title="All Pending"
                  class="d-flex w-filter"
                  :data-list="dataSort"
                  :reset-value="isResetFilter"
                  @chooseOption="onClickSortTypeReminder"
                />
                <Toggle
                  v-model="isLockedByMe"
                  :value="isLockedByMe"
                  name="isLockedByMe"
                  label="Locked By Me"
                  class="ml-3 mt-2"
                  :true-value="1"
                  :false-value="0"
                  :checked="isLockedByMe === 1"
                  @change="onSubmitFilter('toggleLock')"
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
                  class="px-d-flex align-items-center ml-1"
                  @click="onResetFilter"
                >
                  <span>
                    <IconRefresh color="white" />
                  </span>
                </Button>
              </Column>
              <!-- <Column class="py-4 text-right col-2">
                <div class="mt-3 nowrap">
                  Total Orders:
                  <span
                    v-if="orders.pagination && orders.pagination.numOfResults"
                  >
                    {{ orders.pagination.numOfResults }}
                  </span>
                  <span v-else>0</span>
                </div>
              </Column> -->
            </Row>
            <Provider transform="none" class="mt-5" @onSelectProvider="onClickOptionsProvider" />
            <Table
              :data-order="orders"
              :pagination="orders.pagination"
              :is-loading-order-list="orders.loading"
              :is-default-state="isDefaultState"
              @clickPagination="clickPagination"
              @onClickItem="onClickItem"
              @onClickChangeStatus="onClickChangeStatus"
              @onClickExtendOrder="onSubmitExtendOrder"
              @onOpenChatUser="onOpenChatUser"
              @onOpenPaymentSlip="onOpenPaymentSlip"
              @clickCopyHandler="clickCopyHandler"
              @onClickAssignGroup="onClickAssignGroup"
              @onClickEditNotes="onClickEditNotes"
              @onClickFollowUp="onClickFollowUp"
            />
          </template>
        </Card>
      </Container>
      <ModalConfirmation ref="modalConfirmation" />
      <ModalPaymentSlip
        :is-loading="configPaymentSlip.isLoading"
        :is-loading-available-group="loadingAvailableGroup"
        :show-modal-payment-slip="configPaymentSlip.isOpen"
        :data-order="configPaymentSlip.data"
        :data-available-group="availableGroup"
        :package-variant="packageVariant"
        :data-detail-payment="dataPayment"
        @onClickAssignGroup="onSubmitAssignGroup"
        @onClickExtendOrder="onSubmitExtendOrder"
        @onClose="
          (e) => {
            configPaymentSlip = { ...configPaymentSlip, isOpen: false }
          }
        "
        @onOpenChatUser="onOpenChatUser"
        @onClickAddNewGroup="onChangeModalCreate"
      />
      <ModalAssignGroup
        :show-modal-assign-group="configAssignGroup.isOpen"
        :data-order="configAssignGroup.data"
        :data-available-group="availableGroup"
        :package-variant="packageVariant"
        :is-loading="loadingAvailableGroup"
        @onClickAssignGroup="onSubmitAssignGroup"
        @onClose="
          (e) => {
            configAssignGroup = { ...configAssignGroup, isOpen: false }
          }
        "
        @onClickAddNewGroup="onChangeModalCreate"
      />
      <ModalEditNotes
        :show-modal-notes="orderNotes.isOpen"
        :data-order="orderNotes.data"
        @onClickEditNotes="editNotes"
        @onClose="
          (e) => {
            orderNotes = { ...orderNotes, isOpen: false }
          }
        "
      />
      <ModalChatUser
        :show-modal-chat-user="configModalChatUser.isOpen"
        :data-order="configModalChatUser.data"
        @onClose="
          (e) => {
            configModalChatUser = { ...configModalChatUser, isOpen: false }
          }
        "
        @clickCopyHandler="clickCopyHandler"
      />
      <ModalChatExtend :selected-order="orderForPaymentSlip" />
      <ModalCreate
        :show-modal-create="showModalCreate"
        :is-loading-create-provider="isLoadingCreateProvider"
        :is-loading-email-available="isLoadingEmailAvailable"
        :provider-list="providerList"
        :email-list="emailList"
        :payment-bank-seakun="paymentBankSeakun"
        :payment-bank-customer="paymentBankCustomer"
        :is-from-order-page="isFromOrderPage"
        :provider-uid-from-order="providerUidNewAccount"
        @onSubmitCreateAccount="onSubmitCreateAccount"
        @getEmailAvailable="getEmailAvailable"
        @onChangeModalCreate="onCloseModalCreate"
      />
      <ModalEditExpireAt />
      <ModalEditContact />
      <ModalUpdateStatus />
      <ModalResendMessage
        :data-message="dataMessage"
        :show-modal="isShowModalResendMessage"
        @onClose="onCloseModalResendMessage"
        @onClickResendMessage="onClickResendMessage"
      />
      <ModalEditVariant />
      <ChatWidget v-if="isShowChatWidget" />
      <ChatConfig />
      <ModalFollowUp
        v-if="configFollowUpModal.isShow"
        :is-show="configFollowUpModal.isShow"
        :data="configFollowUpModal.data"
        @onClose="onCloseModalFollowUp"
      />
      <ModalOrderAccountHistory />
    </section>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import Table from 'order/components/order/table'
import ModalChatUser from 'order/components/order/modal-chat-user'
import ModalChatExtend from 'order/components/order/modal-chat-extend-order'
import ModalResendMessage from 'order/components/order/modal-resend-message'
import ModalPaymentSlip from 'order/components/order/modal-payment-slip'
import ModalAssignGroup from 'order/components/order/modal-assign-group'
import ModalEditNotes from 'order/components/order/modal-edit-notes'
import ModalCreate from 'master/components/account/modal-create-account'
import ModalEditExpireAt from 'order/components/order/modal-edit-expireAt'
import ModalEditContact from 'order/components/order/modal-edit-contact'
import ModalUpdateStatus from 'order/components/order/modal-update-status'
import { MODAL_TYPE } from 'order/stores/order-list.js'

import MasterService from 'master/services'
import PaymentService from 'order/services/payment'

import { Container, Row, Column } from 'components/grid/'
import Card from 'components/card/card'
import InputButton from 'components/input/input-button'
import SelectOptions from 'components/input/select-options'
import { Tabs, Tab } from 'components/tabs/'
import { ModalConfirmation } from 'components/modal'
import {
  getOrderStatusLabel,
  ORDER_STATUS
} from 'order/constant/referential.js'
import Provider from 'components/select-option/provider.vue'
import Toggle from 'components/input/togle'
import Button from 'components/button'
import IconFilter from 'shared/components/icon/filter.vue'
import IconRefresh from 'shared/components/icon/refresh.vue'
import Input from 'components/input/input'
import ModalEditVariant from '../../components/order/modal-edit-variant.vue'
import ChatWidget from '../../components/chat-widget/index.vue'
import ChatConfig from '../../components/chat-widget/chat-config.vue'
import ModalFollowUp from '../../components/order/modal-followup'
import ModalOrderAccountHistory from '../../components/order/modal-order-account-history.vue'

export default {
  name: 'Package',
  components: {
    Container,
    Row,
    Column,
    Card,
    Table,
    InputButton,
    SelectOptions,
    Tabs,
    Tab,
    ModalConfirmation,
    ModalChatUser,
    ModalPaymentSlip,
    ModalCreate,
    ModalAssignGroup,
    ModalEditNotes,
    ModalEditExpireAt,
    ModalResendMessage,
    ModalEditContact,
    ModalUpdateStatus,
    ModalEditVariant,
    ChatWidget,
    ChatConfig,
    ModalChatExtend,
    ModalFollowUp,
    Provider,
    Toggle,
    ModalOrderAccountHistory,
    Button,
    IconFilter,
    IconRefresh,
    Input
  },
  layout: 'navigation',
  middleware: ['authorize'],

  data: () => ({
    MODAL_TYPE,
    MasterService,
    PaymentService,
    ORDER_STATUS,
    inputSearchOrder: '',
    profilePhone: '',
    profileEmail: '',
    profileName: '',
    isLockedByMe: 0,
    isResetFilter: false,
    orderBy: '',
    orderForPaymentSlip: {},
    dataSort: [
      {
        text: 'Reminder 1',
        value: 'r1'
      },
      {
        text: 'Reminder 2',
        value: 'r2'
      },
      {
        text: 'Expired',
        value: 'r3'
      }
    ],
    sortingOptionList: [
      {
        text: 'Desc',
        value: 'DESC'
      },
      {
        text: 'Asc',
        value: 'ASC'
      }
    ],
    sortingOptionHost: [
      {
        text: 'Host & Reguler',
        value: null
      },
      {
        text: 'Host',
        value: 1
      },
      {
        text: 'Reguler',
        value: 0
      }
    ],
    configModalChatUser: {
      isOpen: false,
      data: {}
    },
    whatsappChat: '',
    phone: '',
    configPaymentSlip: {
      isLoading: false,
      isOpen: false,
      data: {}
    },
    configAssignGroup: {
      isOpen: false,
      data: {}
    },
    orderNotes: {
      isOpen: false,
      data: {}
    },
    paymentBankSeakun: [],
    paymentBankCustomer: [],
    showModalCreate: false,
    isLoadingCreateProvider: false,
    isLoadingEmailAvailable: true,
    isLoadingProviderList: false,
    emailList: [],
    configModalCreateAccount: {
      data: {},
      isEdit: false
    },
    providerUidNewAccount: '',
    isFromOrderPage: false,
    packageVariant: {},
    dataPayment: {},
    isDefaultState: true,
    isShowModalResendMessage: false,
    configFollowUpModal: {
      data: {},
      isShow: false
    }
    // isHaveHost: null
  }),
  computed: {
    ...mapGetters({
      loading: 'order/getLoading',
      loadingAvailableGroup: 'order/getLoadingAvailableGroup',
      orders: 'order/getOrders',
      filterOrder: 'order/getFilterOrder',
      availableGroup: 'order/getAvailableGroup',
      activeUser: 'order/getActiveUser',
      dataMessage: 'order/getParamTemplateMessage',
      isMessageSuccess: 'order/getStatusSendMessage',
      provider: 'Provider/getProvider',
      providerList: 'Provider/getProviderDropDown',
      isShowChatWidget: 'chatWidget/getIsShowChatWidget'
    })
  },
  watch: {
    filterOrder () {
      this.setQueryFromUrlToFilterOrder()
    },
    isMessageSuccess (val) {
      if (val === false) {
        this.isShowModalResendMessage = true
      }
    }
  },
  mounted () {
    this.getQueryFromUrlToFilterOrder()
    this.MasterService = new MasterService(this)
    this.PaymentService = new PaymentService(this)
    this.getIntialData()
  },
  methods: {
    ...mapActions({
      applyFilterOrder: 'order/applyFilterOrder',
      fetchChangeStatusOrder: 'order/fetchChangeStatusOrder',
      getAvailableGroup: 'order/getAvailableGroup',
      assignGroup: 'order/assignGroup',
      assignGroupAndChangeStatus: 'order/assignAndChangeStatus',
      editOrderNotes: 'order/editOrderNotes',
      changeStatusAndSendMessage: 'order/changeStatusAndSendMessage',
      changeStatusActiveExtend: 'order/fetchChangeStatusOrderExtend',
      extendOrder: 'order/fetchExtendOrder',
      sendMessageWithTemplate: 'order/fetchSendTemplateMessage',
      assignDataMessage: 'order/updateDataMessage',
      setStatusSendMessage: 'order/updateStatusSendMessage'
    }),
    async getIntialData () {
      await this.getPaymentCustomer()
      await this.getPaymentSeakunBank()
    },
    updateDataMessage (data) {
      this.assignDataMessage(data)
    },
    onCloseModalCreate () {
      if (this.filterOrder.status === this.ORDER_STATUS.WAITING_FOR_FOLLOWUP) {
        this.configAssignGroup.isOpen = false
      } else if (
        this.filterOrder.status === this.ORDER_STATUS.WAITING_FOR_CONFIRMATION
      ) {
        this.configPaymentSlip.isOpen = false
      }
      this.showModalCreate = !this.showModalCreate
    },
    onCloseModalResendMessage () {
      const emptyData = {
        orderNumber: '',
        orderuid: '',
        phone: '',
        isSpintax: 'false',
        isPriority: 'false'
      }
      this.assignDataMessage(emptyData)
      this.setStatusSendMessage(true)
      this.isShowModalResendMessage = false
    },
    onClickResendMessage (data) {
      this.sendMessageWithTemplate(data)
      this.isShowModalResendMessage = false
    },
    // onClickOptionDropdownMenu (menu, data) {
    //   this.selectedOrder = data
    //   if (menu.name === 'editReminder') {
    //     this.isShowModalEditReminder = true
    //   } else if (menu.name === 'editContact') {
    //     this.isShowModalEditContact = true
    //   }
    // },
    onChangeModalCreate (providerUid) {
      this.providerUidNewAccount = providerUid
      this.isFromOrderPage = true
      this.configModalCreateAccount = {
        ...this.configModalCreateAccount,
        isEdit: false,
        data: {}
      }
      if (this.filterOrder.status === this.ORDER_STATUS.WAITING_FOR_FOLLOWUP) {
        this.configAssignGroup.isOpen = !this.configAssignGroup.isOpen
      } else if (
        this.filterOrder.status === this.ORDER_STATUS.WAITING_FOR_CONFIRMATION
      ) {
        this.configPaymentSlip.isOpen = !this.configPaymentSlip.isOpen
      }
      this.showModalCreate = !this.showModalCreate
    },
    async getDetailPayment (order) {
      this.configPaymentSlip = {
        ...this.configPaymentSlip,
        isLoading: true
      }
      const { PaymentService } = this
      try {
        const { paymentCycle } = order.payment
        const fetchGetPaymentData = await PaymentService.getDetailPayment({
          orderUid: order.uid,
          paymentCycle
        })
        if (fetchGetPaymentData.data) {
          const { data } = fetchGetPaymentData.data
          this.dataPayment = data
        } else {
          throw new Error(fetchGetPaymentData)
        }
      } catch (error) {
        console.error(error)
      }
      this.configPaymentSlip = {
        ...this.configPaymentSlip,
        isLoading: false
      }
    },
    onClickOptionsProvider (providerData) {
      this.applyFilterOrder({
        ...this.filterOrder,
        page: 1,
        provider: providerData.uid
      })
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    onClickEditNotes (order) {
      this.orderNotes = {
        isOpen: true,
        data: order
      }
    },
    editNotes (params) {
      this.orderNotes = {
        ...this.orderNotes,
        isOpen: false
      }
      this.editOrderNotes(params)
    },
    async getEmailAvailable (providerUid) {
      const { MasterService } = this
      this.isLoadingEmailAvailable = true
      try {
        const fetchGetEmail = await MasterService.getEmail({
          page: 1,
          limit: 100,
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
    async getPaymentSeakunBank () {
      const { MasterService } = this
      try {
        const accountBankSeakun = await MasterService.getPaymentBankSeakun(
          1,
          100
        )
        if (accountBankSeakun.data.data) {
          const dataBank = accountBankSeakun.data.data
          const mappingBank = dataBank.map(bank => ({
            value: bank.uid,
            text: `${bank.bank.value} - ${bank.bankAccountName} `,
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
    onClickTab (tab) {
      this.applyFilterOrder({
        ...this.filterOrder,
        page: 1,
        status: tab,
        typeReminder: '',
        search: ''
      })
    },
    clickPagination (page) {
      this.applyFilterOrder({ ...this.filterOrder, page })
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    onSelectHaveHost (option) {
      // this.isHaveHost = option
      this.onFilterHaveHost(option)
    },
    onSearchOrder () {
      this.inputSearchOrder = this.inputSearchOrder
        .replace(' ', '')
        .replace('+', '')
        .replace(/-/g, '')
      this.applyFilterOrder({
        ...this.filterOrder,
        search: this.inputSearchOrder,
        page: 1
      })
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    onClickSortAscending (value) {
      this.applyFilterOrder({ ...this.filterOrder, order: value, page: 1 })
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    onClickSortTypeReminder (value) {
      this.applyFilterOrder({
        ...this.filterOrder,
        page: 1,
        typeReminder: value
      })
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    onFilterHaveHost (value) {
      this.applyFilterOrder({ ...this.filterOrder, page: 1, isHost: value })
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    getQueryFromUrlToFilterOrder () {
      const { status, typeReminder, page, search, provider, order, limit, profileEmail, profilePhone, profileName, isLockedByMe } =
        this.$route.query || {}

      const queryUrl = this.$route.query
      const keys = Object.keys(queryUrl)

      if (keys.length === 0) {
        this.isDefaultState = true
      } else {
        this.isDefaultState = false
        Object.assign(this, {
          inputSearchOrder: search || '',
          page: page || 1,
          limit: limit || 10,
          status: status ? parseInt(status) : undefined,
          orderBy: order || '',
          profileEmail: profileEmail || undefined,
          profilePhone: profilePhone || undefined,
          profileName: profileName || undefined
        })

        this.applyFilterOrder({
          ...this.filterOrder,
          typeReminder: typeReminder || '',
          search: search || '',
          page: page || 1,
          limit: limit || 10,
          status: status ? parseInt(status) : undefined,
          provider: provider || '',
          order: order || '',
          profileEmail: profileEmail || undefined,
          profilePhone: profilePhone || undefined,
          profileName: profileName || undefined,
          isLockedByMe: isLockedByMe || undefined
        })
      }
      if (isLockedByMe) {
        const initValue = parseInt(isLockedByMe) === 1 ? 1 : 0
        this.isLockedByMe = initValue
      }
    },
    setQueryFromUrlToFilterOrder () {
      const {
        status,
        typeReminder,
        page,
        search,
        provider,
        order,
        profileEmail,
        profilePhone,
        isLockedByMe,
        profileName
      } = this.filterOrder

      const objQuery = {}
      if (status) {
        objQuery.status = status
      }
      if (page && page !== 1) {
        objQuery.page = page
      }
      if (typeReminder) {
        objQuery.typeReminder = typeReminder
      }
      if (provider) {
        objQuery.provider = provider
      }
      if (search) {
        objQuery.search = search
      }
      if (order) {
        objQuery.order = order
      }
      if (profileEmail) {
        objQuery.profileEmail = profileEmail
      }
      if (profilePhone) {
        objQuery.profilePhone = profilePhone
      }

      if (isLockedByMe) {
        const isLocked = parseInt(isLockedByMe) === 1 ? 1 : undefined

        objQuery.isLockedByMe = isLocked
      }
      if (profileName) {
        objQuery.profileName = profileName
      }

      this.isDefaultState = Object.keys(objQuery).length === 0

      this.$router.push({ query: objQuery })
    },
    onClickItem (uid) {
      this.$router.push(`order/${uid}`)
    },
    // DEPRECATED: use onSubmitExtendOrder
    async onClickChangeStatusOrderExtend (order, status) {
      this.configPaymentSlip = { ...this.configPaymentSlip, isOpen: false }
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Confirmation',
        message: `Apakah kamu yakin mengubah order : ${
          order.orderNumber
        } menjadi ${this.getOrderStatusLabel(status)}?`,
        isDanger: status === ORDER_STATUS.CANCEL
      })
      if (confirmation) {
        const payload = {
          status
        }
        this.changeStatusActiveExtend({ uid: order.uid, payload })
      }
    },
    async onSubmitExtendOrder (payload) {
      this.configPaymentSlip.isOpen = false
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Confirmation',
        message: `Apakah kamu yakin mengubah order : ${
          payload.orderNumber
        } menjadi aktif?`
      })
      if (confirmation) {
        this.extendOrder(payload)
      }
    },
    async onClickChangeStatus (order, status, paramAssignGroup) {
      // close all modal\
      this.configPaymentSlip = { ...this.configPaymentSlip, isOpen: false }
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Confirmation',
        message: `Apakah kamu yakin mengubah order ini: ${
          order.orderNumber
        } menjadi ${this.getOrderStatusLabel(status)}?`,
        isDanger: status === ORDER_STATUS.CANCEL
      })
      // const { MasterService } = this
      if (confirmation) {
        if (paramAssignGroup) {
          paramAssignGroup = {
            ...paramAssignGroup,
            setActive: status === 3
          }

          // providers that require profile info to change status to active
          const requireFieldProfile = ['hbo-go', 'amazon-prime', 'crunchyroll']
          if (
            paramAssignGroup.setActive &&
            requireFieldProfile.includes(paramAssignGroup.providerSlug)
          ) {
            const { profileName, profilePassword } = paramAssignGroup
            const payload = {
              status,
              orderProfileData: {
                profileName
              }
            }
            if (paramAssignGroup.providerSlug !== 'crunchyroll') {
              payload.orderProfileData.profilePassword = profilePassword
            }
            this.fetchChangeStatusOrder({ uid: order.uid, payload })
          } else {
            this.assignGroupAndChangeStatus({
              params: paramAssignGroup,
              uid: order.uid,
              status
            })
          }
        } else if (status) {
          const payload = {
            status
          }
          const updateStatus = await this.fetchChangeStatusOrder({ uid: order.uid, payload })
          if (updateStatus && status === this.ORDER_STATUS.REGISTERED) {
            this.configFollowUpModal = {
              data: order,
              isShow: true
            }
          } else if (updateStatus && status === this.ORDER_STATUS.CANCEL) {
            this.configModalChatUser = {
              data: order,
              isOpen: true
            }
          }
        }
      }
    },
    async onSubmitAssignGroup (paramAssignGroup) {
      this.configPaymentSlip.isOpen = false
      this.configAssignGroup.isOpen = false
      if (paramAssignGroup.setActive) {
        const confirmation = await this.$refs.modalConfirmation.show({
          title: 'Confirmation',
          message: `Apakah kamu yakin mengubah order : ${
          paramAssignGroup.orderNumber
        } menjadi aktif?`
        })
        if (confirmation) {
          this.assignGroup({ params: paramAssignGroup })
        }
      } else {
        this.assignGroup({ params: paramAssignGroup })
      }
    },
    onClickAssignGroup (order, statusOrder) {
      this.packageVariant = order.packageVariant
      this.getAvailableGroup({
        providerUid: order.packageVariant.providerUid,
        isHost: order.package.isHost,
        attribute: order.package.attributeName === 'is_tv' ? 'netflix-tv' : ''
      })
      this.configAssignGroup = {
        isOpen: true,
        data: {
          ...order,
          status: statusOrder
        }
      }
    },
    onOpenPaymentSlip (order) {
      this.packageVariant = order.packageVariant
      this.orderForPaymentSlip = order
      this.getAvailableGroup({
        providerUid: order.packageVariant.providerUid,
        isHost: order.package.isHost,
        attribute: order.package.attributeName === 'is_tv' ? 'netflix-tv' : ''
      })
      this.getDetailPayment(order)
      this.configPaymentSlip = {
        ...this.configPaymentSlip,
        isOpen: true,
        data: order
      }
    },
    onOpenChatUser (order) {
      this.configModalChatUser = {
        isOpen: true,
        data: order
      }
    },
    clickCopyHandler (value) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(value).then(
          () => {
            this.$notifier.showMessage({
              content: 'Copied to clipboard',
              color: 'bg-success',
              title: 'Success'
            })
          },
          err => console.error(err)
        )
      } else {
        this.fallbackCopyText(value)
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
          this.$notifier.showMessage({
            content: 'Copied to clipboard',
            color: 'bg-success',
            title: 'Success'
          })
        }
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err)
      }
      document.body.removeChild(textArea)
    },
    onClickFollowUp (order) {
      this.configFollowUpModal = {
        data: order,
        isShow: true
      }
    },
    onCloseModalFollowUp () {
      this.configFollowUpModal = {
        data: {},
        isShow: false
      }
    },
    onSubmitFilter (el) {
      let isLockedByMe
      if (el === 'toggleLock') {
        isLockedByMe = this.isLockedByMe !== 1 ? 1 : undefined
      } else if (el === 'search') {
        this.inputSearchOrder = this.inputSearchOrder
          .replace(' ', '')
          .replace('+', '')
          .replace(/-/g, '')
      } else {
        isLockedByMe = this.isLockedByMe === 1 ? 1 : undefined
      }
      const profileEmail = this.profileEmail || undefined
      const profilePhone = this.profilePhone || undefined
      const profileName = this.profileName || undefined
      const search = this.inputSearchOrder || undefined

      this.applyFilterOrder({
        ...this.filterOrder,
        page: 1,
        profileEmail,
        profilePhone,
        isLockedByMe,
        profileName,
        search
      })
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    onResetFilter () {
      this.applyFilterOrder({
        limit: 10,
        page: 1,
        search: '',
        status: undefined,
        typeReminder: '',
        provider: '',
        order: '',
        profilePhone: '',
        profileEmail: '',
        isLockedByMe: undefined,
        profileName: ''
      })
      this.isResetFilter = true
      this.inputSearchOrder = ''
      this.profileName = ''
      this.isLockedByMe = 0
      Object.assign(this, {
        inputSearchOrder: '',
        page: 1,
        limit: 5,
        status: undefined,
        orderBy: '',
        profileEmail: '',
        profilePhone: '',
        profileName: '',
        isLockedByMe: 0
      })
      setTimeout(() => {
        this.isResetFilter = false
      }, 100)
    },
    getOrderStatusLabel
  }
}
</script>

<style scoped>
.order-list {
  background: #e9faf5;
}

.nowrap {
  white-space: nowrap;
}
.input--filter{
  height: 100% !important;
  min-height: 50px !important;
}
.toggle-column{
  display: flex;
  align-items: center;
  padding-top: 20px;
}
</style>
