import path from 'path'

module.exports = function ProductCatalogModule (moduleOptions) {
  this.extendRoutes((routes) => {
    routes.unshift(
      {
        name: 'chat',
        path: '/chat',
        component: path.resolve(__dirname, 'pages/index.vue')
      },
      {
        name: 'search-chat',
        path: '/chat/search-chat',
        component: path.resolve(__dirname, 'pages/search-chat.vue')
      },
      {
        name: 'locked-only',
        path: '/chat/locked-only',
        component: path.resolve(__dirname, 'pages/locked-only.vue')
      },
      {
        name: 'locked-by-me',
        path: '/chat/locked-by-me',
        component: path.resolve(__dirname, 'pages/locked-by-me.vue')
      },
      {
        name: 'unread-only',
        path: '/chat/unread-only',
        component: path.resolve(__dirname, 'pages/unread-only.vue')
      },
      {
        name: 'template',
        path: '/chat/template',
        component: path.resolve(__dirname, 'pages/template.vue')
      },
      {
        name: 'template-editor',
        path: '/chat/template/editor',
        component: path.resolve(__dirname, 'pages/template-editor.vue')
      }
    )
  })
  // we can't register stores through Nuxt modules so we have to make a plugin
  this.addPlugin(path.resolve('src/shared/plugins/add-stores.js'))
}
