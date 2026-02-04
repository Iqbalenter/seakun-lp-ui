<template>
  <!-- <template #card-body> -->
  <ValidationObserver v-slot="{ handleSubmit }">
    <form @submit.prevent="handleSubmit(onSubmit) ">
      <Card v-if="!isLoadingOrderData">
        <Row>
          <Column class="col-6">
            <Row>
              <Column class="col-6">
                <Field
                  v-model="dataOrder.reminderAt"
                  :value="dataOrder.reminderAt"
                  :disabled="dataOrderDetail.status.refId === ORDER_STATUS_ACTIVE || dataOrderDetail.subscriptionDuration "

                  label="Reminder Date"
                  name="tes"
                  input-type="DatePicker"
                  rules="required"
                />
              </Column>
              <Column class="col-6">
                <Field
                  v-model="dataOrder.expiredAt"
                  :value="dataOrder.expiredAt"
                  :disabled="dataOrderDetail.status.refId === ORDER_STATUS_ACTIVE || dataOrderDetail.subscriptionDuration "
                  label="Expired Date"
                  name="expired_date"
                  input-type="DatePicker"
                  rules="required"
                />
              </Column>
              <Column class="col-6">
                <Field
                  v-model.number="dataOrder.status"
                  :value="dataOrder.status"
                  :data-list="STATUS_ORDER_WAITING_FOR_PAYMENT"
                  :disabled="dataOrderDetail.status.refId === ORDER_STATUS_ACTIVE "
                  label="Status"
                  input-type="SelectOptions"
                  name="status"
                  rules="required"
                />
              </Column>
              <Column class="col-6">
                <Field
                  v-model.number="dataOrder.subscriptionDuration"
                  :value="dataOrder.subscriptionDuration"
                  :data-list="SUBSCRIBE_DURATION"
                  label="Subscription Duration"
                  input-type="SelectOptions"
                  :disabled="dataOrderDetail.status.refId === ORDER_STATUS_ACTIVE || dataOrderDetail.subscriptionDuration"
                  name="status"
                  rules="required"
                  @onClickOption="onClickOptionDuration"
                />
              </Column>
              <Column class="col-12">
                <Field
                  v-model="dataOrder.paymentTo"
                  :value="dataOrder.paymentTo"
                  :data-list="seakunBankList"
                  label="Payment To"
                  input-type="SelectOptions"
                  name="payment-to"
                  rules="required"
                />
              </Column>
              <Column class="col-12">
                <UploadPaymentSlip
                  :customer-uid="dataOrder.customer.uid"
                  :email="dataOrder.customer.email.email"
                  :order-uid="dataOrder.uid"
                  :pop-file="dataOrder.payment.popFile"
                  @onUploadImage="onUploadImage"
                />
              </Column>
            </Row>
          </Column>
          <Column>
            <Column class="align-items-start h-100">
              <div
                v-if="dataOrder.group"
                class="w-100 "
              >
                <Card class="w-100 h-100">
                  <template #card-header>
                    <template v-if="dataOrder.group">
                      Group {{ dataOrder.group.provider.providerCode }} - {{ dataOrder.group.group }}
                    </template>
                    <Button
                      v-if="dataOrderDetail.status.refId !== ORDER_STATUS_ACTIVE"
                      variant="primary"
                      size="sm"
                      class="float-sm-right"
                      @click="showModalSelectAccount = !showModalSelectAccount"
                    >
                      <IconEdit color="white" />
                      Edit Group
                    </Button>
                  </template>
                  <template #card-body>
                    <AccountDetail :data-account="dataOrder.account" />
                    <div v-if="dataOrder.account.netflix">
                      <Field
                        v-model="dataOrder.account.netflix.profileName"
                        :value="dataOrder.account.netflix.profileName"
                        :disabled="dataOrderDetail.status.refId === ORDER_STATUS_ACTIVE "
                        label="Profile Name"
                        name="namaProfil"
                        rules="required"
                      />
                      <Field
                        v-model="dataOrder.account.netflix.password"
                        :value="dataOrder.account.netflix.password"
                        :disabled="dataOrderDetail.status.refId === ORDER_STATUS_ACTIVE"
                        label="PIN"
                        name="pin"
                        rules="required"
                      />
                      <div v-if="dataOrder.package.isHost === 1">
                        <Field
                          v-model="dataOrder.account.bank"
                          :value="dataOrder.account.bank"
                          :disabled="dataOrderDetail.status.refId === ORDER_STATUS_ACTIVE "
                          label="Bank Name"
                          name="bankName"
                          rules="required"
                        />
                        <Field
                          v-model="dataOrder.account.paymentHolderCustomer"
                          :value="dataOrder.account.paymentHolderCustomer"
                          :disabled="dataOrderDetail.status.refId === ORDER_STATUS_ACTIVE "
                          label="Account Name"
                          name="accountName"
                          rules="required"
                        />
                        <Field
                          v-model="dataOrder.account.accountNumber"
                          :value="dataOrder.account.accountNumber"
                          :disabled="dataOrderDetail.status.refId === ORDER_STATUS_ACTIVE"
                          label="Account Number"
                          name="accountNumber"
                          rules="required"
                        />
                      </div>

                      <CheckBox
                        v-model="dataOrder.isHost"
                        class="mx-1 mt-4"
                        :value="dataOrder.isHost"
                        name="userHost"
                        :checked="dataOrder.isHost === 1"
                        :disabled="true"
                        label="This Member Is User Host"
                      />
                    </div>
                    <div v-if="dataOrder.account.spotify">
                      <Field
                        v-model="dataOrder.account.spotify.invitationLink"
                        :value="dataOrder.account.spotify.invitationLink"
                        :disabled="dataOrderDetail.status.refId === ORDER_STATUS_ACTIVE"
                        label="Link Profil"
                        name="linkProfil"
                        rules="required"
                      />
                      <Field
                        v-model="dataOrder.account.spotify.search_address"
                        :value="dataOrder.account.spotify.search_address"
                        :disabled="dataOrderDetail.status.refId === ORDER_STATUS_ACTIVE"
                        label="Search Address"
                        name="alamatPencarian"
                        rules="required"
                      />
                      <Field
                        v-model="dataOrder.account.spotify.full_address"
                        :value="dataOrder.account.spotify.full_address"
                        :disabled="dataOrderDetail.status.refId === ORDER_STATUS_ACTIVE"
                        label="Address"
                        name="alamatLengkap"
                        rules="required"
                      />
                    </div>
                  </template>
                </Card>
              </div>
              <div v-else class="select-group-wrapper h-100">
                <Button
                  variant="primary"
                  size="sm"
                  class="float-sm-right"
                  @click="showModalSelectAccount = !showModalSelectAccount"
                >
                  Select Group
                </Button>
              </div>
            </Column>
          </Column>
        </Row>
        <template #card-footer>
          <Row>
            <Column>
              Last Update By {{ dataOrder.modifiedByName }}
            </Column>
            <Column class="d-flex justify-content-lg-end ">
              <p class="mr-3">
                Total Payment :
              </p>
              <p class="font-weight-bold color-green final-price">
                {{ toRupiah(dataOrder.totalPayment) }}
              </p>
            </Column>
          </Row>
        </template>
      </Card>
      <PopupAccount
        :show-modal="showModalSelectAccount"
        :data-order-detail="dataOrder"
        :available-account-provider="availableAccountProvider"
        @onCloseModal="showModalSelectAccount = false"
        @onSelectAccount="onSelectAccount"
      />
      <Button
        v-if="dataOrderDetail.status.refId !== ORDER_STATUS_ACTIVE"
        variant="primary"
        size="sm"
        class="float-sm-right"
        @click="handleSubmit(onSubmit)"
      >
        Save
      </Button>
    </form>
  </ValidationObserver>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import Card from 'components/card/card'
