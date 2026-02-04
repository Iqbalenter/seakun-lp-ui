<template>
  <!-- Main Sidebar Container -->
  <aside class="main-sidebar sidebar-dark-primary elevation-4">
    <!-- Brand Logo -->
    <div class="d-flex justify-content-center align-items-center mt-2">
      <img
        :src="logo"
        alt="Seakun Logo"
        class="brand-image img-circle"
        style="width: 15%"
      >
      <h4 class="brand-text font-weight-light text-light">
        Seakun.id
      </h4>
    </div>

    <!-- Sidebar -->
    <div class="sidebar stickey hide-scroll-bar">
      <!-- Sidebar user panel (optional) -->

      <!-- Sidebar Menu -->
      <nav class="mt-2">
        <ul
          class="nav nav-pills nav-sidebar flex-column"
          data-widget="treeview"
          role="menu"
          data-accordion="false"
        >
          <!-- Add icons to the links using the .nav-icon class
               with font-awesome or any other icon font library -->
          <ChildSidebar
            name="User"
            :chid="routeAuth.menus"
            :icon="routeAuth.icon"
            :is-open="routeAuth.isOpen"
            :has-sub-menu="false"
            @onClickMenu="onClickMenuAuth"
          />
          <ChildSidebar
            name="Customer"
            :chid="routeCustomer.menus"
            :icon="routeCustomer.icon"
            :is-open="routeCustomer.isOpen"
            :has-sub-menu="false"
            @onClickMenu="onClickMenuCustomer"
          />
          <ChildSidebar
            name="Chat"
            :chid="routeChat.menus"
            :icon="routeChat.icon"
            :is-open="routeChat.isOpen"
            :has-sub-menu="false"
            @onClickMenu="onClickMenuChat"
          />
          <ChildSidebar
            name="Broadcast"
            :chid="routeBroadcast.menus"
            :icon="routeBroadcast.icon"
            :is-open="routeBroadcast.isOpen"
            :has-sub-menu="false"
            @onClickMenu="onClickMenuBroadcast"
          />
          <ChildSidebar
            name="Report Digital"
            :chid="routeReport.menus"
            :icon="routeReport.icon"
            :is-open="routeReport.isOpen"
            :has-sub-menu="true"
            @onClickSubMenu="onClickSubMenuReport"
            @onClickMenu="onClickMenuReport"
          />
          <ChildSidebar
            name="Digital"
            :chid="routeDigital.menus"
            :icon="routeDigital.icon"
            :is-open="routeDigital.isOpen"
            :has-sub-menu="true"
            @onClickSubMenu="onClickSubMenuDigital"
            @onClickMenu="onClickMenuDigital"
          />
          <ChildSidebar
            name="Non Digital"
            :chid="routeNonDigital.menus"
            :icon="routeNonDigital.icon"
            :is-open="routeNonDigital.isOpen"
            :has-sub-menu="true"
            @onClickSubMenu="onClickSubMenuNonDigital"
            @onClickMenu="onClickMenuNonDigital"
          />
          <ChildSidebar
            name="Blog"
            :chid="routeBlog.menus"
            :icon="routeBlog.icon"
            :is-open="routeBlog.isOpen"
            :has-sub-menu="false"
            @onClickMenu="onClickMenuBlog"
          />
          <ChildSidebar
            name="Flash Sale"
            :icon="routeFlashSale.icon"
            :has-sub-menu="false"
            :show-chevron="false"
            @onClickMenu="onClickMenuFlashSale"
          />
          <ChildSidebar
            name="Web Management"
            :chid="routeWebManagement.menus"
            :icon="routeWebManagement.icon"
            :is-open="routeWebManagement.isOpen"
            :has-sub-menu="false"
            @onClickMenu="onClickMenuWebManagement"
          />
        </ul>
      </nav>
      <!-- /.sidebar-menu -->
    </div>
    <!-- /.sidebar -->
  </aside>
</template>

<script>
import seakunLogo from 'images/logo/seakun-logo-white.png'
import { mapGetters, mapActions, mapMutations } from 'vuex'
import ChatServices from '../../../modules/chat/services/index'
import ChildSidebar from './childSidebar'

