import path from 'path'

module.exports = function UserModule (moduleOptions) {
  this.extendRoutes((routes) => {
    routes.unshift(
      {
        name: 'Reminder Provider',
        path: '/new-reminder',
        component: path.resolve(__dirname, 'pages/new-reminder/list.vue')
      }
    )
  })
  // we can't register stores through Nuxt modules so we have to make a plugin
  // this.addPlugin(path.resolve('src/shared/plugins/add-stores.js'))
}
