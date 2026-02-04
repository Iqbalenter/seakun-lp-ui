<template>
  <ValidationObserver v-slot="{ handleSubmit }">
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6">
            <h1 class="m-0 text-dark">
              Report Analyst
            </h1>
          </Column>
        </Row>
      </Container>
    </div>
    <section class="content">
      <Container fluid>
        <Card class="py-3">
          <template #card-body>
            <Row>
              <Column class="col-6">
                <Row>
                  <Column class="col-6">
                    <SelectOptions
                      v-model.number="paramGenerateReport.reportType"
                      :init-value="paramGenerateReport.reportType"
                      :data-list="REPORT_TYPE_LIST"
                      label="Choose Report Type"
                      name="ReportTypeList"
                      variant="high"
                      @chooseOption="onClickReportType"
                    />
                  </Column>
                  <Column class="col-6">
                    <SelectOptions
                      v-model="paramGenerateReport.provider"
                      :data-list="providerList"
                      label="Choose Provider"
                      title="All Providers"
                      name="providerList"
                      :disabled="provider.loading"
                      variant="high"
                    />
                  </Column>
                </Row>
              </Column>
              <Column class="col-6">
                <Row class="align-items-center">
                  <Column class="col-4">
                    <Field
                      v-model="paramGenerateReport.startDate"
                      :value="paramGenerateReport.startDate"
                      label="Start Date"
                      input-type="DatePicker"
                      name="startDate"
                      rules="required"
                      class=""
                    />
                  </Column>
                  <Column class="col-4">
                    <Field
                      v-model="paramGenerateReport.endDate"
                      :value="paramGenerateReport.endDate"
                      label="End Date"
                      input-type="DatePicker"
                      name="EndDate"
                      rules="required"
                    />
                  </Column>
                  <Column class="col-4">
                    <Button
                      :is-loading="isLoadingGenerateReport"
                      class="w-100 btn-generate"
                      @click="handleSubmit(onSubmitGenerateReport)"
                    >
                      Generate
                    </Button>
                  </Column>
                </Row>
              </Column>
            </Row>
          </template>
        </Card>
      </Container>
    </section>

    <section v-if="isShowWarning" class="mt-4">
      <Container fluid>
        <Card>
          <Row class="d-flex justify-content-center align-items-center">
            <div class="clock-warning">
              This feature only available between 09:00PM - 02:00AM
            </div>
          </Row>
        </Card>
      </Container>
    </section>

    <section v-if="isShowResult" class="mt-4">
      <Container fluid>
        <Card>
          <Row>
            <Column class="col-4 report-detail p-4">
              <div class="d-flex">
                <p class="w-50 my-1">
                  Requested by
                </p>
                <p class="my-1">
                  : {{ generatedReport.creatorUsername }}
                </p>
              </div>
              <div class="d-flex">
                <p class="w-50 my-1">
                  Requested at
                </p>
                <p class="my-1">
                  : {{ moment.unix(generatedReport.createdAt).format('DD MMM YYYY HH:mm') }}
                </p>
              </div>
              <div class="d-flex">
                <p class="w-50 my-1">
                  Report type
                </p>
                <p class="my-1">
                  : {{ generatedReport.reportTypeName }}
                </p>
              </div>
              <div class="d-flex">
                <p class="w-50 my-1">
                  Provider
                </p>
                <p class="my-1">
                  : {{ generateReport.providerName ? generateReport.providerName : 'All' }}
                </p>
              </div>
              <div class="d-flex">
                <p class="w-50 my-1">
                  Start Date
                </p>
                <p class="my-1">
                  : {{ moment.unix(generatedReport.startDate).format('DD MMM YYYY') }}
                </p>
              </div>
              <div class="d-flex">
                <p class="w-50 my-1">
                  End Date
                </p>
                <p class="my-1">
                  : {{ moment.unix(generatedReport.endDate).format('DD MMM YYYY') }}
                </p>
              </div>
            </Column>
            <Column class="col-4 text-center d-flex justify-content-center align-items-center border-right border-left">
              <div>
                <p class="total my-0">
                  Total Order
                </p>
                <div v-if="generatedReport.status === 'Pending'" class="loader mt-4 mx-auto" />
                <p v-else class="total-order my-0">
                  {{ generatedReport.total }}
                </p>
              </div>
            </Column>
            <Column class="col-4 d-flex justify-content-center align-items-center">
              <Button
                class="w-50 btn-download"
                :disabled="generatedReport.status !== 'Success'"
                @click="getReportFile(generatedReport.file)"
              >
                Download
              </Button>
            </Column>
          </Row>
        </Card>
      </Container>
    </section>

    <section class="mt-4">
      <Container fluid>
        <Card>
          <template #card-header>
            <Row class="mt-2">
              <Column class="col-12 d-flex align-items-center">
                <SelectOptions
                  class="d-flex w-filter mr-2"
                  title="All Types"
                  :data-list="REPORT_TYPE_LIST"
                  @chooseOption="onClickFilterReportType"
                />
                <SelectOptions
                  class="d-flex w-filter mr-2"
                  title="All Providers"
                  :data-list="providerList"
                  :is-loading="provider.loading"
                  @chooseOption="onClickFilterProvider"
                />
                <SelectOptions
                  class="d-flex w-filter"
                  title="By All Users"
                  :data-list="userList"
                  @chooseOption="onClickFilterUser"
                />
              </Column>
            </Row>
          </template>
          <template #card-body>
            <Table
              :data-report="reportList"
              :pagination="reportList.pagination"
              :is-loading-list-report="isLoadingReportList"
              @clickPagination="clickPagination"
              @onClickDownloadReport="getReportFile"
              @onShow="handleReportDetails"
            />
          </template>
        </Card>
      </Container>
    </section>
  </ValidationObserver>
