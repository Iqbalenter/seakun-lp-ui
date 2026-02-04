<template>
  <div>
    <div class="content-header mb-2">
      <Container fluid>
        <Row>
          <Column class="col-sm-6 mb-2">
            <h1 class="m-0 text-dark">
              Referral Transaction
            </h1>
          </Column>
        </Row>
      </Container>
    </div>
    <section class="content">
      <Container fluid>
        <Card>
          <template #card-header>
            <h4>
              Referral Detail
            </h4>
          </template>
          <Row>
            <Column class="col-4">
              <div class="d-flex align-items-start">
                <p class="referral-key mb-1">
                  Name
                </p>
                <p class="mb-1">
                  : {{ dataReferral.name }}
                </p>
              </div>
              <div class="d-flex align-items-start">
                <p class="referral-key mb-1">
                  Referral Code
                </p>
                <p class="mb-1">
                  : {{ dataReferral.code }}
                </p>
              </div>
              <div class="d-flex align-items-start">
                <p class="referral-key mb-1">
                  Account Name
                </p>
                <p class="mb-1">
                  : {{ dataReferral.accountName }}
                </p>
              </div>
              <div class="d-flex align-items-start">
                <p class="referral-key mb-1">
                  Media
                </p>
                <p v-if="dataReferral.media">
                  : {{ dataReferral.media.value }}
                </p>
              </div>
            </Column>
            <Column class="col-8">
              <div class="d-flex align-items-start">
                <p class="referral-key mb-1">
                  Status
                </p>
                <p class="mb-1">
                  : {{ dataReferral.isEmployee === 1 ? 'Empoloyee' : 'Customer' }}
                </p>
              </div>
              <div class="d-flex align-items-start">
                <p class="referral-key mb-1">
                  Referral Status
                </p>
                <p class="mb-1">
                  : {{ dataReferral.isActive === 1 ? 'Active' : 'Not Active' }}
                </p>
              </div>
              <div class="d-flex align-items-start">
                <p class="referral-key mb-1">
                  Total Transaction
                </p>
                <p class="mb-1">
                  : {{ dataReferral.totalUsage }}
                </p>
              </div>
              <div class="d-flex align-items-start">
                <p class="referral-key mb-1">
                  Link Profile
                </p>
                <p>
                  : <a :href="dataReferral.linkProfile" target="_blank" class="mb-1 break-line">
                    {{ dataReferral.linkProfile }}
                  </a>
                </p>
              </div>
            </Column>
          </Row>
        </Card>
      </Container>
      <Container fluid>
        <Card>
          <template #card-header>
            <Row>
              <Column class="col-sm-6">
                <h4>Transaction List</h4>
              </Column>
            </Row>
          </template>
          <template #card-body>
            <Table
              :data-transaction="dataTransaction.list"
              :pagination="dataTransaction.pagination"
              :is-loading-get-list-transaction="isLoadingTransaction"
              @clickPagination="clickPagination"
            />
          </template>
        </Card>
      </Container>
    </section>
  </div>
</template>

<script>
import MasterService from 'master/services'
import Table from 'master/components/referral/detail/table'
import {
  Container,
  Row,
  Column
} from 'components/grid/'
import Card from 'components/card/card'
import Button from 'components/button'

export default {
  components: {
    Table,
    Container,
    Row,
    Column,
    Card,
    Button
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      MasterService,
      referralUid: '',
      paramTransactionList: {
        page: 1,
        limit: 10
      },
      isLoadingTransaction: true,
      dataTransaction: {
        list: [],
        pagination: {}
      },
      dataReferral: {}
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
    const { id } = this.$route.params
    if (id) {
      this.referralUid = id
    }
    this.getReferralByUid()
    this.getReferralTransaction()
  },
  methods: {
    async getReferralByUid () {
      this.isLoadingTransaction = true
      const { MasterService, referralUid } = this
      try {
        const fetchDetailReferral = await MasterService.getReferralByUid(referralUid)
        if (fetchDetailReferral.data) {
          this.dataReferral = fetchDetailReferral.data.data
          this.getReferralTransaction()
        } else {
          throw new Error(fetchDetailReferral)
        }
      } catch (error) {
        console.error(error)
      }
    },
    async getReferralTransaction () {
      const { MasterService, referralUid, paramTransactionList } = this
      try {
        const fetchTransactionList = await MasterService.getReferralTransactionByReferralUid(referralUid, paramTransactionList)
        if (fetchTransactionList.data) {
          const { data, pagination } = fetchTransactionList.data
          this.dataTransaction = {
            list: data,
            pagination
          }
        } else {
          throw new Error(fetchTransactionList)
        }
      } catch (error) {
        console.error(error)
      }
      this.isLoadingTransaction = false
    },
    clickPagination (page) {
      this.paramTransactionList = {
        ...this.paramTransactionList,
        page
      }
      this.isLoadingTransaction = true
      this.getReferralTransaction()
    }
  }
}
</script>

<style>
.referral-key {
    width: 150px !important;
}
.break-line {
    line-break: anywhere;
}
</style>
