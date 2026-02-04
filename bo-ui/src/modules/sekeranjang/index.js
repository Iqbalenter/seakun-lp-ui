import path from 'path'
module.exports = function SekeranjangModule () {
  this.extendRoutes((routes) => {
    routes.unshift({
      name: 'sekeranjang-product',
      path: '/sekeranjang/product',
      component: path.resolve(__dirname, 'pages/product/list.vue')
    },
    {
      name: 'sekeranjang-product-detail',
      path: '/sekeranjang/product/detail/:id',
      component: path.resolve(__dirname, 'pages/product/detail.vue')
    },
    {
      name: 'sekeranjang-product-create',
      path: '/sekeranjang/product/create',
      component: path.resolve(__dirname, 'pages/product/create.vue')
    },
    {
      name: 'sekeranjang-order',
      path: '/sekeranjang/order',
      component: path.resolve(__dirname, 'pages/order/list.vue')
    },
    {
      name: 'sekeranjang-order-detail',
      path: '/sekeranjang/order/:id',
      component: path.resolve(__dirname, 'pages/order/detail.vue')
    }
    )
  })
  // we can't register stores through Nuxt modules so we have to make a plugin
  this.addPlugin(path.resolve('src/shared/plugins/add-stores.js'))
}
