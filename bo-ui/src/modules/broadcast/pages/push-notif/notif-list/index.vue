<template>
  <div>
    <p class="title">
      List
    </p>
    <div class="mt-1">
      <section v-if="isFetchingNotifList" class="notif__list__wrapper hide-scrollbar">
        <ShimmerCard v-for="(item, index) in 5" :key="index" />
      </section>
      <section v-else class="notif__list__wrapper hide-scrollbar ">
        <NotifCard v-for="(item,idx) in broadCastData.list" :key="idx" :notif="item" @onClickEdit="onClickEdit" />
      </section>
      <Pagination
        v-if="broadCastData.list.length > 0"
        :page="broadCastData.pagination.currentPage"
        :length="broadCastData.pagination.numOfPages "
        class="pt-4"
        @click="onClickPagination"
      />
    </div>
    <EditNotifModal
      :notif="selectedNotif"
      :is-show="isShowModalEdit"
      @refresh="onRefresh"
      @onClose="isShowModalEdit = !isShowModalEdit"
    />
  </div>
</template>

<script>
import NotificationService from 'broadcast/services'
import Pagination from 'components/pagination'
import ShimmerCard from './shimmer-card.vue'
import NotifCard from './notif-card.vue'
import EditNotifModal from './edit-notif-modal.vue'
export default {
  components: {
    ShimmerCard,
    NotifCard,
    Pagination,
    EditNotifModal
  },
  data () {
    return {
      NotificationService,
      isFetchingNotifList: true,
      broadCastData: {
        list: [],
        pagination: {},
        params: {
          limit: 10,
          page: 1
        }
      },
      selectedNotif: null,
      isShowModalEdit: false
    }
  },
  mounted () {
    this.NotificationService = new NotificationService(this)
    const { limit, page } = this.$route.query
    if (limit && page) {
      this.broadCastData = {
        ...this.broadCastData,
        params: {
          limit, page
        }
      }
    }

    this.getBroadcastList()
  },
  methods: {
    async getBroadcastList () {
      try {
        this.isFetchingNotifList = true
        const { params } = this.broadCastData
        const fetchRes = await this.NotificationService.getBroadcastList(params)
        if (fetchRes.status === 200) {
          const { data, pagination } = fetchRes.data
          this.broadCastData = {
            ...this.broadCastData,
            pagination,
            list: data

          }
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isFetchingNotifList = false
      }
    },
    onClickPagination (item) {
      this.broadCastData = {
        ...this.broadCastData,
        params: {
          limit: 10,
          page: item
        }
      }
      this.updatePagePath(this.broadCastData.params)
    },
    updatePagePath (query) {
      this.$router.push({ path: this.$route.path, query })
      this.getBroadcastList()
    },
    onClickEdit (notifData) {
      this.isShowModalEdit = true
      this.selectedNotif = notifData
    },
    onRefresh () {
      this.isShowModalEdit = false
      this.getBroadcastList()
    }
  }
}

</script>
<style scoped>
*{
  margin: 0;
  padding: 0;
}
.title{
  font-size: 20px;
  font-weight: 500;
}
.notif__list__wrapper{
  height: 350px;
  overflow-y: scroll;
}
.notif__list__wrapper > * + * {
  margin-top: 16px;
}
</style>
