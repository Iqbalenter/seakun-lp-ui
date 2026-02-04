<template>
  <Modal :is-show="show" size="modal-xl" title="Account Migration" @onClose="onClose">
    <div>
      <div class="grid-cols-2">
        <div class="member-details">
          <div class="list__wrapper">
            <p class="text-title">
              Selected Members
              <span v-if="!isHostExist" class="ml-2 rounded-pill btn-light pl-3 pr-3 pt-1 pb-1 all-reguler-label">
                All Reguler
              </span>
            </p>
            <ul class="member-list">
              <li
                v-for="(member, index) in members"
                :key="index"
                class="member-item"
              >
                <span class="member-index">{{ index + 1 }}</span>
                <span class="member-name">
                  {{ index + 1 }}.  {{ member.name }}
                </span>
                <span v-if="member.isHost === 1" class="member-host">
                  (Host)</span>
                <span
                  v-if="member.attributeName == 'is_tv'"
                  class="text-danger member-name"
                >
                  (TV)</span>
              </li>
            </ul>
          </div>
        </div>
        <div>
          <p class="label-migrate">
            Migrate To
          </p>
          <p>Search Group Number</p>
          <v-select
            v-model="selectedGroup"
            class="mt-2 mb-3 w-100"
            label="group"
            :options="groupList"
            @search="onSearchGroup"
          >
            <template slot="no-options">
              type to search group
            </template>
            <template slot="option" slot-scope="option">
              <div class="d-center">
                {{ option.providerCode }} - {{ option.status.value }} ({{ toRupiah(option.payment.accountPrice) }}) ({{ option.totalMember }} Members)
              </div>
            </template>
            <template slot="selected-option" slot-scope="option">
              <div class="selected d-center">
                {{ option.providerCode }} - {{ option.status.value }} ({{ toRupiah(option.payment.accountPrice) }}) ({{ option.totalMember }} Members)
              </div>
            </template>
            <template #search="{attributes, events}">
              <input
                class="vs__search"
                :required="!selectedGroup"
                v-bind="attributes"
                v-on="events"
              >
            </template>
          </v-select>
          <div v-if="selectedGroup" class="group-card">
            <div class="group-header">
              <div class="d-flex justify-content-between items-center">
                <p class="group-title">
                  {{ selectedGroup.group }} - {{ selectedGroup.providerName }}
                </p>
                <div class="flex-center">
                  <p class="price-label">
                    {{ toRupiah(selectedGroup.payment.accountPrice) }}
                  </p>
                  <p
                    class="status-label"
                    :class="statusClass(selectedGroup.status.value)"
                  >
                    {{ selectedGroup.status.value }}
                  </p>
                </div>
              </div>

              <p v-if="selectedGroup && selectedGroup.email" class="group-email">
                {{ selectedGroup.email.email }}
              </p>
            </div>

            <div class="group-body">
              <p class="text-title">
                Member
              </p>

              <ul class="member-list">
                <li
                  v-for="(member, index) in selectedGroup.accountGroup"
                  :key="index"
                  class="member-item"
                >
                  <span class="member-index">{{ index + 1 }}</span>
                  <span class="member-name">
                    {{ member.name ? member.name : '-' }}
                  </span>
                  <span v-if="member.isHost === 1" class="member-host">
                    (Host)</span>
                  <span
                    v-if="member.attributeName == 'is_tv'"
                    class="text-danger member-name"
                  >
                    (TV)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div class="button-wrapper d-flex  mt-5">
        <Button variant="outline-primary" class="mr-2" @click="onClose">
          Cancel
        </Button>
        <Button variant="primary" :is-loading="isMigrating" @click="onClickMigrate">
          Migrate
        </Button>
      </div>
    </div>
  </Modal>
</template>

<script>

import MasterService from 'master/services'
import Button from 'components/button'
import debounce from 'shared/helper/utils/debounce'
import { toRupiah } from 'helper/utils/currency'

