<template>
  <div
    class="item"
    :class="{ 'item-locked-by-me':
      dataItem.lockedBy===
      $cookies.get('username')
    }"
  >
    <div v-if="dataItem.isLocked !== 0 && dataItem.lockedBy !== $cookies.get('username')" class="item item-locked" />
    <!-- header -->
    <div class="item-header">
      <Row class=" align-items-center ">
        <Column class="col-sm-7 d-flex align-items-center">
          <div class="order-date">
            {{ moment.unix(dataItem.createdAt).format('DD MMM YYYY HH:mm') }}
          </div>
          <div class="circle" />
          <div class="order-id" style="display: flex; align-items: center; gap: 5px;">
            {{ dataItem.orderNumber }}
            <span role="button" class="text-primary" @click="clickCopyHandler(dataItem.orderNumber)">
              <font-awesome-icon :icon="['fa', 'clone']" class="nav-icon" />
            </span>
          </div>
          <div class="circle" />
          <div class="order-status">
            {{ dataItem.status.value }}
          </div>
          <Labels v-if="dataItem.payment" class="ml-2" :class="{'label-green': dataItem.payment.paymentCycle === 1}" variant="white" :text="labelPaymentCycle(dataItem.payment.paymentCycle)" />
          <div v-if="dataItem.package.isHost == 1" class=" d-flex align-items-center ml-2">
            <Labels
              variant="warning"
              class="ml-2"
              text="User Host"
            />
          </div>
          <div v-if="dataItem.package.isPo == 1" class=" d-flex align-items-center ml-2">
            <Labels
              variant="warning"
              class="ml-2"
              text="Pre-Order"
            />
          </div>
          <div v-if="dataItem.status.refId == ORDER_STATUS.PENDING" class=" d-flex align-items-center ml-2">
            <Labels
              :variant="getClassFromReminderStatus(getReminderStatusFromDate(dataItem.expiredAt))"
              class="ml-2"
              :text="getReminderStatusFromDate(dataItem.expiredAt)"
            />
          </div>
        </Column>
        <Column class="d-flex justify-content-end">
          <div v-if="[ORDER_STATUS.PENDING, ORDER_STATUS.ACTIVE].includes(dataItem.status.refId)" class="mr-2">
            Exp : {{ moment.unix(dataItem.expiredAt).format('DD MMM YYYY HH:mm') }}
          </div>
          <div v-else-if="dataItem.status.refId === ORDER_STATUS.WAITING_FOR_CONFIRMATION && dataItem.expiredAt !== null">
            Exp : {{ moment.unix(dataItem.expiredAt).format('DD MMM YYYY HH:mm') }}
          </div>
          <div v-if="dataItem.account.payment">
            <div :class="{circle : dataItem.account.payment.accountPrice}" />
            {{ toRupiah(dataItem.account.payment.accountPrice, 0) }}
          </div>
          <div>
            <div :class="{circle : dataItem.account.providerCode}" />
            <nuxt-link target="_blank" :to="`/master/account?providerUid=${dataItem.account.providerUid}&group=${dataItem.account.group}`" role="button" class="text-primary font-weight-bold">
              {{ dataItem.account.providerCode }}
            </nuxt-link>
          </div>
          <Dropdown class="ml-4" :dropdown-data="menuDropdown" @onClickOption="onClickOptionDropdownMenu">
            <template #label>
              <Kebab style="width: 5px;" />
            </template>
          </Dropdown>
        </Column>
      </Row>
    </div>
    <!-- body -->
    <div class="item-body">
      <Row>
        <Column class="col-sm-4">
          <span>CUSTOMER DETAIL</span>
          <p class="customer-name">
            {{ dataItem.customer.name }}
          </p>
          <p role="button" class="text-primary" @click="clickCopyHandler(dataItem.email)">
            {{ dataItem.email }}
          </p>
          <p role="button" class="text-primary mt-1" @click="clickCopyHandler(dataItem.phoneNumber)">
            {{ dataItem.phoneNumber }}
          </p>
          <div class="notes d-flex justify-content-start align-items-center mt-2">
            <p>notes: {{ notes }}</p>
            <span class="edit-notes ml-2 mb-0" @click="$emit('onClickEditNotes', dataItem)"><IconEdit color="#8DCABE" /></span>
          </div>
        </Column>
        <Column class="col-sm-5">
          <span>ORDER DETAIL</span>
          <div class="d-flex">
            <div class="order-detail-container">
              <img class="provider" :src="`/images/provider/${dataItem.packageVariant.providerSlug}.png`">
            </div>
            <div>
              <p>
                {{ dataItem.packageVariant.providerName }} - {{ dataItem.packageVariant.name }}
              </p>
              <p class="package-price">
                {{ toRupiah(dataItem.packageVariant.price, 0) }} ({{ dataItem.duration }} Bulan)
              </p>
              <div>
                <p v-if="dataItem.payment" class="total-price">
                  {{ toRupiah(dataItem.payment.finalPrice, 0) }}
                </p>
              </div>
              <div v-if="dataItem.redirectUrl">
                <div v-if="[ORDER_STATUS.WAITING_FOR_CONFIRMATION, ORDER_STATUS.REGISTERED, ORDER_STATUS.WAITING_FOR_FOLLOWUP,ORDER_STATUS.ACTIVE,ORDER_STATUS.PENDING].includes(dataItem.status.refId)" @click="clickCopyHandler(dataItem.redirectUrl)">
                  <a class="primary" role="button">Copy link payment</a>
                </div>
              </div>
            </div>
          </div>
        </Column>
        <Column class="col-sm-3" :dropdown-data="MENUS">
          <AccountCredentials
            :provider-slug="providerSlug"
            :account="dataItem.account"
            :order-data="dataItem"
            :profile-phone="dataItem.profilePhone"
            :profile-email="dataItem.profileEmail"
            @clickCopyHandler="clickCopyHandler"
          />

          <span>PAYMENT DETAIL</span>
          <div>Payment Cycle: {{ dataItem.payment.paymentCycle }}</div>
          <div class="mt-2">
            <p v-if="refundProviders.includes(dataItem.packageVariant.providerSlug) && dataItem.package.isHost === 1 && dataItem.account.payment && dataItem.account.payment.paymentCustomerAccount" class="font-weight-bold color-green pointer" @click="clickCopyFund(dataItem)">
              Copy Fund
            </p>
          </div>
          <div v-if="dataItem.redirectUrl">
            <div v-if="[ORDER_STATUS.REGISTERED,ORDER_STATUS.PENDING].includes(dataItem.status.refId)" @click="clickCopyHandler(linkConfirmPayment)">
              <a class="primary" role="button">Copy link confirm payment</a>
            </div>
          </div>
        </Column>
      </Row>
    </div>
    <!-- footer -->
    <div class="item-footer">
      <Row>
        <Column class="d-flex col-6">
          <div v-if="dataItem.isLocked !== 0" class="d-flex">
            <p class="m-1">
              Being locked by {{ dataItem.lockedBy }}
            </p>
            <p v-if="dataItem.modifiedAt && dataItem.modifiedBy !== $cookies.get('username')" class=" m-1">
              <span v-if="dataItem.modifiedAt"> - Sejak {{ moment.unix(dataItem.modifiedAt).fromNow() }}</span>
              <span v-else />
            </p>
          </div>
          <div v-else class="d-flex">
            <section style="display: flex; align-items: center; gap: 5px;">
              <p class=" m-1">
                Follow up by <span v-if="dataItem.modifiedBy">{{ dataItem.modifiedBy }} -</span>
                <span v-else>-</span>
              </p>
              <p v-if="dataItem.modifiedAt" class=" m-1">
                <span v-if="dataItem.modifiedAt">{{ moment.unix(dataItem.modifiedAt).fromNow() }}</span>
                <span v-else />
              </p>
            </section>
          </div>
        </Column>
        <Column class="d-flex justify-content-end col-6">
          <div v-if="dataItem.status.refId == ORDER_STATUS.WAITING_FOR_CONFIRMATION" class="d-flex justify-content-end action-button ">
            <Button
              :disabled="dataItem.lockedBy !== $cookies.get('username')"
              variant="primary"
              size="sm"
              @click="$emit('onOpenPaymentSlip',dataItem)"
            >
              Payment Slip
            </Button>
            <Button class="ml-2" variant="outline-primary" size="sm" :disabled="dataItem.lockedBy !== $cookies.get('username')" @click="$emit('onClickChangeStatus',dataItem,ORDER_STATUS.CANCEL)">
              Set to Cancel
            </Button>
          </div>
          <div v-if="[ORDER_STATUS.REGISTERED,ORDER_STATUS.ACTIVE].includes(dataItem.status.refId)" class="d-flex justify-content-end action-button">
            <Button
              class="mr-2"
              variant="outline-primary"
              size="sm"
              @click="$emit('onOpenChatUser',dataItem)"
            >
              Chat User
            </Button>
            <Button class="ml-2" variant="outline-primary" size="sm" @click="$emit('onClickChangeStatus',dataItem,ORDER_STATUS.CANCEL)">
              Set to Cancel
            </Button>
          </div>
          <div v-if="dataItem.status.refId === ORDER_STATUS.ACTIVE && !dataItem.account.providerCode" class="">
            <Button
              variant="primary"
              size="sm"
              class="mr-2"
              @click="onClickAssignGroup(dataItem)"
            >
              Assign Group
            </Button>
          </div>
          <div v-if="dataItem.status.refId == ORDER_STATUS.WAITING_FOR_FOLLOWUP" class="d-flex justify-content-end action-button ">
            <Button
              class="mr-2"
              variant="outline-primary"
              size="sm"
              :disabled="dataItem.lockedBy !== $cookies.get('username')"
              @click="$emit('onOpenChatUser',dataItem)"
            >
              Chat User
            </Button>
            <Button
              :disabled="dataItem.lockedBy !== $cookies.get('username')"
              variant="primary"
              size="sm"
              class="mr-2"
              @click="onClickAssignGroup(dataItem,ORDER_STATUS.ACTIVE)"
            >
              Assign Group
            </Button>
            <Button
              v-if="['netflix', 'spotify'].includes(dataItem.packageVariant.providerSlug) && dataItem.package.isHost === 1"
              variant="primary"
              :disabled="dataItem.lockedBy !== $cookies.get('username')"
              size="sm"
              @click="$emit('onClickChangeStatus',dataItem,ORDER_STATUS.ACTIVE)"
            >
              Set to Active
            </Button>
            <Button
              v-else
              variant="primary"
              :disabled="dataItem.lockedBy !== $cookies.get('username')"
              size="sm"
              @click="$emit('onClickChangeStatus',dataItem,ORDER_STATUS.REGISTERED)"
            >
              Set to Registered
            </Button>
            <Button class="ml-2" variant="outline-primary" size="sm" :disabled="dataItem.lockedBy !== $cookies.get('username')" @click="$emit('onClickChangeStatus',dataItem,ORDER_STATUS.CANCEL)">
              Set to Cancel
            </Button>
          </div>
          <div v-if="dataItem.status.refId == ORDER_STATUS.PENDING" class="d-flex justify-content-end action-button ">
            <Button
              class="mr-2"
              variant="outline-primary"
              size="sm"
              @click="$emit('onOpenChatUser',dataItem)"
            >
              Chat User
            </Button>
            <Button class="mr-2" variant="outline-primary" size="sm" @click="$emit('onClickChangeStatus',dataItem,ORDER_STATUS.CANCEL)">
              Set to Cancel
            </Button>
            <Button
              v-if="['netflix', 'spotify'].includes(dataItem.packageVariant.providerSlug) && dataItem.package.isHost == 1"
              class="mr-2"
              variant="primary"
              size="sm"
              :disabled="isSpotifyHostNotOneMonth(dataItem)"
              @click="$emit('onClickChangeStatus',dataItem,ORDER_STATUS.ACTIVE)"
            >
              Set to Active
            </Button>
          </div>
          <div v-if="[ORDER_STATUS.WAITING_FOR_FOLLOWUP,ORDER_STATUS.WAITING_FOR_CONFIRMATION].includes(dataItem.status.refId)">
            <Togle name="Active" :value="dataItem.isLocked" :checked="dataItem.isLocked !== 0" label="" @change="onChangeLock" />
          </div>
          <div v-else-if="![ORDER_STATUS.WAITING_FOR_FOLLOWUP,ORDER_STATUS.WAITING_FOR_CONFIRMATION].includes(dataItem.status.refId) && dataItem.isLocked === 1">
            <Togle
              name="Active"
              :value="dataItem.isLocked"
              :checked="dataItem.isLocked !== 0"
              label=""
              @change="onChangeLock"
            />
          </div>
        </Column>
      </Row>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
