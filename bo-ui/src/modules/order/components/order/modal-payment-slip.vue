<template>
  <Modal
    :is-show="showModalPaymentSlip"
    size="xl"
    title="Payment Slip"
    @onClose="onClose"
  >
    <div v-if="!isLoading && dataOrder.customer" class="payment-slip-modal">
      <Row>
        <Column>
          <div class="d-flex">
            <div class="mr-2">
              User :
            </div>
            <div>
              {{ dataOrder.customer.name }}
            </div>
          </div>
          <div class="d-flex">
            <div class="mr-2">
              Phone :
            </div>
            <div>{{ dataOrder.phoneNumber }}</div>
          </div>
          <div
            v-if="
              dataOrder.payment &&
                (!dataOrder.payment.paymentMethod ||
                  dataOrder.payment.paymentMethod.refId === 1)
            "
          >
            <div class="d-flex">
              <div class="mr-2">
                Bank Customer :
              </div>
              <div>{{ dataOrder.payment.paymentFromValue }}</div>
            </div>
            <div class="d-flex">
              <div class="mr-2">
                Bank Destination :
              </div>
              <div>{{ dataOrder.seakunPayment.bankRef.value }}</div>
            </div>
          </div>
          <template v-else>
            <div>
              Xendit Ref ID :
              <a title="Go to Xendit page" class="order-number" :href="`https://dashboard.xendit.co/payment-links/single/${dataOrder.payment.popReferralCode}`" target="_blank">
                {{ xenditTransferDetails.xenditRefId }}
              </a>
            </div>
            <div class="d-flex">
              <div class="mr-2">
                Xendit Transfer Status :
              </div>
              <div>{{ xenditTransferDetails.status }}</div>
            </div>
            <div class="d-flex">
              <div class="mr-2">
                Xendit Transfer Amount :
              </div>
              <div>{{ toRupiah(xenditTransferDetails.transferAmount, 0) }}</div>
            </div>
          </template>
          <div class="d-flex">
            <div class="mr-2">
              User Transfer Amount :
            </div>
            <div>{{ toRupiah(xenditTransferDetails.userTransferAmount, 0) }}</div>
          </div>
          <div v-if="dataDetailPayment && dataDetailPayment.serviceFee" class="d-flex">
            <div class="mr-2">
              Service Fee:
            </div>
            <div>{{ toRupiah(dataDetailPayment.serviceFee, 0) }}</div>
          </div>
          <div v-if="dataDetailPayment && dataDetailPayment.reminderFee" class="d-flex">
            <div class="mr-2">
              Reminder Fee:
            </div>
            <div>{{ toRupiah(dataDetailPayment.reminderFee, 0) }}</div>
          </div>
          <div>
            <p class="m-0 font-weight-bold mt-2">
              Order List
            </p>
            <div v-for="(payment, id) in dataDetailPayment.paymentDetail" :key="id" class="d-flex">
              <nuxt-link :to="`/order?status=2&search=${payment.orderNumber}`" target="_blank" title="Check Order" class="order-number mr-2 text-black bg-transparent">
                {{ payment.orderNumber }}
              </nuxt-link>
              <div>{{ toRupiah(payment.FinalPrice, 0) }}</div>
            </div>
            <div v-if="donation">
              <p class="m-0 font-weight-bold mt-2">
                Donation
              </p>
              <div>Donation Type:  <span style="text-transform: capitalize;">{{ donation.donationType }}</span></div>
              <div>Nominal Donation: {{ toRupiah(donation.nominal) }}</div>
            </div>
          </div>
        </Column>
      </Row>
      <Row>
        <Column
          v-if="
            dataOrder.payment &&
              (!dataOrder.payment.paymentMethod ||
                dataOrder.payment.paymentMethod.refId === 1)
          "
        >
          <div
            v-if="fileFormat(dataOrder.payment.popFile) === 'pdf'"
            class="pt-3 px-2"
          >
            <a
              class="d-flex align-items-center justify-content-center text-black bg-warning py-2 mb-3 text-decoration-none"
              :href="dataOrder.payment.popFile"
              target="_blank"
            >
              <svg
                class="mr-2"
                fill="#000000"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                width="24px"
                height="24px"
              >
                <path
                  d="M13.172,2H6C4.9,2,4,2.9,4,4v16c0,1.1,0.9,2,2,2h12c1.1,0,2-0.9,2-2V8.828c0-0.53-0.211-1.039-0.586-1.414l-4.828-4.828 C14.211,2.211,13.702,2,13.172,2z M15,18H9c-0.552,0-1-0.448-1-1v0c0-0.552,0.448-1,1-1h6c0.552,0,1,0.448,1,1v0 C16,17.552,15.552,18,15,18z M15,14H9c-0.552,0-1-0.448-1-1v0c0-0.552,0.448-1,1-1h6c0.552,0,1,0.448,1,1v0 C16,13.552,15.552,14,15,14z M13,9V3.5L18.5,9H13z"
                />
              </svg>
              Open PDF File
            </a>
            <embed
              :src="dataOrder.payment.popFile"
              type="application/pdf"
              height="100%"
              width="100%"
            >
          </div>
          <div v-else class="payment-slip-image">
            <img :src="`${dataOrder.payment.popFile}`">
          </div>
        </Column>
      </Row>
    </div>
    <div v-else class="payment-slip-modal">
      <Shimmer class="w-50" />
      <Shimmer class="w-100" />
      <Shimmer class="w-100" />
    </div>
    <div v-if="dataOrder.account && !dataOrder.account.group">
      <div class="my-2">
        <SelectOptions
          :data-list="listAvailableGroup"
          :error="error"
          :is-loading="isLoadingAvailableGroup"
          label="Assign Group"
          name="dataAvailableGroup"
          @chooseOption="getMemberList"
        />
      </div>
      <div class="my-2">
        <SelectOptions
          :data-list="memberList"
          :error="errorMemberList"
          label="Choose Group Slot"
          name="memberList"
          :disabled="!accountUid"
          @chooseOption="onClickMemberList"
        />
      </div>
    </div>
    <div
      v-if="
        requireProfileName(packageVariant.providerSlug,dataOrder) && !dataOrder.profileName"
    >
      <Input
        v-model="profileName"
        class="my-2"
        :error="errorProfileName"
        label="Profile Name "
        name="profileName"
      />
    </div>
    <div v-if="requireProfilePassword(packageVariant.providerSlug,dataOrder) && !dataOrder.profilePassword">
      <Input
        v-model="profilePassword"
        class="my-2"
        :error="errorProfilePassword"
        label="Pin Profile"
        name="profilePassword"
      />
    </div>
    <div v-if="dataOrder.account && !dataOrder.account.group" class="w-auto">
      <div
        class="text-primary add-group my-2 float-left w-auto"
        @click="
          $emit('onClickAddNewGroup', dataOrder.packageVariant.providerUid)
        "
      >
        Add New Group
      </div>
    </div>
    <div class="button-chat-user d-flex w-100 mt-3">
      <Button
        variant="outline-primary"
        class="w-100 mr-2"
        @click="onOpenChatUser(dataOrder)"
      >
        Chat User
      </Button>
      <Button
        variant="primary"
        class="w-100"
        @click="onClickActivateOrder(dataOrder)"
      >
        Set to Active
      </Button>
    </div>
  </Modal>