export default {
  components: {
    ChildSidebar
  },
  data () {
    return {
      logo: seakunLogo,
      chatService: null,
      isLoadingGetListProvider: false,
      unreadInterval: null,
      routeAuth: {
        icon: ['far', 'user-circle'],
        isOpen: false,
        menus: [
          {
            name: 'User',
            path: '/user',
            icon: ['far', 'user-circle']
          }
        ]
      },
      routeCustomer: {
        icon: ['far', 'address-card'],
        isOpen: false,
        menus: [
          {
            name: 'Customer',
            path: '/customer',
            icon: ['far', 'address-card']
          }
        ]
      },
      routeChat: {
        icon: ['far', 'comment'],
        isOpen: false,
        menus: [
          {
            name: 'Search',
            path: '/chat/search-chat',
            icon: ['far', 'comment']
          },
          {
            name: 'All Chat',
            path: '/chat',
            icon: ['far', 'comment']
          },
          {
            name: 'Locked Only',
            path: '/chat/locked-only',
            icon: ['far', 'comment']
          },
          {
            name: 'Locked By Me',
            path: '/chat/locked-by-me',
            icon: ['far', 'comment']
          },
          {
            name: 'Unread Only',
            path: '/chat/unread-only',
            icon: ['far', 'comment']
          },
          {
            name: 'Template',
            path: '/chat/template',
            icon: ['far', 'comment']
          }
        ]
      },
      routeBroadcast: {
        icon: ['fa', 'bullhorn'],
        isOpen: false,
        menus: [
          {
            name: 'Push Notif',
            path: '/broadcast/push-notif',
            icon: ['fa', 'bullhorn']
          },
          {
            name: 'Twitter',
            path: '/broadcast/twitter',
            icon: ['fa', 'bullhorn']
          }
        ]
      },
      routeReport: {
        icon: ['fas', 'book'],
        isOpen: false,
        menus: [
          {
            name: 'Report Analyst',
            path: '/report-analyst',
            icon: ['fas', 'chart-pie'],
            isOpen: false,
            subChilds: [
              {
                name: 'Report Analyst',
                path: '/report-analyst'
              }
            ]
          },
          {
            name: 'Report Deposit',
            path: '/deposit',
            icon: ['fas', 'book'],
            isOpen: false,
            subChilds: [
              {
                name: 'Report Deposit',
                path: '/deposit'
              }
            ]
          }
        ]
      },
      routeDigital: {
        icon: ['fas', 'laptop'],
        isOpen: true,
        menus: [
          {
            name: 'Master',
            path: '/master',
            icon: ['far', 'folder-open'],
            isOpen: false,
            subChilds: [
              {
                name: 'Package',
                path: '/master/packages',
                icon: ['far', 'folder-open']
              },
              {
                name: 'Provider',
                path: '/master/provider'
              },
              {
                name: 'Group',
                path: '/master/account'
              },
              {
                name: 'Email',
                path: '/master/email'
              },
              {
                name: 'Voucher',
                path: '/master/voucher'
              },
              {
                name: 'Referral',
                path: '/master/referral'
              },
              {
                name: 'Payment',
                path: '/master/payment'
              }
            ]
          },
          {
            name: 'Order',
            path: '/order',
            icon: ['fas', 'bars'],
            isOpen: false,
            subChilds: [
              {
                name: 'Order',
                path: '/order'
              }
            ]
          },
          {
            name: 'New Reminder',
            path: '/new-reminder',
            icon: ['fab', 'whatsapp'],
            isOpen: false,
            subChilds: [
              {
                name: 'Reminder',
                path: '/new-reminder'
              }
            ]
          },
          // {
          //   name: 'Old Reminder',
          //   path: '/reminder',
          //   icon: ['fab', 'whatsapp'],
          //   isOpen: false,
          //   subChilds: []
          // },
          {
            name: 'Template',
            path: '/template',
            icon: ['fas', 'file-alt'],
            isOpen: false,
            subChilds: [
              {
                name: 'Template',
                path: '/template'
              }
            ]
          }
        ]
      },
      routeNonDigital: {
        icon: ['fas', 'shopping-bag'],
        isOpen: true,
        menus: [
          {
            name: 'Sekeranjang',
            path: '/nonDigital/sekeranjang',
            icon: ['fas', 'shopping-cart'],
            isOpen: false,
            subChilds: [
              {
                name: 'Product',
                path: '/sekeranjang/product'
              },
              {
                name: 'Order',
                path: '/sekeranjang/order'
              }
            ]
          },
          {
            name: 'Merchandise',
            path: '/nonDigital/merchandise',
            icon: ['fas', 'shopping-cart'],
            isOpen: false,
            subChilds: [
              {
                name: 'Product',
                path: '/merchandise/product'
              },
              {
                name: 'Order',
                path: '/merchandise/order'
              }
            ]
          }
        ]
      },
      routeBlog: {
        icon: ['fa', 'rss-square'],
        isOpen: false,
        menus: [
          {
            name: 'Blog',
            path: '/blog',
            icon: ['fa', 'rss-square']
          }
        ]
      },
      routeFlashSale: {
        icon: ['fas', 'bolt'],
        isOpen: false,
        menus: [
          {
            name: 'Flash Sale',
            path: '/flash-sale/maintenance'
          }
        ]
      },
      routeWebManagement: {
        icon: ['fa', 'cog'],
        isOpen: false,
        menus: [
          {
            name: 'Maintenance',
            path: '/web-management/maintenance'
          },
          {
            name: 'Portfolio',
            path: '/web-management/portfolio'
          },
          {
            name: 'Testimonies',
            path: '/web-management/testimonies'
          },
          {
            name: 'Banner',
            path: '/web-management/banner-management'
          },
          {
            name: 'Contact',
            path: '/web-management/seakun-contact'
          },
          {
            name: 'Server Health',
            path: '/web-management/server-health'
          }
        ]
      },
      paramsGetProviderList: {
        limit: 60,
        page: 1
      }
    }
  },
  computed: {
    ...mapGetters({
      providerData: 'Provider/getProvider',
      unreadCount: 'chat/getUnreadCount'
    })
  },
  watch: {
    '$route.path' (newPath) {
      this.checkPath(newPath)
    }
  },
  created () {
    this.chatService = new ChatServices(this)
  },
  mounted () {
    this.init()
    this.getUnreadCount()
    this.unreadInterval = setInterval(() => {
      this.getUnreadCount()
    }, 60000)
  },
  beforeDestroy () {
    if (this.unreadInterval) {
      clearInterval(this.unreadInterval)
      this.unreadInterval = null
    }
  },
  methods: {
    ...mapMutations({
      setUnreadCount: 'chat/SET_UNREAD_COUNT'
    }),
    ...mapActions({
      getProviderList: 'Provider/getProvider'
    }),
    async checkPath (path) {
      const chatPath = ['/chat', '/unread-only', '/locked-only', '/search-chat']
      if (chatPath.includes(path)) {
        await this.getUnreadCount()
      }
    },
    async getUnreadCount () {
      try {
        const getUnreadRes = await this.chatService.getUnreadCount()
        const { data } = getUnreadRes.data

        this.setUnreadCount(data)
      } catch (error) {
        console.error('error in get unread count:', error)
      }
    },
    async init () {
      await this.getProviderList()
    },
    onClickMenuAuth () {
      this.routeAuth.isOpen = !this.routeAuth.isOpen
    },
    onClickMenuCustomer () {
      this.routeCustomer.isOpen = !this.routeCustomer.isOpen
    },
    onClickMenuBlog () {
      this.routeBlog.isOpen = !this.routeBlog.isOpen
    },
    onClickMenuWebManagement () {
      this.routeWebManagement.isOpen = !this.routeWebManagement.isOpen
    },
    onClickMenuChat () {
      this.routeChat.isOpen = !this.routeChat.isOpen
    },
    onClickMenuBroadcast () {
      this.routeBroadcast.isOpen = !this.routeBroadcast.isOpen
    },
    onClickMenuReport () {
      this.routeReport.isOpen = !this.routeReport.isOpen
    },
    onClickSubMenuReport (id) {
      this.routeReport.menus[id].isOpen = !this.routeReport.menus[id].isOpen
    },
    onClickMenuDigital () {
      this.routeDigital.isOpen = !this.routeDigital.isOpen
    },
    onClickSubMenuDigital (id) {
      this.routeDigital.menus[id].isOpen = !this.routeDigital.menus[id].isOpen
    },
    onClickMenuNonDigital () {
      this.routeNonDigital.isOpen = !this.routeNonDigital.isOpen
    },
    onClickSubMenuNonDigital (id) {
      this.routeNonDigital.menus[id].isOpen =
        !this.routeNonDigital.menus[id].isOpen
    },
    onClickMenuFlashSale () {
      this.$router.push('/flash-sale')
    }
  }
}
</script>

<style>
.hide-scroll-bar::-webkit-scrollbar {
  display: none;
}
.hide-scroll-bar {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}
.stickey {
  margin-top: 10px;
  position: sticky !important;
  top: 0;
  z-index: 1000;
  max-height: 90vh;
  overflow-y: auto;
  overscroll-behavior-y: contain;
}
</style>
