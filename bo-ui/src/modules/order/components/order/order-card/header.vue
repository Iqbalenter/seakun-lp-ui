<template>
  <header class="header__wrapper item-header">
    <div v-if="hasFlashSale" class="flash-sale" />
    <section class="d-flex align-items-center">
      <div class="order-date">
        {{ orderDate }}
      </div>
      <div class="circle" />
      <div class="order-id" style="display: flex; align-items: center; gap: 5px;">
        {{ orderDetails.orderNumber }}
        <span role="button" class="text-primary" @click="clickCopyHandler(orderDetails.orderNumber)">
          <font-awesome-icon :icon="['fa', 'clone']" class="nav-icon" />
        </span>
      </div>
      <div class="circle" />
      <div class="order-status">
        {{ orderDetails.status.value }}
      </div>
      <Labels
        v-if="orderDetails.payment"
        class="ml-2"
        :class="{'label-green': paymentCycleDetails.isNew}"
        variant="white"
        :text="paymentCycleDetails.text"
      />
      <div v-if="packageStatus.isUserHost" class=" d-flex align-items-center ml-2">
        <Labels
          variant="warning"
          class="ml-2"
          text="User Host"
        />
      </div>
      <div v-if="packageStatus.isPO" class=" d-flex align-items-center ml-2">
        <Labels
          variant="warning"
          class="ml-2"
          text="Pre-Order"
        />
      </div>
      <div v-if="isPending" class=" d-flex align-items-center ml-2">
        <Labels
          :variant="reminderDetails.style"
          class="ml-2"
          :text="reminderDetails.typeStatus"
        />
      </div>
      <Labels
        v-if="expiredLabel"
        class="ml-2"
        variant="red"
        :text="expiredLabel"
      />
    </section>

    <section class="d-flex justify-content-end align-items-center">
      <div>
        <div class="d-flex justify-content-end">
          <div v-if="[ORDER_STATUS.PENDING, ORDER_STATUS.ACTIVE].includes(orderDetails.status.refId)" class="mr-2">
            Exp : {{ moment.unix(orderDetails.expiredAt).format('DD MMM YYYY HH:mm') }}
          </div>
          <div v-else-if="orderDetails.status.refId === ORDER_STATUS.WAITING_FOR_CONFIRMATION && orderDetails.expiredAt !== null">
            Exp : {{ moment.unix(orderDetails.expiredAt).format('DD MMM YYYY HH:mm') }}
          </div>

          <div class="header__action ml-2" @click="onClickChatWidget">
            <div class="chat__room__btn">
              <p style="padding: 0px; margin: 0px;">
                Chat Widget
              </p>
              <IconBaselineLaunch />
            </div>
          </div>
        </div>

        <!-- Group Info -->
        <div
          v-if="orderDetails.account.uid"
          class="group-info compact mt-1"
          :class="statusClass"
        >
          <span class="group-label">GROUP INFO</span>

          <span class="provider-dot" />

          <nuxt-link
            target="_blank"
            :to="`/master/account?providerUid=${orderDetails.account.providerUid}&group=${orderDetails.account.group}`"
            class="provider-link"
          >
            {{ orderDetails.account.providerCode }}
          </nuxt-link>

          <span class="group-status">
            {{ orderDetails.account.status?.value }}
          </span>

          <span class="meta-inline">
            Price {{ toRupiah(orderDetails.account.payment?.accountPrice, 0) }}
            · Start {{ moment.unix(orderDetails.account?.startAt).format("DD MMM YYYY") }}
          </span>
        </div>
        <!-- Group Info -->
      </div>
      <Dropdown class="ml-4" style="z-index: 30;" :dropdown-data="menuDropdown" @onClickOption="(item)=>$emit('onSelectDropdownMenu',item)">
        <template #label>
          <Kebab style="width: 5px;" />
        </template>
      </Dropdown>
    </section>
  </header>
</template>

