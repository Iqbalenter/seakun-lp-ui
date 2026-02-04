import path from 'path'

module.exports = function UserModule (moduleOptions) {
  this.extendRoutes((routes) => {
    routes.unshift(
      {
        name: 'Push Notification',
        path: '/broadcast/push-notif',
        component: path.resolve(__dirname, 'pages/push-notif/index.vue')
      },
      {
        name: 'Twitter',
        path: '/broadcast/twitter',
        component: path.resolve(__dirname, 'pages/twitter/index.vue')
      }
    )
  })
  // we can't register stores through Nuxt modules so we have to make a plugin
  // this.addPlugin(path.resolve(__dirname, 'plugins/add-stores.js'))
}