import { Modal } from 'components/modal'
export default {
  components: {
    Modal,
    Button
  },
  props: {
    show: {
      type: Boolean,
      default: false
    },
    dataAccount: {
      type: Object,
      default: () => ({})
    },
    members: {
      type: Array,
      default: () => []
    },
    isHostExist: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      MasterService,
      isFetchingGroup: false,
      isMigrating: false,
      selectedGroup: null,
      groupList: []
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
  },
  methods: {
    toRupiah,
    onSearchGroup (search, loading) {
      if (search.length) {
        this.searchGroup(search, loading)
      }
    },
    searchGroup: debounce(async function (search, loading) {
      try {
        const { providerUid } = this.dataAccount

        loading(true)
        const params = {
          providerUid,
          group: search,
          page: 1,
          limit: 10
        }
        const res = await this.MasterService.getAccount(params)
        const data = res?.data?.data
        if (data && data?.length > 0) {
          this.groupList = data
        }
      } catch (error) {
        console.error(error)
      } finally {
        loading(false)
      }
    }, 350),
    onClose () {
      this.groupList = []
      this.selectedGroup = null
      this.$emit('onClose')
    },
    async onClickMigrate () {
      try {
        this.isMigrating = true
        const originalAccountUid = this.dataAccount.uid
        const destinationAccountUid = this.selectedGroup?.uid
        const memberToMove = this.members.map(item => item.uid)
        if (!destinationAccountUid) {
          this.$notifier.showMessage({ content: 'The target migration group has not been selected.', color: 'bg-danger', title: 'Error' })
        }
        const payload = {
          originalAccountUid,
          destinationAccountUid,
          memberToMove
        }
        const res = await this.MasterService.accountMigration(payload)
        if (res.status === 200) {
          this.$emit('refesh')
          this.$emit('onClose')
          this.$notifier.showMessage({ content: 'Members have been successfully migrated', color: 'bg-success', title: 'Success' })
        }
      } catch (error) {
        const message = error?.response?.data?.message || 'Error Occured, please Try Again Later'
        this.$notifier.showMessage({ content: message, color: 'bg-danger', title: 'Error' })
      } finally {
        this.isMigrating = false
      }
    },
    statusClass (status) {
      switch (status) {
        case 'Active':
          return 'status-active'
        case 'Inactive':
          return 'status-inactive'
        default:
          return 'status-warning'
      }
    }
  }
}
</script>
<style scoped>
.grid-cols-2{
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  min-height: 40vh;
  gap: 20px;
}
.member-name{
  font-size: 16px;
    color: #08a081;
    font-weight: 700;
    text-transform: capitalize;
    list-style: none;
}
.list__wrapper > * + * {
  margin-top: 12px;
}
.button-wrapper{
  display: flex;
  justify-content: end;
}
button{
  width: 200px;
}
.member-details{
  border-right: 1px solid #c1c1c1;
}
.text-title{
  font-size: 16px;
  font-weight: 600;
  color:#c1c1c1 ;
}
.label-migrate{
  font-size: 18px;
  font-weight: 600;
}
.label-group{
    font-size: 20px;
    color: #08a081;
    font-weight: 700
}
.group-card {
  background: #ffffff;
  border-radius: 14px;
  padding: 20px 22px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  max-width: 520px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.group-header {
  border-bottom: 1px solid #eeeeee;
  padding-bottom: 14px;
  margin-bottom: 16px;
}

.group-title {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.group-email {
  font-size: 14px;
  color: #6b7280;
  margin-top: -8px;
}

.group-body {
  margin-top: 10px;
}

.text-title {
  font-size: 15px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 12px;
}

.member-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.member-item {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #f9fafb;
  border-radius: 10px;
  padding: 10px 14px;
  margin-bottom: 8px;
  transition: background 0.2s ease;
}

.member-index {
  background: #6366f1;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.member-name {
  font-size: 14px;
  color: #1f2937;
}

.status-label {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  margin-left: 12px;
  margin-top:-4px;
}

.status-active {
  background-color: #16a34a;
  color: #ffffff;
}

.status-inactive {
  background-color: #dc2626;
  color: #ffffff;
}

.status-warning {
  background-color: #facc15;
  color: #78350f;
}
.price-label {
  font-size: 17px;
  font-weight: 700;
  color: #0f766e;
}
.flex-center{
  display: flex;
  align-items: center;
}
.member-host{
    font-weight: 700;
    list-style: none;
    font-size: 14px;
    color: #6366f1;
}
.all-reguler-label{
    font-weight: 700;
    color: #6366f1;
}

</style>
