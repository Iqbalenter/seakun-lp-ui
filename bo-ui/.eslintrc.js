module.exports = {
  root: true,
  env: {
    browser: true,
    node: true
  },
  parserOptions: {
    parser: 'babel-eslint'
  },
  extends: [
    '@nuxtjs',
    // 'prettier',
    // 'prettier/vue',
    // 'plugin:prettier/recommended',
    'plugin:nuxt/recommended',
    'plugin:vue/strongly-recommended'
  ],
  globals: {
    ENV: true
  },
  // plugins: ['prettier'],
  // add your custom rules here
  rules: {
    'vue/require-prop-types': ['error'],
    'no-console': ['warn', { allow: ['error'] }],
    'vue/no-unused-components': ['warn', {
      ignoreWhenBindingPresent: true
    }],
    'no-unused-vars': ['warn', { vars: 'all', args: 'after-used', ignoreRestSiblings: false }]

  }
}
