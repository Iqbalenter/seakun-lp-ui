<template>
  <Modal :is-show="showModalAssignGroup" size="xl" title="Assign Group" @onClose="$emit('onClose')">
    <div class="my-2">
      <SelectOptions
        :data-list="listAvailableGroup"
        :error="error"
        :is-loading="isLoading"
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
    <div>
      <div v-if="requiresProfile">
        <Input
          v-model="profileName"
          class="my-2"
          :error="errorProfileName"
          label="Profile Name "
          name="profileName"
        />
      </div>
      <div v-if="requiresProfile">
        <Input
          v-model="pinProfile"
          class="my-2"
          :error="errorPinProfile"
          label="Pin Profile"
          name="pinProfile"
        />
      </div>
      <!-- <div
        v-if="
          requireProfileName(packageVariant.providerSlug, dataOrder)"
      >
        <Input
          v-model="profileName"
          class="my-2"
          :error="errorProfileName"
          label="Profile Name "
          name="profileName"
        />
        <div v-if="requireProfilePassword(packageVariant.providerSlug, dataOrder)">
          <Input
            v-model="profilePassword"
            class="my-2"
            :error="errorProfilePassword"
            label="Pin Profile"
            name="profilePassword"
          />
        </div>
      </div> -->
      <div class="w-auto">
        <div class="text-primary add-group my-2 float-left w-auto" @click="$emit('onClickAddNewGroup', dataOrder.packageVariant.providerUid)">
          Add New Group
        </div>
      </div>
      <div class="button-chat-user d-flex w-100">
        <Button variant="outline-primary" class="w-100 mr-2" @click="$emit('onClose')">
          Cancel
        </Button>
        <Button variant="primary" class="w-100" @click="onClickAssignGroup">
          Assign Group
        </Button>
      </div>
    </div>
  </Modal>
</template>
<script>
import Button from 'components/button'
import Input from 'components/input/input'
import { Modal } from 'components/modal'
import SelectOptions from 'components/input/select-options'
import { ORDER_STATUS, getOrderStatusLabel } from 'order/constant/referential.js'
export default {
  name: 'ModalChatUser',
  components: {
    Button,
    Input,
    Modal,
    SelectOptions
  },
  props: {
    isLoading: {
      type: Boolean,
      default: true
    },
    showModalAssignGroup: {
      type: Boolean,
      default: false
    },
    dataOrder: {
      type: Object,
      default: () => ({})
    },
    dataAvailableGroup: {
      type: Array,
      default: () => ([])
    },
    packageVariant: {
      type: Object,
      default: () => ({})
    }
  },
  data: () => ({
    ORDER_STATUS,
    orderUid: '',
    dataAccount: '',
    accountUid: '',
    netflixUid: '',
    accountGroupUid: '',
    profileName: null,
    errorProfileName: '',
    pinProfile: null,
    errorPinProfile: '',
    error: {
      isError: false,
      message: 'This field is required'
    },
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
    requiresProfile () {
      const provider = ['netflix']
      return provider?.includes(this.packageVariant.providerSlug)
    }
  },
  methods: {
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
        // if (this.requiresProfile(this.packageVariant.providerSlug)) {
        //   newObj = {
        //     value: `${member.uid} ${member[this.replaceSlug(this.packageVariant.providerSlug)].uid}`,
        //     text: `available ${
        //       member.isHost ? '(Host)' : ''
        //     }`
        //   }
        // } else {
        //   newObj = {
        //     value: member.uid,
        //     text: `available ${member.isHost ? '(Host)' : ''}`
        //   }
        // }
        newObj = {
          value: member.uid,
          text: `available ${member.isHost ? '(Host)' : ''}`
        }
        newList.push(newObj)
      })
      this.memberList = newList
    },
    onClickMemberList (member) {
      this.accountGroupUid = member
    },
    // onClickAssignGroup () {
    //   this.orderUid = this.dataOrder.uid
    //   let paramAssignGroup = {}
    //   if (this.ruqiresAccountGroupName(this.packageVariant.providerSlug)) {
    //     const accountGroupNameUid = this.accountGroupName(this.packageVariant.providerSlug, this.providerUid)
    //     paramAssignGroup = {
    //       orderUid: this.orderUid,
    //       accountUid: this.accountUid,
    //       accountGroupUid: this.accountGroupUid,
    //       ...accountGroupNameUid
    //     }
    //     if (this.requiresProfile(this.packageVariant.providerSlug)) {
    //       paramAssignGroup = {
    //         ...paramAssignGroup,
    //         pin: this.pinProfile,
    //         profileName: this.profileName
    //       }
    //       if (!this.pinProfile) {
    //         this.errorPinProfile = 'this field is required'
    //         this.isValid = false
    //       }
    //       if (!this.profileName) {
    //         this.errorProfileName = 'this field is required'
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
    //   if (!this.accountUid) {
    //     this.error.isError = true
    //     this.isValid = false
    //   }
    //   if (!this.accountGroupUid) {
    //     this.errorMemberList.isError = true
    //     this.isValid = false
    //   }
    //   if (this.isValid) {
    //     paramAssignGroup = {
    //       ...paramAssignGroup,
    //       setActive: false
    //     }
    //     this.$emit('onClickAssignGroup', paramAssignGroup)
    //   }
    // },
    onClickAssignGroup () {
      this.isValid = true
      this.orderUid = this.dataOrder.uid
      const payload = {
        orderNumber: this.dataOrder.orderNumber,
        orderUid: this.orderUid,
        accountUid: this.accountUid,
        accountGroupUid: this.accountGroupUid,
        ...(this.requiresProfile && {
          profileName: this.profileName,
          profilePassword: this.pinProfile
        }),
        setActive: false
      }
      this.$emit('onClickAssignGroup', payload)
    },
    requireProfileName (slug, dataOrder) {
      const paymentCycle = dataOrder?.payment?.paymentCycle

      return paymentCycle === 1 && ['amazon-prime', 'hbo-go', 'netflix', 'crunchyroll'].includes(slug)
    },
    requireProfilePassword (slug, dataOrder) {
      const paymentCycle = dataOrder?.payment?.paymentCycle

      return paymentCycle === 1 && ['amazon-prime', 'hbo-go', 'netflix'].includes(slug)
    },
    // requiresProfile (slug) {
    //   const provider = ['netflix']
    //   if (provider.includes(slug)) {
    //     return true
    //   } else { return false }
    // },
    // ruqiresAccountGroupName (slug) {
    //   const provider = ['netflix', 'crunchyroll', 'amazon-prime']
    //   if (provider.includes(slug)) {
    //     return true
    //   } else { return false }
    // },
    // replaceSlug (slug) {
    //   if (slug === 'amazon-prime') {
    //     return 'primeVideo'
    //   } else { return slug }
    // },
    // accountGroupName (provider, data) {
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
    getOrderStatusLabel
  }
}
</script>

<style lang="scss" scoped>
.add-group {
  cursor: pointer;
}
</style>
