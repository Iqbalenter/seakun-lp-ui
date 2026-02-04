<template>
  <Modal :is-show="showModalMemberList" size="modal-xl" title="Member Group" @onClose="onCloseModalMemberList">
    <div class="modal-body">
      <Row>
        <Column>
          <h4>Active Member</h4>
          <Table>
            <thead>
              <tr>
                <th scope="col">
                  No
                </th>
                <th scope="col">
                  Name
                </th>
                <th scope="col">
                  Start Membership
                </th>
                <th scope="col">
                  Type User
                </th>
                <th scope="col">
                  Action
                </th>
              </tr>
            </thead>
            <template v-if="!fetchDataMember.loading">
              <tbody>
                <tr v-for="(member,index) in fetchDataMember.data" :key="index">
                  <td>
                    {{ index + 1 }}
                  </td>
                  <td>{{ member.name }}</td>
                  <td>{{ moment.unix( member.createdAt).format('YYYY-MM-DD') }}</td>
                  <td>{{ member.isHost == 1 ? `Host` : 'Reguler' }}</td>
                  <td>
                    <Button
                      type="button"
                      variant="primary"
                      @click="$emit('onClickEditMemberOrder',member.uid,member.orderUid)"
                    >
                      <IconEdit color="white" />
                    </Button>
                    <Button
                      v-if="member.orderUid"
                      type="button"
                      variant="danger"
                      @click="$emit('onClickRemoveMemberOrder',member)"
                    >
                      <IconDelete color="black" />
                    </Button>
                  </td>
                </tr>
              </tbody>
            </template>
            <template v-else-if="fetchDataMember.loading">
              <tbody>
                <tr>
                  <td><Shimmer /></td>
                  <td><Shimmer /></td>
                  <td><Shimmer /></td>
                  <td><Shimmer /></td>
                  <td><Shimmer /></td>
                </tr>
                <tr>
                  <td><Shimmer /></td>
                  <td><Shimmer /></td>
                  <td><Shimmer /></td>
                  <td><Shimmer /></td>
                  <td><Shimmer /></td>
                </tr>
                <tr>
                  <td><Shimmer /></td>
                  <td><Shimmer /></td>
                  <td><Shimmer /></td>
                  <td><Shimmer /></td>
                  <td><Shimmer /></td>
                </tr>
              </tbody>
            </template>
          </Table>
        </Column>
      </Row>
      <Row>
        <Column v-if="fetcMemberHistory.data.length > 0">
          <h4>Non-active Member</h4>
          <Table>
            <thead>
              <tr>
                <th scope="col">
                  Order ID
                </th>
                <th scope="col">
                  Name
                </th>
                <th scope="col">
                  Start Membership
                </th>
                <th scope="col">
                  Type User
                </th>
                <!-- <th scope="col">
                  Status
                </th> -->
              </tr>
            </thead>
            <tbody>
              <tr v-for="(memberList,index) in fetcMemberHistory.data" :key="index">
                <td>{{ memberList.orderUid }}</td>
                <td>{{ memberList.name }}</td>
                <td>
                  {{ moment.unix( memberList.createdAt).format('YYYY-MM-DD') }}
                </td>
                <td>{{ memberList.isHost == 1 ? `Host` : 'Reguler' }}</td>
                <!-- <td>{{}}</td> -->
              </tr>
            </tbody>
          </Table>
        </Column>
      </Row>
    </div>
  </Modal>
</template>

<script>
import { Modal } from 'components/modal'
import {
  Row,
  Column
} from 'components/grid/'
import Table from 'components/table'
import Button from 'components/button'
import Shimmer from 'components/shimmer'
import moment from 'moment'
import IconEdit from 'shared/components/icon/edit.vue'
import IconDelete from 'shared/components/icon/delete.vue'

export default {
  name: 'ModalMember',
  components: {
    Modal,
    Row,
    Column,
    Table,
    Button,
    Shimmer,
    IconEdit,
    IconDelete
  },
  props: {
    showModalMemberList: {
      type: Boolean,
      default: false
    },
    fetchDataMember: {
      type: Object,
      default: () => ({
        data: [],
        loading: false
      })
    },
    fetcMemberHistory: {
      type: Object,
      default: () => ({
        data: []
      })
    },
    dataAccount: {
      type: Object,
      default: () => ({
        provider: {}
      })
    }
  },
  data () {
    return ({
      moment
    })
  },
  methods: {
    onCloseModalMemberList () {
      this.$emit('onCloseModalMemberList')
    }
  }
}
</script>

<style>

</style>
