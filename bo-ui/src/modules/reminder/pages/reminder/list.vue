<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6">
            <h1 class="m-0 text-dark">
              Whatsapp Reminder
            </h1>
          </Column>
          <Column v-if="filterReminder.reminder === 'r1'" class="col-sm-6">
            <Button
              v-if="!dataReminder.loading && dataReminder.list && dataReminder.list.length > 0 && !isPageReminderDone"
              class="float-right"
              variant="primary"
              size="md"
              :disabled="isReminderDone"
              @click="onClickSendReminder"
            >
              Send Reminder
            </Button>
            <div v-else-if="isPageReminderDone" class="d-flex justify-content-end">
              <div class="d-flex align-items-center bg-success py-2 pl-3 pr-2 rounded-pill">
                <p class="font-weight-bold m-0 text-white">
                  This reminder page is already done
                </p>
                <div class="ml-2 text-white">
                  <font-awesome-icon class="fa-lg" icon="check-circle" />
                </div>
              </div>
            </div>
          </Column>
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
                  <Tab :active="filterReminder.reminder === 'r1'" @click="onClickTabReminder('r1')">
                    First Reminder (R1)
                  </Tab>
                  <Tab :active="filterReminder.reminder === 'r2'" @click="onClickTabReminder('r2')">
                    Expired Reminder (R2)
                  </Tab>
                </Tabs>
              </Column>
            </Row>
          </template>
          <template #card-body>
            <ReminderList
              :data-reminder-list="dataReminder.list"
              :is-loading="dataReminder.loading"
              :reminder-type="filterReminder.reminder"
              :is-done="isPageReminderDone"
              :pagination="dataReminder.pagination"
              @clickCopyHandler="clickCopyHandler"
              @onClickPagination="onClickPagination"
              @onClickResendReminder="onClickResendReminder"
              @confirmDoneReminding="confirmDoneReminding"
            />
          </template>
        </Card>
      </Container>
    </section>
    <ModalConfirmation
      ref="modalConfirmation"
    />
  </div>
</template>

