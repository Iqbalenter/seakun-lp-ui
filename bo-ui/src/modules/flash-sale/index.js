import path from 'path'

module.exports = function flashSaleModule () {
  this.extendRoutes((routes) => {
    routes.unshift(
      {
        name: 'flashSale',
        path: '/flash-sale',
        component: path.resolve(__dirname, 'pages/list.vue')
      },
      {
        name: 'flashSaleForm',
        path: '/flash-sale/form',
        component: path.resolve(__dirname, 'pages/form.vue')
      },
      {
        name: 'productList',
        path: '/flash-sale/product-list',
        component: path.resolve(__dirname, 'pages/product-list.vue')
      },
      {
        name: 'transactionList',
        path: '/flash-sale/product-list/transaction-list',
        component: path.resolve(__dirname, 'pages/transaction-list.vue')
      }

    )
  })
}
