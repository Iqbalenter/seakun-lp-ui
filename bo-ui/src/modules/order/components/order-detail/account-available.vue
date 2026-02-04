<template>
  <div class="p-3 ">
    <Row v-if="availableAccountProvider">
      <Column v-for="(group,index) in getDataAvailableArray" :key="index" class="col-sm-3 mt-4">
        <Card class="h-100 mt-2">
          <template #card-header>
            Group {{ group.data[0].group }}
          </template>
          <template #card-body>
            <ul class="pl-2">
              <li v-for="(account ,i) in group.data" :key="i">
                <template v-if="dataOrderDetail.isHost === 1 ">
                  <div>
                    <template v-if="account.name === null && (dataOrderDetail.isHost === 1 && group.isSelectTableHost )">
                      <span class="font-weight-bold pointer" @click="$emit('onSelectAccount', group, account)">
                        Available
                      </span>
                    </template>
                    <template v-else>
                      <span v-if="account.name !== null" class="cursor-no-drop">
                        {{ account.name }}
                      </span>
                      <span v-else class="cursor-no-drop">
                        -
                      </span>
                    </template>
                  </div>
                </template>
                <template v-else>
                  <div>
                    <template v-if="account.name === null">
                      <span class="font-weight-bold pointer" @click="$emit('onSelectAccount', group,account)">
                        Available
                      </span>
                    </template>
                    <template v-else>
                      <span v-if="account.name !== null" class="cursor-no-drop">
                        {{ account.name }}
                      </span>
                      <span v-else class="cursor-no-drop">
                        -
                      </span>
                    </template>
                  </div>
                </template>
              </li>
            </ul>
          </template>
        </Card>
      </Column>
    </Row>
    <Row>
      <Column class="col-sm-12 d-flex justify-content-center">
        <Pagination
          :page="pagination.currentPage"
          :length="pagination.numOfPages "
          class="mt-4"
        />
      </Column>
    </Row>
  </div>
</template>

<script>
import Card from 'components/card/card'
import Pagination from 'components/pagination'

import {
  Row,
  Column
} from 'components/grid/'

export default {
  name: 'ModalCreat',
  components: {
    Card,
    Row,
    Column,
    Pagination
  },
  props: {
    dataOrderDetail: {
      type: Object,
      default: () => ({})
    },
    showModalCreate: {
      type: Boolean,
      default: false
    },
    availableAccountProvider: {
      type: Object,
      default: () => ({})
    }
  },
  data: () => ({
    name: '',
    suffix: '',
    isActive: false,
    pagination: {
      currentPage: 1,
      numOfPages: 1,
      numOfResults: 1,
      perPages: 10
    }
  }),
  computed: {
    getDataAvailableArray () {
      const { availableAccountProvider } = this
      const arrayAccount = []
      Object.keys(availableAccountProvider.data).map(function (key, index) {
        const isSelectTableHost = availableAccountProvider.data[key].every(value => (value.isHost === 0))
        arrayAccount.push({
          isSelectTableHost,
          data: availableAccountProvider.data[key]
        })
        return arrayAccount
      })
      return arrayAccount
    }
  },
  created () {
  },
  methods: {
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    onSubmitCreateProvider () {
      const {
        name,
        suffix,
        isActive
      } = this
      this.$emit('onSubmitCreateProvider', {
        name,
        suffix,
        isActive: isActive ? 1 : 0
      })
    },
    onClickTes () {
      console.log('asdasd')
    }
  }
}
</script>

<style>

</style>
