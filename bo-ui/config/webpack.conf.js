require('dotenv').config()

module.exports = (config, options) => {
  config.module.rules.push(
    {
      test: /\.svg$/,
      use: ['@svgr/webpack']
    }
  )

  //   if (process.env.NODE_ENV === 'production') {
  //     if (Array.isArray(config.optimization.minimizer)) {
  //       config.optimization.minimizer.push(new OptimizeCSSAssetsPlugin({}))
  //     }
  //   }
//   return config
}
