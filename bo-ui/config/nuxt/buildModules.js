const buildModules = () => {
  const moduleDef = ['@nuxtjs/eslint-module']
  const moduleProd = [
    '@nuxtjs/style-resources',
    '@nuxtjs/composition-api',
    '@aceforth/nuxt-optimized-images',
    '@nuxtjs/fontawesome'
  ]
  if (process.env.NODE_ENV === 'production') {
    return [...moduleProd]
  } else {
    return [...moduleDef, ...moduleProd]
  }
}

export default buildModules
