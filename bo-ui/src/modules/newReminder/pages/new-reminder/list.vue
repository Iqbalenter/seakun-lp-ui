<template>
  <div>
    <div class="content-header">
      <Container fluid>
        <Row>
          <Column class="col-sm-6 mb-3">
            <h1 class="m-0 text-dark">
              Reminder
            </h1>
          </Column>
          <Column class="col-sm-6 d-flex align-items-center justify-content-end">
            <Button
              v-if="!isLoadingReminderList && reminderList.list && reminderList.list.length > 0"
              class="mr-2 fa-icon"
              variant="primary"
              size="md"
              @click="sendAllReminders"
            >
              <font-awesome-icon icon="bolt" size="1x" />
              Automate Reminder
            </Button>
            <!-- <Button
              v-if="!isLoadingReminderList && reminderList.list && reminderList.list.length > 0"
              class="mr-2"
              variant="primary"
              size="md"
              @click="sendAllWhatsAppReminders"
            >
              <font-awesome-icon icon="bolt" class="" />
              Automate WhatsApp Reminders
            </Button> -->
            <Button
              v-if="!isLoadingReminderList && reminderList.list && reminderList.list.length > 0"
              class="mr-2 fa-icon"
              variant="primary"
              size="md"
              @click="sendAllWhatsAppReminders"
            >
              <font-awesome-icon icon="bolt" size="1x" />
              Automate WhatsApp Reminders
            </Button>
            <Button
              v-if="!isLoadingReminderList && reminderList.list && reminderList.list.length > 0"
              variant="primary"
              class="fa-icon"
              size="md"
              @click="sendReminders"
            >
              Send Reminder
            </Button>
          </Column>
        </Row>
        <Row>
          <Column class="d-flex align-items-center col-sm-6">
            <Input
              v-model="paramReminderList.keyword"
              placeholder="Search order / phone.."
              class="d-flex mr-2 w-filter"
              @enterKey="onSearchReminder"
            />
            <SelectOptions
              :init-value="paramReminderList.isDone"
              class="d-flex mr-2 w-filter"
              title="All Status"
              :data-list="listFilterStatus"
              @chooseOption="onClickReminderStatus"
            />
            <SelectOptions
              :init-value="paramReminderList.isHost"
              class="d-flex w-filter"
              title="All User"
              :data-list="listFilterRole"
              @chooseOption="onClickReminderRole"
            />
            <StatusFilterDropdown v-model="paramReminderList.status" @apply="handleStatusFilter" />
          </Column>
        </Row>
        <Row>
          <div class="ml-3 mr-3 mt-4">
            <Provider :init-value="paramReminderList.provider" transform="none" @onSelectProvider="onSelectProvider" />
          </div>
        </Row>
      </Container>
    </div>
    <section class="content">
      <Container fluid>
        <Card>
          <template #card-header>
            <Row>
              <Column class="col-sm-10">
                <Tabs>
                  <Tab :active="paramReminderList.reminder === 'r1'" @click="onClickTabReminder('r1')">
                    First Reminder (R1)
                  </Tab>
                  <Tab :active="paramReminderList.reminder === 'r2'" @click="onClickTabReminder('r2')">
                    Expired Reminder (R2)
                  </Tab>
                </Tabs>
              </Column>
              <Column v-if="reminderList.pagination && reminderList.pagination.numOfResults > 0 ">
                <p class="float-right mr-3 mt-3">
                  Total: {{ reminderList.pagination.numOfResults }}
                </p>
              </Column>
            </Row>
          </template>
          <template #card-body>
            <ReminderList
              :data-reminder-list="reminderList.list"
              :is-loading="isLoadingReminderList"
              :reminder-type="paramReminderList.reminder"
              :pagination="reminderList.pagination"
              @clickCopyHandler="clickCopyHandler"
              @onClickPagination="onClickPagination"
              @onClickResendReminder="onClickResendReminderInvoice"
              @onClickResendWhatsApp="onClickResendWhatsApp"
              @onEditReminderStatus="editReminderStatus"
              @onClickEditReminder="onClickEditReminder"
            />
          </template>
        </Card>
      </Container>
    </section>
    <ModalConfirmation
      ref="modalConfirmation"
    />

    <ModalEditReminder
      :show="modalEditReminderConfig.isShow"
      :data="modalEditReminderConfig.data"
      :is-loading="modalEditReminderConfig.isEditingReminder"
      @onClose="onCloseModalEditReminder"
      @onSaveEditReminder="onSaveEditReminder"
    />
  </div>
