import path from 'path'
module.exports = function ProductCatalogModule (moduleOptions) {
  this.extendRoutes((routes) => {
    routes.unshift({
      name: 'blog-list',
      path: '/blog',
      component: path.resolve(__dirname, 'pages/blog/index.vue')
    },
    {
      name: 'blog-editor',
      path: '/blog/:id/editor',
      component: path.resolve(__dirname, 'pages/blog-editor/index.vue')
    }
    )
  })
  // we can't register stores through Nuxt modules so we have to make a plugin
  // this.addPlugin(path.resolve('src/shared/plugins/add-stores.js'))
}