</template>

<script>
import { Container, Row, Column } from 'components/grid'
import Button from 'components/button'
import SelectOptions from 'components/input/select-options'
import Card from 'components/card/card'
import NotificationService from 'analyst/services'
import MediaService from 'analyst/services/media.js'
import { mapGetters } from 'vuex'
import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import { Field } from 'components/field'
import moment from 'moment'
import Table from 'analyst/components/report-analyst/table'
import { REPORT_TYPE, REPORT_TYPE_LIST } from '../../constant/referential'

extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  name: 'Reminder',
  components: {
    Container,
    Row,
    Column,
    Card,
    Button,
    SelectOptions,
    Field,
    ValidationObserver,
    Table
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data: () => ({
    moment,
    NotificationService,
    MediaService,
    REPORT_TYPE,
    REPORT_TYPE_LIST,
    paramGenerateReport: {
      reportType: '1',
      provider: '',
      package: '',
      variant: '',
      startDate: moment().format('YYYY-MM-DD'),
      endDate: moment().format('YYYY-MM-DD')
    },
    filterReportList: {
      page: 1,
      limit: 10,
      reportType: null,
      provider: null,
      requester: null
    },
    reportList: {
      list: [],
      pagination: {}
    },
    isLoadingReportList: true,
    isLoadingGenerateReport: false,
    generatedReport: {},
    isShowResult: false,
    isShowWarning: false,
    allowedHours: [21, 22, 23, 24, 0, 1],
    csvInterval: null
  }),
  computed: {
    ...mapGetters({
      provider: 'Provider/getProvider',
      providerList: 'Provider/getProviderDropDown'
    }),
    userList () {
      return [
        {
          text: 'By Me',
          value: this.$cookies.get('uid')
        }
      ]
    }
  },
  mounted () {
    this.NotificationService = new NotificationService(this)
    this.MediaService = new MediaService(this)
    this.getReportList()
    this.csvInterval = setInterval(() => {
      this.fetchCSVFile()
    }, 30000)
  },
  beforeDestroy () {
    if (this.csvInterval) {
      clearInterval(this.csvInterval)
    }
  },
  methods: {
    getProviderName (uid) {
      if (uid !== '') {
        const provider = this.providerList.find((item) => {
          return item.value === uid
        })
        return provider.text
      } else {
        return 'All'
      }
    },
    clickPagination (item) {
      this.filterReportList = { ...this.filterReportList, page: item }
      this.getReportList()
    },
    onClickReportType (type) {
      if (parseInt(type) === this.REPORT_TYPE.ACTIVE_ORDER) {
        this.paramGenerateReport = {
          ...this.paramGenerateReport,
          startDate: '2020-08-01',
          endDate: moment().format('YYYY-MM-DD')
        }
      }
    },
    onClearForm () {
      this.paramGenerateReport = {
        reportType: '1',
        provider: '',
        package: '',
        variant: '',
        startDate: moment().format('YYYY-MM-DD'),
        endDate: moment().format('YYYY-MM-DD')
      }
    },
    onClickFilterReportType (type) {
      this.filterReportList = {
        ...this.filterReportList,
        reportType: type
      }
      this.getReportList()
    },
    onClickFilterProvider (providerUid) {
      this.filterReportList = {
        ...this.filterReportList,
        provider: providerUid
      }
      this.getReportList()
    },
    onClickFilterUser (userUid) {
      this.filterReportList = {
        ...this.filterReportList,
        requester: userUid
      }
      this.getReportList()
    },
    async getReportList () {
      this.isLoadingReportList = true
      const { NotificationService } = this
      try {
        const fetchReportList = await NotificationService.getReport(this.filterReportList)
        if (fetchReportList.data) {
          const { data, pagination } = fetchReportList.data
          this.reportList = {
            ...this.reportList,
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchReportList)
        }
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Error occured. Please try again later',
          color: 'bg-danger',
          title: 'Error'
        })
        console.error(error)
      }
      this.isLoadingReportList = false
    },
    onSubmitGenerateReport () {
      if (this.checkTime()) {
        this.generateReport()
        this.isShowWarning = false
      } else {
        this.isShowWarning = true
        this.isShowResult = false
      }
    },
    async generateReport () {
      this.isLoadingGenerateReport = true
      this.isShowResult = false
      const payload = {
        ...this.paramGenerateReport,
        reportType: parseInt(this.paramGenerateReport.reportType),
        startDate: moment(this.paramGenerateReport.startDate).unix(),
        endDate: moment(this.paramGenerateReport.endDate).endOf('day').unix()
      }
      const { NotificationService } = this
      try {
        const fetchGetReportAnalyst = await NotificationService.generateReport(
          payload
        )
        const { data } = fetchGetReportAnalyst.data
        if (data) {
          if (data.isNew === 0) {
            this.$notifier.showMessage({
              content: 'Report already requested',
              color: 'bg-warning',
              title: 'Info'
            })
          } else {
            await this.getReportList()
            const { uid } = fetchGetReportAnalyst.data.data
            const findReportAnalystInList = this.reportList.list.find(item => item.uid === uid)
            if (findReportAnalystInList) {
              this.isShowResult = true
              this.generatedReport = findReportAnalystInList
            }
          }
        } else {
          throw new Error(fetchGetReportAnalyst)
        }
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Failed to get report',
          color: 'bg-danger',
          title: 'Error'
        })
        console.error(error)
      }
      this.isLoadingGenerateReport = false
    },
    async getReportFile (pathFile) {
      this.isLoadingGenerateReport = true
      const fileName = pathFile.split('/').pop()
      const { MediaService } = this
      try {
        const fetchGetReportFile = await MediaService.downloadReport(
          pathFile
        )
        if (fetchGetReportFile.data) {
          const reportFile = fetchGetReportFile.data
          const hiddenElement = document.createElement('a')
          hiddenElement.href = 'data:application/csv;charset=utf-8,' + encodeURI(reportFile)
          hiddenElement.target = '_blank'
          hiddenElement.download = fileName
          hiddenElement.click()
        } else {
          throw new Error(fetchGetReportFile)
        }
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Failed to get report',
          color: 'bg-danger',
          title: 'Error'
        })
        console.error(error)
      }
      this.isLoadingGenerateReport = false
    },
    async fetchCSVFile () {
      try {
        if (this.reportList.list.length > 0) {
          const pendingUidList = this.reportList.list
            .filter(item => item.status === 'Pending')
            .map(item => item.uid)
          if (pendingUidList.length > 0) {
            const params = pendingUidList.join(',')
            const getRes = await this.NotificationService.getCSVFile(params)
            const { data } = getRes.data
            const successfulStatus = data.filter(item => item.status === 'Success')

            if (successfulStatus.length > 0) {
              const mergeArrays = this.reportList.list.map((item) => {
                const found = successfulStatus.find(obj => obj.uid === item.uid)
                return found || item
              })

              if (this.isShowResult) {
                const generatedReportSuccess = mergeArrays.find(item => item.uid === this.generatedReport.uid && item.status === 'Success')
                if (generatedReportSuccess) {
                  this.generatedReport = generatedReportSuccess
                }
              }

              this.reportList = {
                ...this.reportList,
                list: mergeArrays
              }
            }
          }
        }
      } catch (error) {
        console.error({ error })
      }
    },
    handleReportDetails (reportData) {
      this.isShowResult = true
      this.generatedReport = reportData
    },
    checkTime () {
      let isAllowed = false
      const today = new Date()
      const thisHour = today.getHours()
      if (this.allowedHours.includes(thisHour)) {
        isAllowed = true
      }
      return isAllowed
    }
  }
}
</script>

<style>
.w-filter {
  width: 200px !important;
}
.btn-generate {
  margin-top: 16px;
  padding: 12px 0 !important;
}
.btn-download {
  padding: 12px 0 !important;
}
.total {
  font-weight: bold;
  font-size: 28px;
}
.total-order {
  font-weight: bold;
  font-size: 44px;
}
.clock-warning {
  color: grey;
}

.loader {
  height: 15px;
  aspect-ratio: 5;
  background: radial-gradient(closest-side at 37.5% 50%,#000 94%,#0000) 0/calc(80%/3) 100%;
  animation: l47 .75s infinite;
}
@keyframes l47 {
  100% {background-position: 36.36%}
}
</style>