</template>

<script>
import Input from 'components/input/input'
import SelectOptions from 'components/input/select-options'
import ReminderList from 'newReminder/components/reminder-list'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import { Tabs, Tab } from 'components/tabs/'
import Card from 'components/card/card'
import Button from 'components/button'
import { ModalConfirmation } from 'components/modal'
import OrderService from 'newReminder/services'
import NotificationService from 'newReminder/services/notification'
import PaymentService from 'newReminder/services/payment'
import { toFullStringDate } from 'helper/utils/date'
import Provider from 'components/select-option/provider.vue'
import ChatService from '../../services/chat'
import ModalEditReminder from '../../components/modal-edit-reminder.vue'
import StatusFilterDropdown from '../../components/status-filter-dropdown.vue'

export default {
  name: 'Reminder',
  components: {
    Container,
    Row,
    Column,
    Tabs,
    Tab,
    Card,
    ReminderList,
    Button,
    ModalConfirmation,
    Input,
    SelectOptions,
    Provider,
    ModalEditReminder,
    StatusFilterDropdown
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      OrderService,
      NotificationService,
      PaymentService,
      ChatService,
      paramReminderList: {
        page: 1,
        limit: 20,
        reminder: 'r1',
        provider: '',
        keyword: '',
        isDone: null,
        isHost: null,
        status: ''
      },
      isLoadingReminderList: false,
      reminderList: {
        list: [],
        pagination: {}
      },
      isLoadingEditReminderStatus: false,
      listFilterStatus: [
        {
          text: 'Done',
          value: 1
        },
        {
          text: 'Not Done',
          value: 0
        }
      ],
      listFilterRole: [
        {
          text: 'User Host',
          value: 1
        },
        {
          text: 'User Reguler',
          value: 0
        }
      ],
      excludeHosts: [
        'Netflix',
        'Apple One',
        'Apple One Premier',
        'Apple Music',
        'Apple TV',
        'Spotify'
      ],
      modalEditReminderConfig: {
        isShow: false,
        data: {},
        isEditingReminder: false
      }
    }
  },
  watch: {
    $route (to, from) {
      const { provider, reminder } = to.query
      if (to.query.provider !== from.query.provider) {
        this.paramReminderList = {
          ...this.paramReminderList,
          provider: provider === 'all' ? '' : provider,
          reminder: reminder || 'r1',
          page: 1,
          limit: 20,
          keyword: ''
        }
        this.getReminderList()
      }
    }
  },
  mounted () {
    this.OrderServices = new OrderService(this)
    this.NotificationService = new NotificationService(this)
    this.PaymentServices = new PaymentService(this)
    this.ChatService = new ChatService(this)
    const { provider, reminder, page, isDone, isHost, status } = this.$route.query
    this.paramReminderList = {
      ...this.paramReminderList,
      provider: provider === 'all' ? '' : provider,
      reminder: reminder || 'r1',
      page: page || 1,
      isDone: isDone || '',
      isHost: isHost || '',
      status: status || ''
    }
  },
  methods: {
    onClickTabReminder (tab) {
      this.paramReminderList = {
        ...this.paramReminderList,
        reminder: tab,
        page: 1
      }
      this.updatePathReminder(this.paramReminderList)
      this.getReminderList()
    },
    async onClickSendReminder () {
      await this.sendReminders()
    },
    onClickResendReminder (data) {
      this.sendSingleMessage(data)
    },
    onClickResendReminderInvoice (data) {
      this.createReminderInvoiceV2(data)
    },
    updatePathReminder (query) {
      this.$router.push({ path: this.$route.path, query })
    },
    onClickPagination (item) {
      this.paramReminderList = {
        ...this.paramReminderList,
        page: item
      }
      this.updatePathReminder(this.paramReminderList)
      this.getReminderList()
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },
    onSearchReminder () {
      this.getReminderList()
    },
    onClickReminderStatus (status) {
      this.paramReminderList = {
        ...this.paramReminderList,
        isDone: status
      }
      this.updatePathReminder(this.paramReminderList)
      this.getReminderList()
    },
    onClickReminderRole (isHost) {
      this.paramReminderList = {
        ...this.paramReminderList,
        isHost
      }
      this.updatePathReminder(this.paramReminderList)
      this.getReminderList()
    },
    async getReminderList () {
      this.isLoadingReminderList = true
      try {
        const { OrderServices } = this
        const fetchReminderList = await OrderServices.getReminderList(this.paramReminderList)
        if (fetchReminderList.data) {
          const { data, pagination } = fetchReminderList.data
          const reminders = data.map((reminder) => {
            return {
              ...reminder,
              type: this.paramReminderList.reminder
            }
          })
          this.reminderList = {
            list: reminders,
            pagination
          }
        } else {
          throw new Error(fetchReminderList)
        }
      } catch (error) {
        console.log(error)
      }
      this.isLoadingReminderList = false
    },
    async editReminderStatus (reminder) {
      this.isLoadingEditReminderStatus = true
      const payload = {
        isDone: 1
      }
      try {
        const { OrderServices } = this
        const updateReminderStatus = await OrderServices.editReminderStatus(reminder.type, reminder.uid, payload)
        if (updateReminderStatus.data) {
          this.reminderList.list.forEach((item) => {
            if (item.uid === reminder.uid) {
              item.isDone = 1
            }
          })
        } else {
          throw new Error(updateReminderStatus)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Failed to update reminder status', color: 'bg-warning', title: 'Failed' })
      }
      this.isLoadingEditReminderStatus = false
    },
    async sendSingleMessage (reminder) {
      const newMessage = reminder.template + '\n\n*HARAP TIDAK MEMBALAS PESAN INI*. Pesan ini otomatis dikirim dari sistem Seakun. Apabila mengalami kendala *HARAP MENGHUBUNGI* wa.me/6282124852232 atau Seakun.id/help'
      const msg = {
        phone: reminder.phoneNumber,
        message: newMessage,
        isSpintax: 'false',
        isPriority: 'false'
      }
      try {
        const fetchSendMesage = await this.$axios.post('https://envelop.id/api/external/wa/send-message', {
          chatId: reminder.phoneNumber + '@c.us',
          content: newMessage
        }, {
          headers: {
            'x-user-id': '32'
          }
        })

        if (fetchSendMesage.data) {
          await this.editReminderStatus(reminder)
        } else {
          throw new Error(fetchSendMesage)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Failed to send message', color: 'bg-danger', title: 'Failed' })
        this.reminderList.list.forEach((item) => {
          if (item.uid === reminder.uid) {
            item.isDone = 2
          }
        })
      }
    },
    async createReminderInvoice (reminder) {
      const { PaymentServices } = this
      const expiredDate = this.toFullStringDate(reminder.expiredAt)
      const providerName = this.convertProvider(reminder.providerName)
      const title = this.paramReminderList.reminder === 'r1' ? `Layanan ${providerName} ${reminder.isHost === 1 ? 'User Host' : 'User Reguler'} kamu berakhir pada ${expiredDate}.` : `Layanan ${providerName} ${reminder.isHost === 1 ? 'User Host' : 'User Reguler'} kamu berakhir hari ini (${expiredDate}).`

      let description = `${title} Detail pembayaran: ${reminder.redirectUrl}. *Pesan ini Reminder dari Seakun*, silakan lakukan pembayaran untuk perpanjangan. Terima kasih`
      if (reminder.isHost === 1 && this.excludeHosts.includes(reminder.providerName)) {
        description = `${title} ${this.paramReminderList.reminder === 'r2' ? 'Apakah sudah berhasil terdebet? Jika sudah mohon mengirimkan bukti transaksinya melalui live chat di web Seakun agar kami proses transfer ke kamu.' : 'Mohon untuk siapkan dana pada kartu payment. Harap konfirmasi H-7 melalui live chat di web Seakun jika kamu tidak ingin melanjutkan langganan sebagai user host.'} *Pesan ini Reminder dari Seakun*. *ABAIKAN LINK PEMBAYARAN DI BAWAH*.`
      }

      const payload = {
        orderUid: reminder.orderUid,
        customerName: reminder.name,
        customerPhone: reminder.phoneNumber,
        customerEmail: reminder.email,
        nominal: reminder.nominal,
        paymentMethod: ['QRIS', 'OVO', 'DANA', 'SHOPEEPAY', 'LINKAJA'],
        description
      }
      try {
        const createInvoice = await PaymentServices.createReminderInvoice(payload)
        if (createInvoice.status === 200) {
          await this.editReminderStatus(reminder)
        }
      } catch (error) {
        console.log(error)
        this.$notifier.showMessage({ content: 'Failed to create invoice', color: 'bg-danger', title: 'Failed' })
        this.reminderList.list.forEach((item) => {
          if (item.uid === reminder.uid) {
            item.isDone = 2
          }
        })
      }
    },
    async createReminderInvoiceV2 (reminder) {
      const { OrderServices } = this
      const expiredDate = this.toFullStringDate(reminder.expiredAt)
      const providerName = this.convertProvider(reminder.providerName)
      const title = this.paramReminderList.reminder === 'r1' ? `Layanan ${providerName} ${reminder.isHost === 1 ? 'User Host' : 'User Reguler'} kamu berakhir pada ${expiredDate}.` : `Layanan ${providerName} ${reminder.isHost === 1 ? 'User Host' : 'User Reguler'} kamu berakhir hari ini (${expiredDate}).`

      let description = `${title} Detail pembayaran: ${reminder.redirectUrl}. *Pesan ini Reminder dari Seakun*, silakan lakukan pembayaran untuk perpanjangan. Terima kasih`
      if (reminder.isHost === 1 && this.excludeHosts.includes(reminder.providerName)) {
        description = `${title} ${this.paramReminderList.reminder === 'r2' ? 'Apakah sudah berhasil terdebet? Jika sudah mohon mengirimkan bukti transaksinya melalui live chat di web Seakun agar kami proses transfer ke kamu.' : 'Mohon untuk siapkan dana pada kartu payment. Harap konfirmasi H-7 melalui live chat di web Seakun jika kamu tidak ingin melanjutkan langganan sebagai user host.'} *Pesan ini Reminder dari Seakun*. *ABAIKAN LINK PEMBAYARAN DI BAWAH*.`
      }

      const reminderType = this.paramReminderList.reminder === 'r1' ? 'r1' : 'r2'
      const payload = {
        reminderUid: reminder.uid,
        xenditDescription: description
      }
      try {
        if (reminder.isHost === 1) {
          const payload = {
            ownerUid: reminder.customerUid,
            message: reminder.template
          }
          const sendMessageStatus = await this.sendChatAndUpdateReminderStatus(reminder, payload)

          if (sendMessageStatus === 200) {
            this.reminderList.list.forEach((item) => {
              if (item.uid === reminder.uid) {
                item.isDone = 1
              }
            })
          }
        } else {
          const createInvoice = await OrderServices.sendReminder(reminderType, payload)
          if (createInvoice.status === 200) {
            this.reminderList.list.forEach((item) => {
              if (item.uid === reminder.uid) {
                item.isDone = 1
              }
            })
          }
        }
      } catch (error) {
        console.error(error)
        this.$notifier.showMessage({ content: 'Failed to create invoice', color: 'bg-danger', title: 'Failed' })
        this.reminderList.list.forEach((item) => {
          if (item.uid === reminder.uid) {
            item.isDone = 2
          }
        })
      }
    },
    async sendReminders () {
      this.$loadingBar.showLoading()
      const sleep = (ms) => {
        return new Promise(resolve => setTimeout(resolve, ms))
      }

      for (const [id, reminder] of this.reminderList.list.entries()) {
        if ([0, 2].includes(reminder.isDone)) {
          await sleep(500)
          const cardId = `reminder-card-${id}`
          this.scrollToElement(cardId)
          const min = 5
          const max = 12
          const delay = (Math.floor(Math.random() * max) + min) * 1000
          await sleep(delay)
          // await this.sendSingleMessage(reminder)
          await this.createReminderInvoiceV2(reminder)
        }
      }
      this.$loadingBar.hideLoading()
    },
    async sendAllReminders () {
      let isInitial = true
      let isExec = true
      this.$loadingBar.showLoading()
      while (parseInt(this.paramReminderList.page) <= parseInt(this.reminderList.pagination.numOfPages) && isExec) {
        if (parseInt(this.paramReminderList.page) < parseInt(this.reminderList.pagination.numOfPages) && !isInitial) {
          this.paramReminderList = {
            ...this.paramReminderList,
            page: parseInt(this.paramReminderList.page) + 1
          }
          this.updatePathReminder(this.paramReminderList)
          await this.getReminderList()
        }

        const sleep = (ms) => {
          return new Promise(resolve => setTimeout(resolve, ms))
        }

        for (const [id, reminder] of this.reminderList.list.entries()) {
          if ([0, 2].includes(reminder.isDone)) {
            await sleep(500)
            const cardId = `reminder-card-${id}`
            this.scrollToElement(cardId)
            const min = 5
            const max = 12
            const delay = (Math.floor(Math.random() * max) + min) * 1000
            await sleep(delay)
            // await this.sendSingleMessage(reminder)

            await this.createReminderInvoiceV2(reminder)
          }
        }

        isInitial = false
        if (parseInt(this.paramReminderList.page) === parseInt(this.reminderList.pagination.numOfPages)) {
          isExec = false
        }
        await sleep(2000)
      }
      this.$loadingBar.hideLoading()
    },
    async sendChatAndUpdateReminderStatus (reminder, messagePayload) {
      try {
        const sendMessageRes = await this.ChatService.sendMessage(messagePayload)
        if (sendMessageRes.status === 200) {
          await this.OrderServices.editReminderStatus(reminder.type, reminder.uid, {
            isDone: 1
          })
        }
        return sendMessageRes?.status
      } catch (error) {
        console.error({ error })
        throw error
      }
    },
    async onClickResendWhatsApp (data) {
      try {
        this.$loadingBar.showLoading()
        const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
        const uid = data?.uid
        this.handleResendWhatsAppReminder(uid)
        await sleep(3000)
        this.$loadingBar.showLoading()
        await sleep(3000)
      } catch (error) {
        console.error(error)
      } finally {
        this.$loadingBar.hideLoading()
        this.getReminderList()
      }
    },
    handleResendWhatsAppReminder (data) {
      try {
        const reminderUids = typeof data === 'string' ? [data] : data

        if (!Array.isArray(reminderUids) || reminderUids.length === 0) {
          console.error('Invalid reminderUids format:', reminderUids)
          return
        }

        this.NotificationService.sendWhatsappReminder({ reminderUids })
      } catch (error) {
        console.error(error)
      }
    },

    async sendAllWhatsAppReminders () {
      let isInitial = true
      let isExec = true
      this.$loadingBar.showLoading()
      const validStatuses = ['FAILED', 'UNDELIVERED', 'DELIVERY_UNKNOWN']

      const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

      while (parseInt(this.paramReminderList.page) <= parseInt(this.reminderList.pagination.numOfPages) && isExec) {
        if (parseInt(this.paramReminderList.page) < parseInt(this.reminderList.pagination.numOfPages) && !isInitial) {
          this.paramReminderList = {
            ...this.paramReminderList,
            page: parseInt(this.paramReminderList.page) + 1
          }
          this.updatePathReminder(this.paramReminderList)
          await this.getReminderList()
        }

        const failUids = []

        for (const [id, reminder] of this.reminderList.list.entries()) {
          if (validStatuses.includes(reminder.status)) {
            this.$set(this.reminderList.list, id, {
              ...reminder,
              status: 'PENDING'
            })
            failUids.push(reminder.uid)

            const cardId = `reminder-card-${id}`
            this.scrollToElement(cardId)

            await sleep(500)
          }
        }

        if (failUids.length > 0) {
          this.handleResendWhatsAppReminder(failUids)
        }
        await sleep(500)

        isInitial = false
        if (parseInt(this.paramReminderList.page) === parseInt(this.reminderList.pagination.numOfPages)) {
          isExec = false
        }

        await sleep(500)
      }

      this.$loadingBar.hideLoading()
    },
    onClickEditReminder (data) {
      this.modalEditReminderConfig = {
        ...this.modalEditReminderConfig,
        isShow: true,
        data
      }
    },
    async onSaveEditReminder (payload) {
      try {
        this.modalEditReminderConfig.isEditingReminder = true
        const reminderType = this.paramReminderList.reminder
        const uid = this.modalEditReminderConfig.data.uid
        const editRes = await this.OrderServices.editReminder({ reminderType, uid }, payload)
        if (editRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Reminder  Updated successfully',
            color: 'bg-success',
            title: 'Success'
          })
          this.getReminderList()
          this.onCloseModalEditReminder()
        }
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Error occured, Please try again later',
          color: 'bg-danger',
          title: 'Error'
        })

        console.error(error)
      } finally {
        this.modalEditReminderConfig.isEditingReminder = false
      }
    },
    onCloseModalEditReminder () {
      this.modalEditReminderConfig = {
        ...this.modalEditReminderConfig,
        isShow: false,
        data: {}
      }
    },
    handleStatusFilter (selectedStatuses) {
      this.paramReminderList = {
        ...this.paramReminderList,
        page: 1,
        status: selectedStatuses,
        reminder: 'r2'
      }
      this.updatePathReminder(this.paramReminderList)
      this.getReminderList()
    },
    scrollToElement (elementId) {
      const element = document.getElementById(elementId)
      const offset = 100
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    },
    convertProvider (provider) {
      switch (provider) {
        case 'Youtube':
          return 'Ytb'
        case 'Spotify':
          return 'Spotfy'
        case 'Netflix':
          return 'Netflx'
        case 'Microsoft 365':
          return 'MsOffice365'
        case 'Gramedia Digital':
          return 'Gramed'
        case 'Apple One':
          return 'ApplOne'
        case 'Wattpad':
          return 'Wtpd'
        case 'Disney+ Hotstar':
          return 'Dsny+Htstr'
        case 'Canva':
          return 'Cnva'
        case 'Google One':
          return 'GgglOne'
        case 'Nord VPN':
          return 'NrdVpn'
        case 'Prime Video':
          return 'PrmVid'
        case 'Apple One Premier':
          return 'ApplPrmier'
        case 'Iqiyi':
          return 'Iqy'
        case 'Apple TV+':
          return 'ApplTv'
        case 'Zoom':
          return 'Zom'
        case 'Vidio':
          return 'Vdio'
        case 'HBO Go':
          return 'HbGo'
        case 'Scribd':
          return 'Scrbd'
        case 'McAfee':
          return 'Mcfe'
        case 'Setapp':
          return 'Stpp'
        case 'LastPass':
          return 'LstPass'
        case 'Apple Music':
          return 'ApplMsc'
        case 'WeTV':
          return 'WTv'
        case 'Nintendo Switch Online':
          return 'NntndSwtch'
        case 'Tiktok Music':
          return 'TktkMsc'
        case 'Medium':
          return 'Mdium'
        case 'Freepik':
          return 'Frpik'
        case 'Duolingo':
          return 'Dlingo'
        case 'Crunchyroll':
          return 'Crnchyrol'
        case 'Sekurban':
          return 'Sekurban'
        case 'Masterclass':
          return 'MstrClass'
        case 'Dropbox':
          return 'Drpbx'
        case 'Zap':
          return 'Zap'
        default:
          return provider
      }
    },
    clickCopyHandler (reminder) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(reminder).then(
          () => {
            this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
          },
          err => console.log(err)
        )
      } else {
        this.fallbackCopyText(reminder)
      }
    },
    onSelectProvider (data) {
      this.$router.push({
        query: {
          provider: data ? data.uid : 'all'
        }
      })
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
    },
    toFullStringDate
  }
}
</script>

<style>
.w-filter {
  width: 200px !important;
}

.fa-icon svg {
  height: 16px;
  width: 16px;
}
</style>