</template>
<script>
import Button from 'components/button'
import Shimmer from 'components/shimmer'
import Input from 'components/input/input'
import { Modal } from 'components/modal'
import { toRupiah } from 'helper/utils/currency'
import { Row, Column } from 'components/grid/'
import { phoneNumberDisplay } from 'helper/utils/phoneNumber'
import { ASSETS_URL } from 'shared/constant/api.constant'
import SelectOptions from 'components/input/select-options'
import { ORDER_STATUS, REMINDER_STATUS } from 'order/constant/referential.js'

export default {
  name: 'ModalChatUser',
  components: {
    Button,
    Input,
    Modal,
    Column,
    Row,
    SelectOptions,
    Shimmer
  },
  props: {
    isLoading: {
      type: Boolean,
      default: false
    },
    isLoadingAvailableGroup: {
      type: Boolean,
      default: false
    },
    showModalPaymentSlip: {
      type: Boolean,
      default: false
    },
    dataOrder: {
      type: Object,
      default: () => ({})
    },
    packageVariant: {
      type: Object,
      default: () => ({})
    },
    dataAvailableGroup: {
      type: Array,
      default: () => ([])
    },
    dataDetailPayment: {
      type: Object,
      default: () => ({})
    }
  },
  data: () => ({
    ORDER_STATUS,
    REMINDER_STATUS,
    name: '',
    suffix: '',
    isActive: false,
    ASSETS_URL,
    orderUid: '',
    dataAccount: '',
    accountUid: '',
    providerUid: '',
    accountGroupUid: '',
    profileName: null,
    errorProfileName: '',
    pinProfile: null,
    profilePassword: null,
    error: {
      isError: false,
      message: 'This field is required'
    },
    errorPinProfile: '',
    errorProfilePassword: '',
    dataGroup: [],
    isValid: true,
    memberList: [],
    memberUid: '',
    errorMemberList: {
      isError: false,
      message: 'This field is required'
    }
  }),
  computed: {
    listAvailableGroup () {
      let dropdownList = []
      if (this.dataAvailableGroup.length > 0) {
        dropdownList = this.dataAvailableGroup
      } else {
        dropdownList = [{
          value: 0,
          text: 'No available Group',
          disabled: true
        }]
      }
      return dropdownList
    },
    donation () {
      if (this.dataDetailPayment.donation) {
        return this.dataDetailPayment.donation
      }
      return this.data
    },
    xenditTransferDetails () {
      const { dataDetailPayment, dataOrder } = this
      const xenditRefId = dataOrder?.payment?.popReferralCode ? dataOrder.payment.popReferralCode : '_'
      const status = dataDetailPayment.status || '_'
      const transferAmount = dataDetailPayment?.invoice?.amount || 0
      const userTransferAmount = dataDetailPayment?.amount || 0
      return {
        xenditRefId,
        status,
        transferAmount,
        userTransferAmount
      }
    }

  },
  watch: {
    dataOrder: {
      handler (newVal) {
        if (!newVal) { return }
        const mapping = {
          profileName: 'profileName',
          profilePassword: 'profilePassword'
        }

        Object.entries(mapping).forEach(([propKey, dataKey]) => {
          if (newVal[propKey]) {
            this[dataKey] = newVal[propKey]
          }
        })
      },
      immediate: true
    }
  },
  methods: {
    phoneNumberDisplay,
    onOpenChatUser (data) {
      this.$emit('onOpenChatUser', data)
    },
    fileFormat (fileName) {
      return fileName.slice(fileName.length - 3)
    },
    onClose () {
      this.profileName = null
      this.profilePassword = null
      this.$emit('onClose')
    },
    getMemberList (accountUid) {
      this.accountUid = accountUid
      let newArr = []
      this.dataAvailableGroup.forEach((element) => {
        if (element.member[0].accountUid === accountUid) {
          newArr = element.member
        }
      })
      const newList = []
      newArr.forEach((member) => {
        let newObj = {}
        // if (this.requiresProfile(this.packageVariant.providerSlug) && (this.packageVariant.providerSlug !== 'hbo-go')) {
        //   newObj = {
        //     value: `${member.uid} ${member[this.replaceSlug(this.packageVariant.providerSlug)].uid}`,
        //     text: `${member.name ? member.name : 'available'} ${
        //       member.isHost ? '(Host)' : ''
        //     }`
        //   }
        // } else {
        //   newObj = {
        //     value: member.uid,
        //     text: `Available ${
        //       member.isHost ? '(Host)' : ''
        //     }`
        //   }
        // }
        newObj = {
          value: member.uid,
          text: `Available ${
            member.isHost ? '(Host)' : ''
          }`
        }
        newList.push(newObj)
      })

      this.memberList = newList
    },
    onClickMemberList (member) {
      this.accountGroupUid = member
    },
    // onClickChangeStatusOrder (data, statusOrder) {
    //   this.isValid = true
    //   this.orderUid = this.dataOrder.uid

    //   let paramAssignGroup = {}
    //   if (this.requiresProfile(this.packageVariant.providerSlug) && data?.payment?.paymentCycle === 1) {
    //     const accountGroupNameUid = this.accountGroupName(this.packageVariant.providerSlug, this.providerUid)

    //     paramAssignGroup = {
    //       orderUid: this.orderUid,
    //       accountUid: this.accountUid,
    //       accountGroupUid: this.accountGroupUid,
    //       ...accountGroupNameUid,
    //       profileName: this.profileName
    //     }
    //     if (this.requiresPinProfile(this.packageVariant.providerSlug)) {
    //       paramAssignGroup = {
    //         ...paramAssignGroup,
    //         pin: this.pinProfile
    //       }
    //     }
    //     if (this.requiresProfilePassword(this.packageVariant.providerSlug)) {
    //       paramAssignGroup = {
    //         ...paramAssignGroup,
    //         profilePassword: this.profilePassword
    //       }
    //     }

    //     if (this.packageVariant.providerSlug === 'netflix') {
    //       if (!data.account?.group && !this.pinProfile) {
    //         this.errorPinProfile = 'this field is required'
    //         this.isValid = false
    //       }
    //       if (!data.account?.group && !this.profileName) {
    //         this.errorProfileName = 'this field is required'
    //         this.isValid = false
    //       }
    //     } else {
    //       if (this.requiresPinProfile(this.packageVariant.providerSlug) && !this.pinProfile) {
    //         this.errorPinProfile = 'this field is required'
    //         this.isValid = false
    //       }
    //       if (!this.profileName) {
    //         this.errorProfileName = 'this field is required'
    //         this.isValid = false
    //       }

    //       if (this.requiresProfilePassword(this.packageVariant.providerSlug) && !this.profilePassword) {
    //         this.errorProfilePassword = 'this field is required'
    //         this.isValid = false
    //       }
    //     }
    //   } else {
    //     paramAssignGroup = {
    //       orderUid: this.orderUid,
    //       accountUid: this.accountUid,
    //       accountGroupUid: this.accountGroupUid
    //     }
    //   }

    //   if (!data.account.group) {
    //     if (!this.accountUid) {
    //       this.error.isError = true
    //       this.isValid = false
    //     }
    //     if (!this.accountGroupUid) {
    //       this.errorMemberList.isError = true
    //       this.isValid = false
    //     }
    //   }
    //   if (this.isValid) {
    //     if (data.account.group) {
    //       if (data.payment.paymentCycle > 1) {
    //         const payloadMessage = {
    //           orderNumber: data.orderNumber,
    //           orderuid: data.uid,
    //           phone: data.phoneNumber,
    //           isSpintax: 'false',
    //           isPriority: 'false'
    //         }
    //         this.$emit('updateDataMessage', payloadMessage)
    //         this.$emit('onClickChangeStatusOrderExtend', data, statusOrder)
    //       } else if (this.requiresProfile(this.packageVariant.providerSlug) && this.packageVariant.providerSlug !== 'netflix') {
    //         const newSlug = this.replaceSlug(this.packageVariant.providerSlug)
    //         paramAssignGroup = {
    //           ...paramAssignGroup,
    //           uid: this.dataOrder.account[newSlug].uid,
    //           providerSlug: this.packageVariant.providerSlug,
    //           accountUid: this.dataOrder.account.uid,
    //           accountGroupUid: this.dataOrder.account.accountGroupUid
    //         }
    //         this.$emit('onClickChangeStatusOrder', data, statusOrder, paramAssignGroup)
    //       } else { this.$emit('onClickChangeStatusOrder', data, statusOrder) }
    //     } else {
    //       this.$emit(
    //         'onClickChangeStatusOrder',
    //         data,
    //         statusOrder,
    //         paramAssignGroup
    //       )
    //     }
    //   }
    // },
    onClickActivateOrder (data) {
      this.isValid = true
      this.orderUid = this.dataOrder.uid
      const payload = {
        orderNumber: data.orderNumber,
        orderUid: this.orderUid,
        accountUid: null,
        accountGroupUid: null,
        profileName: null,
        profilePassword: null,
        setActive: true
      }

      if (data?.payment?.paymentCycle === 1) {
        payload.profileName = this.profileName ? this.profileName : null
        payload.profilePassword = this.profilePassword ? this.profilePassword : null
        if (!this.dataOrder.account.group) {
          payload.accountUid = this.accountUid
          payload.accountGroupUid = this.accountGroupUid
          this.$emit('onClickAssignGroup', payload)
        } else {
          this.$emit('onClickExtendOrder', payload)
        }
      } else {
        this.$emit('onClickExtendOrder', payload)
      }
      this.profileName = null
      this.profilePassword = null
      this.errorProfileName = ''
      this.errorProfilePassword = ''
    },
    // requiresProfile (slug) {
    //   const provider = ['netflix', 'crunchyroll', 'amazon-prime', 'hbo-go']
    //   if (provider.includes(slug)) {
    //     return true
    //   } else { return false }
    // },
    // requiresPinProfile (slug) {
    //   const provider = ['netflix']
    //   if (provider.includes(slug)) {
    //     return true
    //   } else { return false }
    // },
    // requiresProfilePassword (slug) {
    //   const provider = ['hbo-go', 'amazon-prime']
    //   if (provider.includes(slug)) {
    //     return true
    //   } else { return false }
    // },
    // accountGroupName (provider, data) {
    //   // const provider = this.packageVariant.providerSlug
    //   if (provider === 'netflix') {
    //     return { accountGroupNetflixUid: data }
    //   }
    //   if (provider === 'crunchyroll') {
    //     return { accountGroupCrunchyrollUid: data }
    //   }
    //   if (provider === 'amazon-prime') {
    //     return { accountGroupPrimeVideoUid: data }
    //   }
    // },
    // replaceSlug (slug) {
    //   switch (slug) {
    //     case 'amazon-prime':
    //       return 'primeVideo'
    //     case 'hbo-go':
    //       return 'hbo'
    //     default:
    //       return slug
    //   }
    // },
    requireProfileName (slug, dataOrder) {
      const paymentCycle = dataOrder?.payment?.paymentCycle

      return paymentCycle === 1 && ['amazon-prime', 'hbo-go', 'netflix', 'crunchyroll'].includes(slug)
    },
    requireProfilePassword (slug, dataOrder) {
      const paymentCycle = dataOrder?.payment?.paymentCycle

      return paymentCycle === 1 && ['amazon-prime', 'hbo-go', 'netflix'].includes(slug)
    },
    toRupiah
  }
}
</script>

<style lang="scss" scoped>
.payment-slip-modal {
  background: #f4f9f8;
  border-radius: 4px;
  color: #2d2d2d;
  padding: 12px 8px;
}
.chat-message-content {
  background: #ffffff;
  /* Brand/Green */
  border: 1px solid #8dcabe;
  box-sizing: border-box;
  border-radius: 8px;
  padding: 4px;
  margin: 16px 0px;
  font-size: 16px;
}
.payment-slip-image {
  margin: 24px 0;
  width: 100%;
  img {
    width: 100%;
  }
}
.order-number{
    color: #8dcabe !important;
    font-weight: 500;
}
.add-group {
  cursor: pointer;
}
</style>
