<template>
  <div class="item">
    <div class="item-header">
      <Row class="align-items-center">
        <Column class="col-sm-6 d-flex align-items-center">
          <div
            class="d-flex align-items-center cursor-pointer pointer"
            @click="$emit('onClickAccountItem', dataItem.uid)"
          >
            <div class="pr-2 pt-1 pb-1">
              Group : {{ dataItem.providerCode }}
            </div>
            <div
              v-if="dataItem.status.value === 'Active'"
              class="ml-4 rounded-pill btn-primary pl-3 pr-3 pt-1 pb-1"
            >
              {{ dataItem.status.value }}
            </div>
            <div
              v-else-if="dataItem.status.value === 'Inactive'"
              class="ml-4 rounded-pill btn-danger pl-3 pr-3 pt-1 pb-1"
            >
              {{ dataItem.status.value }}
            </div>
            <div v-else class="ml-4 rounded-pill btn-warning pl-3 pr-3 pt-1 pb-1">
              {{ dataItem.status.value }}
            </div>
            <div
              v-if="isHostExist"
              class="ml-2 rounded-pill btn-dark pl-3 pr-3 pt-1 pb-1"
            >
              Host
            </div>
            <div v-else class="ml-2 rounded-pill btn-light pl-3 pr-3 pt-1 pb-1">
              All Reguler
            </div>
          </div>
        </Column>
        <Column class="col-sm-6 d-flex align-items-center justify-content-end">
          <div v-if="packageDetail" class="ml-4 rounded-pill btn-primary pl-3 pr-3 pt-1 pb-1 mr-3">
            {{ packageDetail.name }}
          </div>
          <ChipsPaymentStatus
            v-if="dataItem.status.value === 'Active'"
            :account-payment-status-ref-id="dataItem.payment.status.refId"
          />
          <div>Start: {{ moment.unix(dataItem.startAt).format("DD MMMM YYYY") }}</div>
          <Dropdown
            class="ml-4"
            :dropdown-data="menuDropdown"
            @onClickOption="onClickOptionDropdownMenu"
          >
            <template #label>
              <Kebab style="width: 5px" />
            </template>
          </Dropdown>
        </Column>
      </Row>
    </div>
    <div class="item-body">
      <Row>
        <Column class="col-sm-3">
          <span>Info Group</span>
          <div class="d-flex align-items-center">
            <p class="text-lg text-bold mb-1">
              {{ dataItem.accountGroup[0].group }} - {{ dataItem.providerName }}
            </p>
            <span class="cursor--pointer mb-1 ml-2" @click="clickCopyGroupInfo(dataItem)">
              <IconCopy color="#52af9c" />
            </span>
          </div>
          <p v-if="dataItem.disney && dataItem.disney.phoneNumber">
            {{ dataItem.disney.phoneNumber }}
          </p>
          <div
            v-if="isShowEmailCredentials"
            class="d-flex align-items-center text-primary"
          >
            <p
              style="margin: 0; padding: 0; cursor: pointer"
              @click="$emit('onClickEmail', dataItem.email.uid)"
            >
              {{ dataItem.email.email }}
            </p>
            <span
              class="cursor--pointer mb-1 ml-2"
              @click="clickCopy(dataItem.email.email)"
            >
              <IconCopy color="#52af9c" />
            </span>
          </div>
          <div v-if="isShowPasswordCredentials" class="d-flex align-items-center">
            <p style="margin: 0; padding: 0">
              Pass Account
            </p>
            <span class="cursor--pointer m-0 ml-2" @click="clickCopy(dataItem.password)">
              <IconCopy color="#52af9c" />
            </span>
          </div>
          <div v-if="isShowEmailPassword" class="d-flex align-items-center">
            <p style="margin: 0; padding: 0">
              Pass Email
            </p>
            <span
              class="cursor--pointer m-0 ml-2"
              @click="clickCopy(dataItem.email.password)"
            >
              <IconCopy color="#52af9c" />
            </span>
          </div>
          <div
            v-if="isShowEmailCredentials"
            role="button"
            class="text-primary"
            @click="clickCopy(`${dataItem.email.email}\n${dataItem.password}`)"
          >
            Copy login info
          </div>
          <div class="notes d-flex align-items-center mt-2">
            <p class="mb-0 break-words">
              notes: {{ notes }}
              <span
                v-if="dataItem.notes && dataItem.notes.length > 75"
                role="button"
                class="text-primary font-style-normal"
                @click="$emit('showNotes', dataItem.notes)"
              >Show more</span>
            </p>
          </div>
        </Column>
        <Column class="col-sm-4">
          <div class="d-flex align-items-center justify-content-between">
            <div class="d-flxe align-items-center">
              <span class="">Member
              </span>
              <span
                class="cursor--pointer m-0 ml-2"
                @click="clickCopyMember(dataItem, dataItem.accountGroup)"
              >
                <IconCopy color="#52af9c" />
              </span>
            </div>

            <div class="d-flex align-items-center">
              <div v-if="packageDetail" class="member__limit mr-3">
                Limit : {{ packageDetail.memberLimit }}
              </div>
              <button :disabled="!hasMember" class="select-member-btn" @click="onClickSelectIcon">
                <img
                  :src="require('images/icon/select-icon.svg')"
                  class="select-icon"
                  alt="select-icon"
                >
              </button>
            </div>
          </div>
          <ol class="member-list">
            <template>
              <CheckBox
                v-if="showCheckbox"
                :value="isSelectedAllMember(dataItem.accountGroup)"
                :true-value="1"
                :false-value="0"
                class="mr-3 mt-1"
                label="Select All"
                @input="onSelectAllMember"
              />
              <div v-for="(accountMember, index) in dataItem.accountGroup" :key="index" class="d-flex align-items-start">
                <div v-if="showCheckbox" class=" checkbox-item">
                  <CheckBox
                    v-if=" accountMember.name !== '-'"
                    :value="isSelectedMember(accountMember.uid) ? 1 : 0"
                    :true-value="1"
                    :false-value="0"
                    @input="onSelectMembers(accountMember)"
                  />
                </div>

                <li class="w-100">
                  <div class="d-flex justify-content-between mt-1 align-items-center" style="justify-content: space-between;">
                    <div class="flexgrow-grow-1">
                      <div>
                        {{ accountMember.name }}
                        <span
                          v-if="
                            isHasProfileEmail && accountMember.profileEmail !== '-'
                          "
                          style="color: #5a5a5a"
                        >| {{ accountMember.profileEmail }}</span>
                        <span
                          v-else-if="
                            accountMember.profileName && accountMember.profileName !== '-'
                          "
                          style="color: #5a5a5a"
                        >| {{ accountMember.profileName }}</span>
                        <span v-if="accountMember.isHost === 1" class="text-dark">
                          (Host)</span>
                        <span
                          v-if="accountMember.attributeName == 'is_tv'"
                          class="font-weight-bold text-danger"
                        >
                          (TV)</span>
                        <IconHistory size="18" @click="onClickHistory(accountMember)" />
                      </div>
                      <div v-if="accountMember.name !== '-'" class="member-info">
                        <span
                          role="button"
                          class="text-primary"
                          @click="clickCopy(accountMember.customerEmail)"
                        >{{ accountMember.customerEmail }}</span>
                        |
                        <span
                          role="button"
                          class="text-primary"
                          @click="clickCopy(accountMember.customerPhone)"
                        >{{ accountMember.customerPhone }}</span>
                      </div>
                      <div v-if="accountMember.name !== '-'" class="member-info">
                        <nuxt-link
                          target="_blank"
                          :to="`/order?search=${accountMember.orderNumber}`"
                          class="text-primary"
                        >
                          {{ accountMember.orderNumber }}
                        </nuxt-link>
                        | {{ accountMember.orderStatus }}
                        <span v-if="accountMember.orderStatus === 'Pending' && expiredLabel(accountMember)" class="member-info expired__label">
                          {{ expiredLabel(accountMember) }}
                        </span>
                      </div>
                    </div>
                    <div class="d-flex ml-3">
                      <div v-if="!accountMember.orderUid" class="d-flex ">
                        <IconDelete v-if="isAllowedUser && accountMember.isHost === 0" color="red" class="mr-1 cursor--pointer" @onClick="onClickRemoveSlot(accountMember)" />
                        <div
                          class="member-group-edit"
                          @click="onClickEditMemberOrder(accountMember, dataItem)"
                        >
                          <IconPlus color="white" />
                        </div>
                      </div>

                      <div
                        v-if="accountMember.orderUid"
                        class="member-group-delete remove__member--border"
                        @click="$emit('onClickRemoveMemberOrder', accountMember)"
                      >
                        <div class="remove__member" />
                      </div>
                    </div>
                  </div>
                </li>
              </div>
            </template>
          </ol>
        </Column>
        <Column class="col-sm-2">
          <span>Holder</span>
          <p v-if="dataItem.payment.paymentAdmin">
            Seakun - {{ dataItem.payment.seakunBankAccountName }}
          </p>
          <p
            v-else-if="
              !dataItem.payment.paymentAdmin && dataItem.payment.paymentCustomerName
            "
          >
            {{ dataItem.payment.paymentCustomerName }}
          </p>
          <p v-else>
            -
          </p>
          <span>Payment</span>
          <p>
            <template v-if="dataItem.payment.paymentType.refId">
              {{ dataItem.payment.bankDetail.value }}
              <span
                v-if="dataItem.payment.seakunBankCardType"
                class="text-black font-weight-normal"
                style="font-size: 16px"
              >- {{ dataItem.payment.seakunBankCardType }}</span>
              ({{ dataItem.payment.seakunBankAccountNumber }})
            </template>
            <template v-else>
              {{ dataItem.payment.paymentCustomerBank.value }} -
              {{ dataItem.payment.paymentCustomerAccount }}
            </template>
          </p>
          <span>payment Date</span>
          <p>
            {{ moment.unix(dataItem.paymentAt).format("YYYY-MM-DD") }}
          </p>
        </Column>
        <Column class="col-sm-3">
          <div>
            <AccountCredentials
              :provider-slug="dataItem.providerSlug"
              :group-data="dataItem"
              :password="dataItem.password"
            />
          </div>
          <span>Account Provider Price</span>
          <p class="font-weight-bold color-green">
            {{ toRupiah(parseInt(dataItem.payment.accountPrice)) }}
          </p>
          <p
            v-if="
              refundProviders.includes(dataItem.providerSlug) &&
                dataItem.payment.paymentCustomerAccount
            "
            class="font-weight-bold color-green pointer"
            @click="clickCopyFund(dataItem)"
          >
            Copy Fund
          </p>
          <p
            v-if="dataItem.providerSlug === 'spotify'"
            class="font-weight-bold color-green pointer mt-2"
            @click="$emit('onClickEditProfile', dataItem)"
          >
            Edit Profiles
          </p>

          <Button
            v-if="dataItem.accountGroup.length < dataItem.providerLimit"
            type="button"
            variant="primary"
            class="mt-2"
            @click="$emit('onClickAddMember', dataItem)"
          >
            Add Member
          </Button>
        </Column>
      </Row>
    </div>

    <ModalPinConfirmation
      title="Remove Slot"
      :is-show="modalRemoveSlotConfig.isShow"
      :data="modalRemoveSlotConfig.data"
      :is-loading="modalRemoveSlotConfig.isLoading"
      @onClose="modalRemoveSlotConfig.isShow = false"
      @onConfirmation="removeSlot"
    />
  </div>
