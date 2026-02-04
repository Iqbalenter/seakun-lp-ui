import path from 'path'

module.exports = function UserModule (moduleOptions) {
  this.extendRoutes((routes) => {
    routes.unshift(
      {
        name: 'Template Provider',
        path: '/template',
        component: path.resolve(__dirname, 'pages/template/list.vue')
      }
    )
  })
  // we can't register stores through Nuxt modules so we have to make a plugin
  // this.addPlugin(path.resolve(__dirname, 'plugins/add-stores.js'))
}