<script>
import ReminderList from 'reminder/components/reminder-list'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import { Tabs, Tab } from 'components/tabs/'
import Card from 'components/card/card'
import { mapActions, mapGetters } from 'vuex'
import Button from 'components/button'
import { ModalConfirmation } from 'components/modal'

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
    ModalConfirmation
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      isPageReminderDone: false,
      isReminderDone: false,
      providerIndex: null,
      pageIndex: null
    }
  },
  computed: {
    ...mapGetters({
      dataReminder: 'reminder/getDataReminder',
      filterReminder: 'reminder/getFilterReminder'
    })
  },
  watch: {
    $route (to, from) {
      const { providerUid, reminder, page } = to.query
      let filter = {}
      if (to.query.providerUid !== from.query.providerUid) {
        filter = {
          ...this.filterReminder,
          providerUid,
          reminder: 'r1',
          page: 1,
          limit: 10
        }
      } else {
        filter = {
          ...this.filterReminder,
          providerUid,
          reminder: reminder || this.filterReminder.reminder,
          page: page || this.filterReminder.page
        }
      }
      this.updatePathReminder(filter)
      this.checkReminderLog(filter)
      this.applyFilterReminder(filter)
      this.isReminderDone = false
    }
  },
  mounted () {
    this.checkReminderLogDate()
    const { providerUid, reminder, page } = this.$route.query
    const filter = {
      ...this.filterReminder,
      providerUid,
      reminder: reminder || this.filterReminder.reminder,
      page: page || this.filterReminder.page
    }
    this.checkReminderLog(filter)
    this.applyFilterReminder(filter)
  },
  methods: {
    ...mapActions({
      applyFilterReminder: 'reminder/applyFilterReminderList',
      getReminderList: 'reminder/getReminderList',
      resendReminder: 'reminder/resendReminder',
      sendReminders: 'reminder/sendReminders'
    }),
    onClickTabReminder (tab) {
      const filter = {
        ...this.filterReminder,
        reminder: tab
      }
      this.updatePathReminder(filter)
      this.applyFilterReminder(filter)
      this.isReminderDone = false
    },
    async onClickSendReminder () {
      await this.sendReminders()
      this.isReminderDone = true
    },
    onClickResendReminder (id, data) {
      const payload = {
        phone: data.customerPhone,
        message: data.whatsappTemplate,
        isSpintax: 'false',
        isPriority: 'false'
      }
      this.resendReminder({ id, payload })
    },
    updatePathReminder (query) {
      this.$router.push({ path: this.$route.path, query })
    },
    onClickPagination (item) {
      const filter = {
        ...this.filterReminder,
        page: item
      }
      this.updatePathReminder(filter)
      this.applyFilterReminder(filter)
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
      this.isReminderDone = false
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
    checkReminderLogDate () {
      const reminderLog = localStorage.getItem('reminderLog') ? JSON.parse(localStorage.getItem('reminderLog')) : null
      const today = new Date().getDate().toString() + new Date().getMonth().toString()
      if (reminderLog) {
        if (reminderLog.date !== today) {
          localStorage.removeItem('reminderLog')
          const newReminderLog = {
            date: today,
            providers: []
          }
          const stringLog = JSON.stringify(newReminderLog)
          localStorage.setItem('reminderLog', stringLog)
          this.isPageReminderDone = false
        }
      } else {
        const newReminderLog = {
          date: today,
          providers: []
        }
        const stringLog = JSON.stringify(newReminderLog)
        localStorage.setItem('reminderLog', stringLog)
        this.isPageReminderDone = false
      }
    },
    checkReminderLog (param) {
      const reminderLog = localStorage.getItem('reminderLog') ? JSON.parse(localStorage.getItem('reminderLog')) : null
      if (reminderLog) {
        let providerExist = false
        reminderLog.providers.forEach((provider, index) => {
          if (provider.uid === param.providerUid) {
            this.providerIndex = index
            providerExist = true
            let pageExist = false
            provider.pages.forEach((page, id) => {
              if (page.page === param.page) {
                this.pageIndex = id
                pageExist = true
                this.isPageReminderDone = page.isDone
              }
            })
            if (!pageExist) {
              const newPage = {
                page: param.page,
                isDone: false
              }
              reminderLog.providers[index].pages.push(newPage)
              this.updateReminderLog(reminderLog)
              this.isPageReminderDone = false
              this.pageIndex = reminderLog.providers[index].pages.length - 1
            }
          }
        })
        if (!providerExist) {
          const newProvider = {
            uid: param.providerUid,
            pages: [
              {
                page: param.page,
                isDone: false
              }
            ]
          }
          reminderLog.providers.push(newProvider)
          this.updateReminderLog(reminderLog)
          this.isPageReminderDone = false
          this.providerIndex = reminderLog.providers.length - 1
          this.pageIndex = 0
        }
      }
    },
    async confirmDoneReminding () {
      const reminderLog = localStorage.getItem('reminderLog') ? JSON.parse(localStorage.getItem('reminderLog')) : null
      if (reminderLog) {
        const confirmation = await this.$refs.modalConfirmation.show({
          title: 'Confirmation',
          message: `Apakah kamu yakin mengubah halaman ${this.filterReminder.page} menjadi Done?`
        })
        if (confirmation) {
          reminderLog.providers[this.providerIndex].pages[this.pageIndex].isDone = true
          this.updateReminderLog(reminderLog)
          this.isPageReminderDone = true
          this.$notifier.showMessage({ content: 'This page reminder is done', color: 'bg-success', title: 'Success' })
        }
      }
    },
    updateReminderLog (log) {
      const stringLog = JSON.stringify(log)
      localStorage.removeItem('reminderLog')
      localStorage.setItem('reminderLog', stringLog)
    }
  }
}
</script>

<style>

</style>