</template>

<script>
import { Row, Column } from 'components/grid/'
import moment from 'moment'
import { toRupiah } from 'helper/utils/currency'
import Button from 'components/button'
import IconDelete from 'shared/components/icon/delete.vue'
import IconPlus from 'shared/components/icon/plus.vue'
import IconCopy from 'shared/components/icon/copy.vue'
import Dropdown from 'components/dropdown'
import Kebab from 'components/icon/kebab-vertical.vue'
import { allowedUser } from 'shared/constant/allowed-user'
import { ModalPinConfirmation } from 'components/modal'
import IconHistory from 'components/icon/history.vue'
import CheckBox from 'shared/components/input/check-box.vue'
import MasterService from '../../../services'
import ChipsPaymentStatus from './chips-payment-status.vue'
import AccountCredentials from './account-credentials.vue'

export default {
  name: 'CustomerItem',
  components: {
    Row,
    Dropdown,
    Kebab,
    Column,
    ChipsPaymentStatus,
    Button,
    IconDelete,
    IconPlus,
    AccountCredentials,
    IconCopy,
    ModalPinConfirmation,
    IconHistory,
    CheckBox
  },
  props: {
    dataItem: {
      type: Object,
      default: () => ({})
    }
  },
  data: () => ({
    moment,
    showMoreMember: false,
    toRupiah,
    allowedUser,
    MasterService,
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
    refundProviders: [
      'netflix',
      'disney-hotstar',
      'apple-one',
      'apple-one-premier',
      'apple-tv',
      'apple-music',
      'spotify'
    ],
    MENUS: [
      {
        name: 'sendPushNotif',
        label: 'Send Notification',
        validator: 'status',
        isActive: true
      },
      {
        name: 'migrate',
        label: 'Migrate',
        validator: 'migrate',
        isActive: true
      },
      {
        name: 'history',
        label: 'History',
        isActive: true
      }
    ],
    modalRemoveSlotConfig: {
      isShow: false,
      isLoading: false,
      data: null
    },
    showCheckbox: false,
    selectedMembers: []
  }),
  computed: {
    menuDropdown () {
      const menu = this.MENUS.map((el) => {
        if (['migrate', 'status'].includes(el.validator)) {
          return {
            ...el,
            isActive: this.selectedMembers.length > 0
          }
        }
        return {
          ...el,
          isActive: this.dataItem.accountGroup.some(item => item.orderUid !== null)
        }
      })
      return menu
    },
    isHasProfileEmail () {
      const { dataItem } = this
      return ['youtube', 'microsoft-365', 'apple-music', 'apple-tv', 'apple-one', 'apple-one-premier'].includes(dataItem.providerSlug)
    },
    isHostExist () {
      return this.dataItem.accountGroup.some(el => el.isHost === 1)
    },
    notes () {
      if (this.dataItem.notes && this.dataItem.notes.length > 75) {
        return this.dataItem.notes.slice(0, 75) + '...'
      } else {
        return this.dataItem.notes
      }
    },
    isDisneyProvider () {
      const { providerSlug } = this.dataItem
      return providerSlug === 'disney-hotstar'
    },
    isShowEmailCredentials () {
      const { dataItem, isDisneyProvider } = this
      if (dataItem) {
        return dataItem.email && dataItem.email.email && !isDisneyProvider
      }
      return false
    },
    isShowPasswordCredentials () {
      const { dataItem, isDisneyProvider } = this
      if (dataItem) {
        return dataItem.password && !isDisneyProvider
      }
      return false
    },
    isShowEmailPassword () {
      const { dataItem, isDisneyProvider } = this
      if (dataItem) {
        return dataItem.email && dataItem.email.password && !isDisneyProvider
      }
      return false
    },
    isAllowedUser () {
      const email = this.$cookies.get('username')
      return email && this.allowedUser.includes(email)
    },
    packageDetail () {
      return this.dataItem.package || null
    },
    hasMember () {
      const filterMember = this.dataItem?.accountGroup?.filter(member => typeof member.name === 'string' && member.name.trim() !== '' && member.name.trim() !== '-')
      return filterMember?.length > 0 || false
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
  },
  methods: {
    onClickOptionDropdownMenu (item) {
      if (['sendPushNotif', 'migrate'].includes(item.name)) {
        const data = {
          order: this.dataItem,
          selectedMembers: this.selectedMembers,
          isHostExist: this.isHostExist
        }
        item.name === 'migrate'
          ? this.$emit('clickMigrate', data)
          : this.$emit('onClickPushNotifCredential', data)
      }

      if (item.name === 'history') {
        const filteredMembers = this.dataItem.accountGroup.filter(item => item.orderNumber && item.orderNumber !== '' && item.orderNumber !== '-')
        this.$emit('onClickFetchAllHistory', filteredMembers)
      }
    },
    onClickPushNotifCredential (data) {
      this.$emit('onClickPushNotifCredential', data)
    },
    refundAmount (provider) {
      if (provider === 'spotify') {
        const totalMember = this.dataItem.totalMember
        if (totalMember > 3) {
          return this.refundByProvider['spotify-5-member']
        } else {
          return this.refundByProvider['spotify-3-member']
        }
      } else if (provider === 'netflix') {
        const userHost = this.dataItem.accountGroup.find(member => member.isHost === 1)
        const isNetflixTv = userHost && userHost.attributeName === 'is_tv'
        return isNetflixTv
          ? this.refundByProvider['netflix-tv']
          : this.refundByProvider.netflix
      } else {
        return this.refundByProvider[provider]
      }
    },
    toNominal (text) {
      if (text && typeof text === 'number') {
        return text
          .toFixed(0)
          .toString()
          .replace('.', ',')
          .replace(/\\,00$/, '')
          .replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.')
      } else {
        return '0'
      }
    },
    replaceProviderSlug (slug) {
      if (slug === 'amazon-prime') {
        return 'primeVideo'
      } else {
        return slug
      }
    },
    onClickEditMemberOrder (account, dataItem) {
      const { accountUid, uid, isHost } = account
      const { providerSlug, providerUid } = dataItem
      const groupProviderUid = account[this.replaceProviderSlug(providerSlug)]?.uid || ''
      const payload = {
        accountUid,
        accountGroupUid: uid,
        isHost,
        providerSlug,
        providerUid,
        groupProviderUid
      }
      payload[this.dataItem.providerSlug] = groupProviderUid
      this.$emit('onClickEditMemberOrder', payload)
    },
    clickCopyGroupInfo (account) {
      const { providerSlug } = account
      let text
      if (providerSlug === 'medium') {
        text = `${account.accountGroup[0].group} - ${account.providerName}\n${account.email.email}`
      } else if (providerSlug === 'disney-hotstar') {
        text = `${account.accountGroup[0].group} - ${account.providerName}\n${account.disney.phoneNumber}`
      } else {
        text = `${account.accountGroup[0].group} - ${account.providerName}\n${account.email.email}\n${account.password}`
      }

      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(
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
        this.fallbackCopyText(text)
      }
    },
    clickCopyMember (account, members) {
      let text = members
        .map((member) => {
          const {
            name,
            customerEmail,
            profileEmail,
            customerPhone,
            profileName,
            orderStatus
          } = member
          if (name === '-') {
            return null
          } else if (!['Active', 'Pending'].includes(orderStatus)) {
            return null
          } else if (['zoom', 'disney-hotstar'].includes(account.providerSlug)) {
            return `${name} ${member.isHost === 1 ? '(Host)' : ''}\n${customerPhone}`
          } else if (['duolingo', 'spotify'].includes(account.providerSlug)) {
            return `${
              profileName && profileName !== '-' ? `${profileName}` : `${name}`
            } ${member.isHost === 1 ? '(Host)' : ''} \n${customerPhone}`
          } else {
            return `${name} ${member.isHost === 1 ? '(Host)' : ''}\n${
              profileEmail && profileEmail !== '-'
                ? `${profileEmail}`
                : `${customerEmail}`
            } | ${customerPhone}`
          }
        })
        .filter(text => text !== null)
        .join('\n')

      text = 'Member:\n' + text

      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(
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
        this.fallbackCopyText(text)
      }
    },
    clickCopy (value) {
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
    clickCopyFund (value) {
      const { payment } = value
      const getDataHostPhoneNumber = value.accountGroup.find(el => el.isHost === 1)
        ?.customerPhone
      const getDataHostEmail = value.accountGroup.find(el => el.isHost === 1)
        ?.customerEmail
      const hostOrderPrice = value.accountGroup.find(el => el.isHost === 1)
        ?.orderPrice || 0
      const text = `${value.providerCode} | ${this.toNominal(this.dataItem.payment.accountPrice - hostOrderPrice - 750 + this.dataItem.payment.discount)} | ${
        payment.paymentCustomerBank.value
      } | ${payment.paymentCustomerName} | ${payment.paymentCustomerAccount} | ${
        getDataHostPhoneNumber || ''
      } | ${getDataHostEmail || ''}`
      // const text = `${value.providerCode} | ${this.refundAmount(value.providerSlug)} | ${
      //   payment.paymentCustomerBank.value
      // } | ${payment.paymentCustomerName} | ${payment.paymentCustomerAccount} | ${
      //   getDataHostPhoneNumber || ''
      // } | ${getDataHostEmail || ''}`
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(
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
    onClickRemoveSlot (data) {
      const { accountUid, uid } = data
      const slotData = {
        accountGroupUid: accountUid,
        slotUid: uid
      }
      this.modalRemoveSlotConfig.isShow = true
      this.modalRemoveSlotConfig.data = slotData
    },
    async removeSlot (payload) {
      try {
        this.modalRemoveSlotConfig.isLoading = true
        const removeRes = await this.MasterService.removeSlotInAccountGroup(payload)
        if (removeRes.status === 200) {
          this.$notifier.showMessage({ content: 'Slot is Removed', color: 'bg-success', title: 'Success' })
          this.$emit('refresh')
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error({ error })
      } finally {
        this.modalRemoveSlotConfig.isLoading = false
        this.modalRemoveSlotConfig.isShow = false
      }
    },
    onClickHistory (member) {
      this.$emit('onClickHistory', member)
    },
    expiredLabel (data) {
      const orderExpiredAt = data?.orderExpiredAt

      if (orderExpiredAt) {
        const now = this.moment().utcOffset(7).startOf('day')
        const expiredDate = this.moment.unix(orderExpiredAt).utcOffset(7).startOf('day')

        const diffDays = now.diff(expiredDate, 'days')

        if (diffDays > 0) {
          return `H+${diffDays}`
        }
      }

      return null
    },
    onClickSelectIcon () {
      if (this.showCheckbox) {
        this.selectedMembers = []
      }
      this.showCheckbox = !this.showCheckbox
    },
    onSelectMembers (member) {
      const isExisting = this.selectedMembers.some(item => item.uid === member.uid)

      if (isExisting) {
        this.selectedMembers = this.selectedMembers.filter(item => item.uid !== member.uid)
      } else {
        this.selectedMembers.push(member)
      }
    },
    isSelectedMember (uid) {
      return this.selectedMembers.some(item => item.uid === uid)
    },
    onSelectAllMember (isChecked) {
      if (isChecked === 0) {
        this.selectedMembers = []
        return
      }

      const filterMember = this.dataItem.accountGroup.filter(member => typeof member.name === 'string' && member.name.trim() !== '' && member.name.trim() !== '-')
      if (filterMember.length > 0) {
        this.selectedMembers = [...filterMember]
      }
    },
    isSelectedAllMember (data) {
      const filterMember = data?.filter(member => typeof member.name === 'string' && member.name.trim() !== '' && member.name.trim() !== '-')
      const isAll = (filterMember?.length === this.selectedMembers.length) && this.selectedMembers.length !== 0
      return isAll ? 1 : 0
    }

  }
}
</script>

<style lang="scss" scoped>
.item {
  width: 100%;
  min-height: 50px;
  background: #ffffff;
  box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25);
  border-radius: 5px;
  margin: 20px 10px 5px 10px;
  &-header {
    background-color: #ededf6;
    color: #000000;
    padding: 12px 32px;
  }
  &-body {
    padding: 12px 32px;
    span {
      font-weight: bold;
      font-size: 14px;
      color: #c1c1c1;
      margin-bottom: 18px;
    }
  }
}

.member-group-edit {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background-color: #86d0c1;
  width: 20px;
  height: 20px;
  color: white;
  cursor: pointer;
  border-radius: 5px;
}
.member-group-delete {
  display: inline-block;
  width: 20px;
  color: #ff4136;
  cursor: pointer;
}
.member-list {
  padding: 0;
}
.member-info {
  font-size: 13px;
  font-weight: 600;
  color: #afaeae;
}

.notes {
  color: #66738f;
  font-size: 16px;
  font-weight: normal;
  font-style: italic;
}

.break-words {
  word-break: break-word !important;
}
.font-style-normal {
  font-style: normal;
}

.cursor--pointer {
  cursor: pointer;
}
.remove__member--border{
  border: 1px solid red;
  border-radius: 100%;
  height: 18px;
  width: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.remove__member{
  width: 10px;
  height: 2px;
  background-color: red;
}
.package__name{
  font-size: 16px;
  font-weight: 500;

}
.member__limit{
   font-weight: bold;
    font-size: 14px;
    color: #c1c1c1;
    margin-left: 4px;
}
.expired__label{
  color: #ffff !important;
  background-color: #ff4136;
  padding: 3px 6px;
  border-radius: 4px;
  font-size: 12px !important;

}
.select-icon{
  width: 18px;
  height: 18px;
}
.checkbox-item{
  width: 16px;
  height: 16px;
  margin-top: 6px;
  margin-right: 24px;
}
.select-member-btn{
  background: none;
  border: none;
}
.select-member-btn:disabled{
  cursor: not-allowed !important;
}
</style>
