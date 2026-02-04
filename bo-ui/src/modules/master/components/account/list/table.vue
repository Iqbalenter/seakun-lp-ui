<template>
  <div>
    <template v-if="isShowWelcomeCard">
      <AccountItemWelcome />
    </template>
    <div v-else>
      <Row v-if="isLoadingAccountList">
        <AccountItemLoading />
        <AccountItemLoading />
        <AccountItemLoading />
        <AccountItemLoading />
      </Row>
      <template v-else>
        <Row>
          <template v-if="accountList.list.length > 0">
            <AccountItem
              v-for="(account,index) in accountList.list"
              :key="index"
              :data-item="account"
              @showNotes="showNotes"
              @onClickAccountItem="onClickAccountItem"
              @onClickEditMemberOrder="onClickEditMemberOrder"
              @onClickRemoveMemberOrder="onClickRemoveMemberOrder"
              @onClickAddMember="onClickAddMember"
              @onClickPushNotifCredential="onClickPushNotifCredential"
              @onClickEditProfile="onClickEditProfile"
              @onClickEmail="(uid)=>$emit('onClickEmail',uid)"
              @refresh="$emit('refresh')"
              @onClickHistory="onClickHistory"
              @onClickFetchAllHistory="onClickFetchAllHistory"
              @clickMigrate="onClickMigrate"
            />
          </template>
          <template v-else>
            <AccountItemEmpty />
          </template>
        </Row>
        <Row>
          <Column v-if="accountList.list && accountList.list.length > 0" class="mt-3">
            <Pagination
              :page="pagination.currentPage"
              :length="pagination.numOfPages"
              @click="onClickPagination"
            />
          </Column>
        </Row>
      </template>
    </div>
  </div>
</template>

<script>
import moment from 'moment'
import {
  Row,
  Column
} from 'components/grid/'
import Pagination from 'components/pagination'
import AccountItem from './list-item'
import AccountItemLoading from './list-item-loading'
import AccountItemEmpty from './list-item-empty'
import AccountItemWelcome from './list-item-welcome'

export default {
  name: 'TableCustomer',
  components: {
    Row,
    Column,
    Pagination,
    AccountItem,
    AccountItemLoading,
    AccountItemEmpty,
    AccountItemWelcome

  },
  props: {
    accountList: {
      type: Object,
      default: () => ({
        list: [],
        pagination: {}
      })
    },
    pagination: {
      type: Object,
      default: () => ({

      })
    },
    isLoadingAccountList: {
      type: Boolean,
      default: true
    },
    isShowWelcomeCard: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    moment
  }),
  methods: {
    showNotes (notes) {
      this.$emit('showNotes', notes)
    },
    onClickPagination (page) {
      this.$emit('clickPagination', page)
    },
    onClickAccountItem (uid) {
      this.$emit('onClickAccountItem', uid)
    },
    onClickEditMemberOrder (params) {
      this.$emit('onClickEditMemberOrder', params)
    },
    onClickRemoveMemberOrder (member) {
      this.$emit('onClickRemoveMemberOrder', member)
    },
    onClickAddMember (account) {
      this.$emit('onClickAddMember', account)
    },
    onClickPushNotifCredential (account) {
      this.$emit('onClickPushNotifCredential', account)
    },
    onClickEditProfile (account) {
      this.$emit('onClickEditProfile', account)
    },
    onClickHistory (account) {
      this.$emit('onClickHistory', account)
    },
    onClickFetchAllHistory (data) {
      this.$emit('onClickFetchAllHistory', data)
    },
    onClickMigrate (data) {
      this.$emit('onClickMigrate', data)
    }
    // toRupiah
  }

}
</script>

<style lang="scss" scoped>
  .card-header{
     background-color: #EDEDF6;
    color: #000000
  }
</style>
