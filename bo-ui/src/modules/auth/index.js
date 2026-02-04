import path from 'path'

module.exports = function ProductCatalogModule (moduleOptions) {
  this.extendRoutes((routes) => {
    routes.unshift(
      {
        name: 'auth',
        path: '/auth/signin',
        component: path.resolve(__dirname, 'pages/login.vue')
      }
    )
  })
  // we can't register stores through Nuxt modules so we have to make a plugin
  // this.addPlugin(path.resolve(__dirname, 'plugins/add-stores.js'))
}