import { required, email, min } from 'vee-validate/dist/rules'
import {
  Row,
  Column
} from 'components/grid/'
import { Field } from 'components/field'
import { STATUS_ORDER_WAITING_FOR_PAYMENT, SUBSCRIBE_DURATION, ORDER_STATUS_ACTIVE } from 'order/constant/referential'
import Button from 'components/button'
import CheckBox from 'components/input/check-box'
import moment from 'moment'
import MasterServices from 'master/services'
import { toRupiah } from 'helper/utils/currency'
import IconEdit from 'shared/components/icon/edit.vue'
import PopupAccount from './popup-account'
import AccountDetail from './account-detail'
import UploadPaymentSlip from './upload-paymentslip'

extend('email', email)
extend('min', {
  ...min,
  params: ['length'],
  message: 'The {_field_} field must have at least {length} characters'
})
extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  name: 'OrderDetailForm',
  components: {
    Card,
    Row,
    Column,
    ValidationObserver,
    Field,
    Button,
    CheckBox,
    PopupAccount,
    AccountDetail,
    UploadPaymentSlip,
    IconEdit
  },
  props: {
    dataOrderDetail: {
      type: Object,
      default: () => ({})
    },
    isLoadingOrderData: {
      type: Boolean,
      default: false
    },
    availableAccountProvider: {
      type: Object,
      default: () => ({})
    },
    seakunBankList: {
      type: Array,
      default: () => ([])
    }
  },
  data () {
    return ({
      STATUS_ORDER_WAITING_FOR_PAYMENT,
      SUBSCRIBE_DURATION,
      ORDER_STATUS_ACTIVE,
      showModalSelectAccount: false,
      dataOrder: {},
      updateOrder: {},
      isLoading: false,
      error: {
        value: false,
        message: 'Error occurred,Please try again later'
      },
      moment,
      MasterServices
    })
  },
  created () {
    this.dataOrder = this.initialValueForm(this.dataOrderDetail)
    this.MasterServices = new MasterServices(this)
    // this.getDataPackage(this.dataOrderDetail.packageUid)
  },
  methods: {
    onSubmit () {
      this.$emit('onSubmitFormOrder', this.dataOrder)
    },
    async onSelectAccount (group, account) {
      console.log(account)
      const { dataOrder } = this
      this.dataOrder = {
        ...dataOrder,
        accountUid: account.uid
      }
      await this.getDataAcount(account.accountUid)
      if (dataOrder.suffix === '_netflix' || dataOrder.suffix === '_spotify') {
        await this.getDetailMemberGroup(account.accountUid, account.uid)
      }
      // this.getDataAcount(uid)
      this.showModalSelectAccount = false
    },
    onUploadImage (urlFile) {
      this.dataOrder = {
        ...this.dataOrder,
        payment: {
          ...this.dataOrder.payment,
          popFile: urlFile

        }
      }
    },
    async getDataAcount (uid) {
      const { MasterServices, dataOrder } = this
      try {
        const fetchAccountbyId = await MasterServices.getAccountById(uid)

        if (fetchAccountbyId.data?.data) {
          const dataAccount = fetchAccountbyId.data?.data
          this.dataOrder = {
            ...dataOrder,
            group: dataAccount,
            accountUid: uid,
            account: {
              paymentType: dataAccount.payment.paymentType.refId,
              accountNumber: dataAccount.payment.accountNumber,
              paymentHolderAdmin: dataAccount.payment.paymentHolderAdmin,
              paymentHolderCustomer: dataAccount.payment.paymentHolderCustomer,
              email: {
                email: dataAccount.email.email,
                password: dataAccount.email.password
              },
              password: dataAccount.password
            }
          }
        }
      } catch (error) {
        console.log(error)
      }
    },
    async getDetailMemberGroup (grupUid, accountGroupUid) {
      const { MasterServices, dataOrder } = this
      try {
        const fetchAccountGroupbyId = await MasterServices.getMemberGroupDetail(grupUid, accountGroupUid)

        if (fetchAccountGroupbyId.data?.data) {
          const dataAccount = fetchAccountGroupbyId.data?.data
          let providerParams = {}
          if (dataAccount.netflix) {
            providerParams = {
              netflix: {
                uid: dataAccount.netflix.uid,
                password: dataAccount.netflix.password,
                profileName: dataAccount.netflix.profileName,
                hostIdCard: dataAccount.netflix.hostIdCard
              }
            }
          }

          if (dataAccount.spotify) {
            providerParams = {
              spotify: {
                id: dataAccount.spotify.id,
                uid: dataAccount.spotify.uid,
                password: dataAccount.spotify.password,
                invitationLink: dataAccount.spotify.invitationLink,
                search_address: dataAccount.spotify.search_address,
                full_address: dataAccount.spotify.full_address
              }
            }
          }
          this.dataOrder = {
            ...dataOrder,
            account: {
              ...dataOrder.account,
              ...providerParams
            }
          }
        }
      } catch (error) {
        console.log(error)
      }
    },
    async getDataPackage (uid) {
      const { MasterServices, dataOrder } = this
      try {
        const fetchPackagebyId = await MasterServices.getPackageById(uid)
        if (fetchPackagebyId.data?.data) {
          const dataPackage = fetchPackagebyId.data?.data
          this.dataOrder = {
            ...dataOrder,
            packageUid: uid,
            isHost: dataPackage.isHost
          }
        }
      } catch (error) {
        console.log(error)
      }
    },
    onClickOptionDuration (item) {
      const { dataOrder, dataOrderDetail } = this
      // console.log(dataOrderDetail.expiredAt)

      const dateExpired = dataOrderDetail.expiredAt ? moment.unix(dataOrderDetail.expiredAt) : moment()
      const expiredAt = dateExpired.add((item * 1), 'month').format('YYYY-MM-DD')
      const reminderAt = moment(expiredAt).add(-7, 'days').format('YYYY-MM-DD')
      const totalPayment = dataOrder.payment.price * item
      this.dataOrder = {
        ...dataOrder,
        expiredAt,
        reminderAt,
        totalPayment
      }
    },
    initialValueForm (data) {
      let expiredAt = moment().format('YYYY-MM-DD')
      let reminderAt = moment().format('YYYY-MM-DD')
      let totalPayment = 0
      if (data.expiredAt) {
        expiredAt = moment.unix(data.expiredAt).format('YYYY-MM-DD')
      }

      if (data.reminderAt) {
        reminderAt = moment.unix(data.expiredAt).format('YYYY-MM-DD')
      }

      if (!data.totalPayment) {
        totalPayment = data.payment.finalPrice
      }
      return {
        ...data,
        status: data.status?.refId ? data.status.refId : data.status,
        paymentTo: '',
        expiredAt,
        reminderAt,
        totalPayment,
        providerUid: data.package.providerUid,
        suffix: data.package.suffix,
        paymentCycle: data.payment.paymentCycle,
        customerUid: data.customer.uid,
        price: data.payment.price,
        discount: data.payment.discount,
        account: data.account ? data.account : null
      }
    },
    toRupiah
  }

}
</script>

<style lang="scss" scoped>
.select-group-wrapper {
  width: 100%;
  height: 150px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid rgba(0, 0, 0, 0.125);
}

.final-price {
  font-size: 18px;
}
</style>
