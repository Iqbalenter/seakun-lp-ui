import path from 'path'
module.exports = function MasterModule (moduleOptions) {
  this.extendRoutes((routes) => {
    routes.unshift({
      name: 'master-packages',
      path: '/master/packages',
      component: path.resolve(__dirname, 'pages/packages/list.vue')
    },
    {
      name: 'master-packages-create',
      path: '/master/packages/create',
      component: path.resolve(__dirname, 'pages/packages/create.vue')
    },
    {
      name: 'master-provider',
      path: '/master/provider',
      component: path.resolve(__dirname, 'pages/provider/list.vue')
    },
    {
      name: 'account',
      path: '/master/account',
      component: path.resolve(__dirname, 'pages/account/list.vue')
    },
    {
      name: 'account-edit',
      path: '/master/account/:id',
      component: path.resolve(__dirname, 'pages/account/edit.vue')
    },
    {
      name: 'email',
      path: '/master/email',
      component: path.resolve(__dirname, 'pages/email/list.vue')
    },
    {
      name: 'voucher',
      path: '/master/voucher',
      component: path.resolve(__dirname, 'pages/voucher/list.vue')
    },
    {
      name: 'referral',
      path: '/master/referral',
      component: path.resolve(__dirname, 'pages/referral/list.vue')
    },
    {
      name: 'referral-detail',
      path: '/master/referral/:id',
      component: path.resolve(__dirname, 'pages/referral/detail.vue')
    },
    {
      name: 'payment',
      path: '/master/payment',
      component: path.resolve(__dirname, 'pages/payment/list.vue')
    }
    )
  }
  )
  // we can't register stores through Nuxt modules so we have to make a plugin
  // this.addPlugin(path.resolve(__dirname, 'plugins/add-stores.js'))
}