import {
  Row,
  Column
} from 'components/grid'
import Labels from 'components/label'
import Dropdown from 'components/dropdown'
import moment from 'moment'
import { toRupiah } from 'helper/utils/currency'
import { phoneNumberDisplay } from 'helper/utils/phoneNumber'
import { ORDER_STATUS, REMINDER_STATUS } from 'order/constant/referential.js'
import { MODAL_TYPE } from 'order/stores/order-list.js'
import { getReminderStatusFromDate } from 'order/utils/index.js'
import { Togle } from 'components/input'
import IconEdit from 'shared/components/icon/edit.vue'
import Button from 'components/button'
import Kebab from 'components/icon/kebab-vertical.vue'
import { allowedUser } from 'constant/allowed-user'
import AccountCredentials from '../account-credentials.vue'

export default {
  name: 'OrderItem',
  components: {
    Row,
    Column,
    Labels,
    Button,
    Togle,
    Dropdown,
    IconEdit,
    AccountCredentials,
    Kebab
  },
  props: {
    dataItem: {
      type: Object,
      default: () => {}
    }
  },
  data: () => ({
    moment,
    ORDER_STATUS,
    REMINDER_STATUS,
    orderIsLocked: false,
    unlockedTime: '',

    refundByProvider: {
      'disney-hotstar': '49.500',
      'apple-one': '158.450',
      'apple-one-premier': '254.450',
      'apple-tv': '78.450',
      'apple-music': '67.250',
      'netflix-tv': '129.500',
      netflix: '138.750',
      'spotify-5-member': '57774',
      'spotify-3-member': '57183'
    },
    refundProviders: ['spotify', 'netflix', 'disney-hotstar', 'apple-one', 'apple-one-premier', 'apple-tv', 'apple-music'],
    MODAL_TYPE
  }),
  computed: {
    menuDropdown () {
      const menu = this.MENUS.map((el) => {
        if (el.validator === 'user') {
          return {
            ...el,
            isActive: el.allowedUser.includes(this.$cookies.get('username'))
          }
        } else {
          return {
            ...el,
            isActive: el.allowedStatus.includes(this.dataItem.status.refId)
          }
        }
      })
      return menu
    },
    linkPayment () {
      const type = this.dataItem.packageVariant.providerTypeRef.refId
      const orderUid = this.dataItem.uid
      const customerUid = this.dataItem.customerUid
      return `http://seakun.id/payment?type=${type}&order_uid=${orderUid}&customer_uid=${customerUid}`
    },
    linkConfirmPayment () {
      const provider = this.dataItem.packageVariant.providerSlug
      const url = this.dataItem.redirectUrl
      const confirmUrl = url.replace('/payment', '/manual-upload-payment-slip')
      return confirmUrl + `&provider=${provider}`
    },
    notes () {
      if (this.dataItem.notes && this.dataItem.notes.length > 120) {
        return this.dataItem.notes.slice(0, 120) + '...'
      } else {
        return this.dataItem.notes
      }
    },
    ...mapGetters({
      activeUser: 'order/getActiveUser'
    }),
    providerSlug () {
      return this.dataItem.packageVariant.providerSlug
    }

  },
  methods: {
    ...mapActions({
      fetchLockOrder: 'order/fetchSetLockData',
      fetchUnlockOrder: 'order/fetchSetUnLockData',
      onClickModalEditReminder: 'order/onClickModalEditReminder',
      onClickModalEditContact: 'order/onClickModalEditContact',
      onClickModalUpdateStatus: 'order/onClickModalUpdateStatus',
      onClickEditVariant: 'order/onClickEditVariant'
    }),
    isSpotifyHostNotOneMonth (order) {
      return order.duration !== 1 && order.packageVariant.providerSlug === 'spotify' && order.package.isHost === 1
    },
    onClickCopyEmailSubject (order) {
      const subject = `Follow Up Layanan Seakun (Patungan ${order.packageVariant.providerName || ''}) ${order.orderNumber ? `- ${order.orderNumber}` : ''} ${order.name ? `- ${order.name}` : ''} ${order.customer.name ? `- ${order.customer.name}` : ''} ${order.phoneNumber ? `- ${order.phoneNumber}` : ''}`
      this.clickCopyHandler(subject)
    },
    onChangeLock (value) {
      if (value) {
        this.fetchLockOrder(this.dataItem.uid)
      } else {
        this.unlockedTime = moment().unix()
        this.fetchUnlockOrder({ uid: this.dataItem.uid, time: this.unlockedTime })
      }
    },
    onClickItem () {
      this.$emit('onClickItem', this.dataItem.uid)
    },
    onClickAssignGroup (dataItem, statusOrder) {
      this.$emit('onClickAssignGroup', dataItem, statusOrder)
    },
    labelPaymentCycle (cycle) {
      if (cycle > 1) {
        return 'Extends'
      }
      return 'New'
    },
    getClassFromReminderStatus (reminderStatus) {
      switch (reminderStatus) {
        case REMINDER_STATUS.REMINDER_ONE:
          return 'warning'
        case REMINDER_STATUS.REMINDER_TWO:
          return 'danger-light'
        case REMINDER_STATUS.EXPIRED:
          return 'danger'
        default:
          return 'white'
      }
    },
    onClickOptionDropdownMenu (item) {
      if (item.name === 'editReminder') {
        this.onClickModalEditReminder(this.dataItem)
      } else if (item.name === 'editContact') {
        this.onClickModalEditContact(this.dataItem)
      } else if (item.name === 'generateWaLink') {
        this.generateWaLink()
      } else if (item.name === 'updateStatus') {
        this.onClickModalUpdateStatus(this.dataItem)
      } else if (item.name === 'editVariant') {
        this.onClickEditVariant(this.dataItem)
      }
    },
    generateWaLink () {
      const phone = this.dataItem.phoneNumber
      const template = this.dataItem.notificationTemplate.whatsappTemplate.split('\n').map(line => encodeURIComponent(line)).join('%0A')
      const link = `https://api.whatsapp.com/send?phone=${phone}&text=${template}`
      this.clickCopyHandler(link)
    },
    clickCopyHandler (value) {
      this.$emit('clickCopyHandler', value)
    },
    refundAmount (provider) {
      if (provider === 'spotify') {
        const totalMember = this.dataItem.account.totalMember
        if (totalMember > 3) {
          return this.refundByProvider['spotify-5-member']
        } else {
          return this.refundByProvider['spotify-3-member']
        }
      } else if (provider === 'netflix') {
        const isNetflixTv = this.dataItem.package.attributeName === 'is_tv'
        return isNetflixTv ? this.refundByProvider['netflix-tv'] : this.refundByProvider.netflix
      } else {
        return this.refundByProvider[provider]
      }
    },
    toNominal (text) {
      if (text && typeof text === 'number') {
        return text.toFixed(0)
          .toString()
          .replace('.', ',')
          .replace(/\\,00$/, '')
          .replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')
      } else {
        return '0'
      }
    },
    clickCopyFund (value) {
      const { payment } = value.account
      const getDataHostPhoneNumber = value.phoneNumber
      const getDataHostEmail = value.email
      const text = `${value.account.providerCode} | ${this.refundAmount(value.packageVariant.providerSlug)} | ${payment.paymentCustomerBank.value} | ${payment.paymentCustomerName} | ${payment.paymentCustomerAccount} | ${getDataHostPhoneNumber || ''} | ${getDataHostEmail || ''}`
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(
          () => {
            this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
          },
          err => console.error(err)
        )
      } else {
        this.fallbackCopyText(text)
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
    toRupiah,
    phoneNumberDisplay,
    getReminderStatusFromDate
  }

}
</script>

<style lang="scss" scoped>
.item {
  width: 100%;
  min-height: 50px;
  background: #FFFFFF;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  border-radius: 5px;
  margin: 20px 10px 5px 10px;
  border-radius: 20px;
  position: relative;

  &-locked-by-me {
    border: 2px solid #417465;
    box-sizing: border-box;
    box-shadow: 3px 5px 10px rgba(134, 208, 193, 0.8);
  }

  &-locked{
    width: 100%;
    height: 100%;
    position: absolute;
    border-radius: 20px;
    background: rgba(71, 71, 71, 0.25);
    left: -11px;
    top: -24px;
    z-index: 4;

  }
  &-header {
    color: #000000;
    padding: 16px 32px;
    background: rgba(229, 229, 229, 0.15);
  }
  .circle {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
    background: #D9D9D9;
    margin: 0 8px;

  }
  &-header {
    .order-date{
      color: #A0A3BD;
      font-size: 16px;
    }
    .order-id {
      font-size: 14px;
      color: #474747;
      letter-spacing: 0.15em;
    }
    .order-status{
      color: #8DCABE;
      font-size: 16px;
      font-weight: bold;
    }
    .label-green {
      background-color: green !important;
      color: white !important;
    }
  }

  &-body {
    padding: 16px 32px;

    span {
      font-weight: bold;
      font-size: 12px;
      letter-spacing: 0.15em;
      color: #A0A3BD;
      margin-bottom: 18px;
    }
    .customer-name{
      font-weight: bold;
      font-size: 20px;
      color: #2D2D2D;
      margin-bottom: 4px;
    }
    p{
      padding: 0;
      margin: 0;
    }

    .package-price{
      color: #66738F;
      font-size: 16px;
      font-weight: normal;
    }

    .total-price{
      color: #2D2D2D;
      font-weight: bold;
      font-size: 20px;
    }

    .order-detail-container{
      margin-top: 12px ;
    }

    .notes{
      color: #66738F;
      font-size: 16px;
      font-weight: normal;
      font-style: italic;
    }

    .edit-notes {
      color: #86D0C1;
      cursor: pointer;
    }

    img.provider{
      max-width: 64px;
      max-height: 64px;
      background-size: contain;
      margin-right: 20px;
    }
  }

  &-footer {
    border-top: solid 1px #EDEDF6;
    color: #000000;
    padding: 12px 32px;

    .action-button {
      margin: 0px 12px;
    }
  }
}
.break-words {
  word-break: break-word !important;
}

</style>
