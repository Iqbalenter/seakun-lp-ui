<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6">
            <h1 class="m-0 text-dark">
              Report Deposit
            </h1>
          </Column>
        </Row>
      </Container>
    </div>
    <section class="content">
      <Container fluid>
        <Card>
          <template #card-body>
            <div>
              <Row>
                <Column class="col-4">
                  <div class="justify-content-between align-items-center">
                    <Input
                      v-model="paramGetDepositReport.startDay"
                      :error="errorStart"
                      label="Start Day"
                    />
                    <Input
                      v-model="paramGetDepositReport.endDay"
                      :error="errorEnd"
                      class="mt-3"
                      label="End Day"
                    />
                    <Button :is-loading="isLoadingDepositReport" class="mt-3" :disabled="isValid" @click="validateInput">
                      Get Deposit Report
                    </Button>
                  </div>
                </Column>
              </Row>
            </div>
          </template>
        </Card>
      </Container>
    </section>
  </div>
</template>

<script>
import {
  Container,
  Row,
  Column
} from 'components/grid'
import Input from 'components/input/input'
import Button from 'components/button'
import Card from 'components/card/card'
import MasterService from 'deposit/services'

export default {
  name: 'Reminder',
  components: {
    Container,
    Row,
    Column,
    Card,
    Input,
    Button
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data: () => ({
    MasterService,
    paramGetDepositReport: {
      startDay: '',
      endDay: ''
    },
    dataDepositData: '',
    isLoadingDepositReport: false,
    errorStart: '',
    errorEnd: ''
  }),
  computed: {
    isValid () {
      let inValid = false
      if (!this.paramGetDepositReport.startDay || !this.paramGetDepositReport.endDay) {
        inValid = true
      } else {
        inValid = false
      }
      return inValid
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
  },
  methods: {
    validateInput () {
      const number = '^[1-9]$|^[1-2][0-9]$|^3[0-1]$'
      if (!this.paramGetDepositReport.startDay.match(number)) {
        this.errorStart = 'Input only number between 1-31'
      } else {
        this.errorStart = ''
      }
      if (!this.paramGetDepositReport.endDay.match(number)) {
        this.errorEnd = 'Input only number between 1-31'
      } else if (parseInt(this.paramGetDepositReport.endDay) <= parseInt(this.paramGetDepositReport.startDay)) {
        this.errorEnd = 'End day must be bigger than start day'
      } else {
        this.errorEnd = ''
      }

      if (!this.errorStart && !this.errorEnd) {
        this.getDepositReport()
      }
    },
    async getDepositReport () {
      this.isLoadingDepositReport = true
      const { MasterService, paramGetDepositReport } = this
      try {
        const fetchGetReportDeposit = await MasterService.getReportDeposit(paramGetDepositReport)
        if (fetchGetReportDeposit.data) {
          this.dataDepositData = fetchGetReportDeposit.data
          window.location.href = 'data:text/csv;charset=UTF-8,' + encodeURIComponent(this.dataDepositData)
        } else {
          throw new Error(fetchGetReportDeposit)
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Failed to get report', color: 'bg-danger', title: 'Error' })
        console.log(error)
      }
      this.isLoadingDepositReport = false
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
    }
  }
}
</script>

<style>

</style>
