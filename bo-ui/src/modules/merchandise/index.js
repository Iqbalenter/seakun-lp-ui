import path from 'path'
module.exports = function MasterModule () {
  this.extendRoutes((routes) => {
    routes.unshift(
      {
        name: 'merchandise-order',
        path: '/merchandise/order',
        component: path.resolve(__dirname, 'pages/order/list.vue')
      },
      {
        name: 'merchandise-product',
        path: '/merchandise/product',
        component: path.resolve(__dirname, 'pages/product/list.vue')
      },
      {
        name: 'merchandise-product-details',
        path: '/merchandise/product/:id',
        component: path.resolve(__dirname, 'pages/product/details.vue')
      }
    )
  })
  // we can't register stores through Nuxt modules so we have to make a plugin
  // this.addPlugin(path.resolve(__dirname, 'plugins/add-stores.js'))
}