<script>
import moment from 'moment'
import { getReminderStatusFromDate } from 'order/utils/index.js'
import { ORDER_STATUS, REMINDER_STATUS } from 'order/constant/referential.js'
import Labels from 'components/label'
import { toRupiah } from 'helper/utils/currency'
import { allowedUser } from 'constant/allowed-user'
import Dropdown from 'components/dropdown'
import Kebab from 'components/icon/kebab-vertical.vue'
import IconBaselineLaunch from 'components/icon/baseline-launch.vue'
import { mapActions, mapGetters, mapMutations } from 'vuex'

export default {
  components: {
    Labels,
    Dropdown,
    Kebab,
    IconBaselineLaunch
  },
  props: {
    orderDetails: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      moment,
      ORDER_STATUS,
      MENUS: [
        {
          name: 'editReminder',
          label: 'Edit Reminder',
          validator: 'status',
          allowedStatus: [ORDER_STATUS.ACTIVE, ORDER_STATUS.PENDING],
          isActive: false
        },
        {
          name: 'editContact',
          label: 'Edit  Credentials',
          validator: 'status',
          allowedStatus: ORDER_STATUS.ALL,
          isActive: true
        },
        {
          name: 'generateWaLink',
          label: 'Generate Wa Link',
          validator: 'status',
          allowedStatus: ORDER_STATUS.ALL,
          isActive: true
        },
        {
          name: 'editVariant',
          label: 'Edit Variant',
          validator: 'variant',
          isActive: true,
          allowedStatus: [ORDER_STATUS.PENDING, ORDER_STATUS.REGISTERED]
        },
        {
          name: 'updateStatus',
          label: 'Update Status',
          validator: 'user',
          allowedUser,
          isActive: false
        }
      ]
    }
  },
  computed: {
    ...mapGetters({
      getChatWidgetConfig: 'chatWidget/getChatWidgetConfig'

    }),
    statusClass () {
      const status = this.orderDetails.account?.status?.value?.toLowerCase()

      if (status === 'active') { return 'is-active' }
      if (status === 'inactive') { return 'is-inactive' }
      return 'is-warning'
    },
    orderDate () {
      const { createdAt } = this.orderDetails
      if (createdAt) {
        return this.moment.unix(createdAt).format('DD MMM YYYY HH:mm')
      }
      return '_'
    },
    paymentCycleDetails () {
      const { paymentCycle } = this.orderDetails.payment
      if (paymentCycle > 1) {
        return {
          text: 'Extends',
          isNew: false
        }
      }
      return {
        text: 'New',
        isNew: true
      }
    },
    packageStatus () {
      const packageDetail = this.orderDetails?.package
      if (packageDetail) {
        const isUserHost = packageDetail.isHost === 1
        const isPO = packageDetail.isPO === 1
        return {
          isUserHost,
          isPO
        }
      }
      return {
        isUserHost: false,
        isPO: false
      }
    },
    isPending () {
      return this.orderDetails.status.refId === this.ORDER_STATUS.PENDING
    },
    reminderDetails () {
      const { expiredAt } = this.orderDetails
      let style = ''
      let typeStatus = ''
      if (expiredAt) {
        typeStatus = this.getReminderStatusFromDate(expiredAt)
        style = this.getClassFromReminderStatus(typeStatus)
      }
      return {
        typeStatus,
        style

      }
    },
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
            isActive: el.allowedStatus.includes(this.orderDetails.status.refId)
          }
        }
      })
      return menu
    },
    expiredLabel () {
      const { expiredAt } = this.orderDetails
      if (expiredAt) {
        const now = moment().utcOffset(7).startOf('day')
        const expiredDate = moment.unix(expiredAt).utcOffset(7).startOf('day')

        const diffDays = now.diff(expiredDate, 'days')

        if (diffDays > 0) {
          return `H+${diffDays}`
        }
      }

      return null
    },
    hasFlashSale () {
      const fs = this?.orderDetails?.flashSale
      if (!fs) { return false }
      if (Object.keys(fs).length === 0) { return false }
      return true
    }
  },
  methods: {
    ...mapActions({
      getCustomerChatRoom: 'chatWidget/getCustomerChatRoom',
      fetchTemplateChat: 'chatWidget/fetchTemplateChat'
    }),
    ...mapMutations({
      SET_ORDER_DETAIL: 'chatWidget/SET_ORDER_DETAIL'
    }),
    toRupiah,
    getReminderStatusFromDate,
    async onClickChatWidget () {
      this.$loadingBar.showLoading()
      this.SET_ORDER_DETAIL(this.orderDetails)
      const uid = this.orderDetails.customer.uid

      if (this.getChatWidgetConfig && this.getChatWidgetConfig?.autoFillTemplate === 1) {
        await this.fetchTemplateChat(this.orderDetails.uid)
      }
      await this.getCustomerChatRoom(uid)
      this.$loadingBar.hideLoading()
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
    clickCopyHandler (value) {
      this.$emit('clickCopyHandler', value)
    }
  }
}
</script>

