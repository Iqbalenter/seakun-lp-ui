import path from 'path'

module.exports = function WebModule () {
  this.extendRoutes((routes) => {
    routes.unshift(
      {
        name: 'maintenance',
        path: '/web-management/maintenance',
        component: path.resolve(__dirname, 'pages/maintenance.vue')
      },
      {
        name: 'portfolio',
        path: '/web-management/portfolio',
        component: path.resolve(__dirname, 'pages/portfolio.vue')
      },
      {
        name: 'testimonies',
        path: '/web-management/testimonies',
        component: path.resolve(__dirname, 'pages/testimonies.vue')
      },
      {
        name: 'banner-management',
        path: '/web-management/banner-management',
        component: path.resolve(__dirname, 'pages/banner-management.vue')
      },
      {
        name: 'seakun-contact',
        path: '/web-management/seakun-contact',
        component: path.resolve(__dirname, 'pages/seakun-contact.vue')
      },
      {
        name: 'server-health',
        path: '/web-management/server-health',
        component: path.resolve(__dirname, 'pages/server-health.vue')
      }
    )
  })
  // we can't register stores through Nuxt modules so we have to make a plugin
  // this.addPlugin(path.resolve(__dirname, 'plugins/add-stores.js'))
}
