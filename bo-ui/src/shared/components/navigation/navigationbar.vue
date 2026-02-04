<template>
  <nav class="main-header navbar navbar-expand navbar-white navbar-light">
    <!-- Left navbar links -->
    <ul class="navbar-nav">
      <li class="nav-item" @click="clickPushMenu">
        <a class="nav-link" role="button">
          <font-awesome-icon icon="bars" />
        </a>
      </li>
      <li class="nav-item d-none d-sm-inline-block">
        <nuxt-link v-if="isShowGroupBtn" to="/master/account" class="nav-link">
          Group
        </nuxt-link>
      </li>
      <li class="nav-item d-none d-sm-inline-block">
        <nuxt-link to="/order" class="nav-link">
          Order
        </nuxt-link>
      </li>
    </ul>
    <!-- Right navbar links -->
    <div class="ml-auto">
      <Button v-if="isShowChatConfigBtn" variant="outline-primary" class="font-weight-bolder bg-success" @click="onClickChatConfig">
        Chat Config
      </Button>
      <!-- <Button variant="outline-primary" class="font-weight-bolder bg-success" @click="onClickGenerateWaLink()">
        Generate Wa Link
      </Button> -->
      <Button variant="outline-primary" class="font-weight-bolder bg-success" @click="onClickOpenActivity()">
        My Activity
      </Button>
      <Button variant="primary" :is-loading="isLoading" @click="logoutPage()">
        Logout
      </Button>
    </div>

    <ModalWaLink :show-modal="isShowModalWaLink" @onClose="onCloseModalWaLink" />
    <ModalActivityTracker :show-modal="isShowModalActivityTracker" @onClose="onCloseModalActivityTracker" />
  </nav>
</template>

<script>
import Button from 'components/button'
import ModalWaLink from 'components/modal/modal-wa-link'
import ModalActivityTracker from 'components/modal/modal-activity-tracker'
import { mapActions, mapGetters } from 'vuex'
import { restrictedAdmins } from 'constant/allowed-user'

export default {
  name: 'NavigationBar',
  components: {
    Button,
    ModalWaLink,
    ModalActivityTracker
  },
  props: {
    isLoading: Boolean
  },
  data () {
    return {
      restrictedAdmins,
      isShowModalWaLink: false,
      isShowModalActivityTracker: false
    }
  },
  computed: {
    ...mapGetters({
      getIsShowChatConfig: 'chatWidget/getIsShowChatConfig'
    }),
    isShowChatConfigBtn () {
      const path = this.$route.path
      return path.includes('order') || false
    },
    isShowGroupBtn () {
      const username = this.$cookies.get('username')
      return !this.restrictedAdmins.includes(username)
    }
  },
  methods: {
    ...mapActions({
      setIsShowChatConfig: 'chatWidget/setIsShowChatConfig'
    }),
    clickPushMenu () {
      this.$emit('onClickPushMenu')
    },
    logoutPage () {
      this.$emit('onClickLogoutPage')
    },
    onClickGenerateWaLink () {
      this.setIsShowChatConfig(false)
      this.isShowModalWaLink = !this.isShowModalWaLink
    },
    onClickOpenActivity () {
      this.isShowModalActivityTracker = !this.isShowModalActivityTracker
    },
    onCloseModalWaLink () {
      this.isShowModalWaLink = false
    },
    onCloseModalActivityTracker () {
      this.isShowModalActivityTracker = false
    },
    onClickChatConfig () {
      this.isShowModalWaLink = false
      const currentConfig = this.getIsShowChatConfig
      this.setIsShowChatConfig(!currentConfig)
    }
  }

}
</script>

<style>

</style>