<style lang="scss" scoped>
.header__wrapper{
    width: 100%;
    display: flex;
    justify-content: space-between;
    position: relative;
    z-index: 20;
}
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
.header__action{
  display: flex;
  align-items: center;
  gap: 12px;
}
.chat__room__btn{
  display: flex;
  align-items: center;
  cursor: pointer;
  color: #08A081;
  font-size: 16px;
  font-weight: 600;
  gap: 4px;
}

.flash-sale {
  background: linear-gradient(
    120deg,
    rgba(255, 215, 0, 0) -20%,
    rgba(255, 215, 0, 0.45) 40%,
    rgba(255, 245, 157, 0.9) 50%,
    rgba(255, 215, 0, 0.45) 60%,
    rgba(255, 215, 0, 0) 110%
  );
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: -10;
  border-top-left-radius: 18px;
  border-top-right-radius: 18px;
}
.group-info.compact {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 10px;
  border-radius: 8px;
  font-size: 13px;
  white-space: nowrap;
}
/*margin: 4px 28px 0px 0px; */
.group-info.is-active {
  background: #f2fcf9;
  border: 1px solid rgba(8, 160, 129, 0.4);
}

.group-info.is-active .group-label,
.group-info.is-active .provider-link,
.group-info.is-active .group-status {
  color: #08a081;
}

.group-info.is-active .provider-dot {
  background-color: #08a081;
}

.group-info.is-active .group-status {
  background-color: rgba(8, 160, 129, 0.15);
}
.group-info.is-inactive {
  background: #fff4f2;
  border: 1px solid rgba(229, 83, 61, 0.4);
}

.group-info.is-inactive .group-label,
.group-info.is-inactive .provider-link,
.group-info.is-inactive .group-status {
  color: #e5533d;
}

.group-info.is-inactive .provider-dot {
  background-color: #e5533d;
}

.group-info.is-inactive .group-status {
  background-color: rgba(229, 83, 61, 0.15);
}
.group-info.is-warning {
  background: #fff9ec;
  border: 1px solid rgba(242, 166, 0, 0.45);
}

.group-info.is-warning .group-label,
.group-info.is-warning .provider-link,
.group-info.is-warning .group-status {
  color: #f2a600;
}

.group-info.is-warning .provider-dot {
  background-color: #f2a600;
}

.group-info.is-warning .group-status {
  background-color: rgba(242, 166, 0, 0.2);
}
.group-label {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.6px;
}

.provider-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.provider-link {
  font-weight: 700;
  text-decoration: none;
}

.provider-link:hover {
  text-decoration: underline;
}

.group-status {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 6px;
  border-radius: 10px;
}

.meta-inline {
  font-size: 12px;
  color: #4a4a4a;
}

</style>
