import { resolve } from 'path'
import buildModules from './config/nuxt/buildModules'
import definePlugin from './config/nuxt/definePlugin'
import webpackBaseConf from './config/webpack.conf'
// import alias from './config/alias'
// import defaultDir from './config/defaultDir'

export default {
  // Global page headers: https://go.nuxtjs.dev/config-head
  srcDir: 'src/',
  ssr: false, // Disable Server Side rendering
  dev: process.env.NODE_ENV !== 'production',
  dir: {
    pages: 'pages',
    components: 'shared/components',
    plugins: 'shared/plugins',
    assets: 'shared/assets',
    layouts: 'shared/layouts',
    middleware: 'shared/middleware',
    static: 'shared/static',
    store: 'shared/store'
  },
  alias: {
    images: resolve(__dirname, 'src/shared/assets/images'),
    style: resolve(__dirname, 'src/shared/assets/style'),
    helper: resolve(__dirname, 'src/shared/helper'),
    analyst: resolve(__dirname, 'src/modules/reportAnalyst'),
    deposit: resolve(__dirname, 'src/modules/reportDeposit'),
    auth: resolve(__dirname, 'src/modules/auth'),
    user: resolve(__dirname, 'src/modules/user'),
    master: resolve(__dirname, 'src/modules/master'),
    customer: resolve(__dirname, 'src/modules/customer'),
    order: resolve(__dirname, 'src/modules/order'),
    chat: resolve(__dirname, 'src/modules/chat'),
    broadcast: resolve(__dirname, 'src/modules/broadcast'),
    sekeranjang: resolve(__dirname, 'src/modules/sekeranjang'),
    merchandise: resolve(__dirname, 'src/modules/merchandise'),
    newReminder: resolve(__dirname, 'src/modules/newReminder'),
    reminder: resolve(__dirname, 'src/modules/reminder'),
    template: resolve(__dirname, 'src/modules/template'),
    blog: resolve(__dirname, 'src/modules/blog'),
    components: resolve(__dirname, 'src/shared/components'),
    constant: resolve(__dirname, 'src/shared/constant'),
    shared: resolve(__dirname, 'src/shared'),
    webManagement: resolve(__dirname, 'src/modules/web-management'),
    flashSale: resolve(__dirname, 'src/modules/flash-sale')
  },
  head: {
    title: 'Seakun | Back Office',
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' }
    ],
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/images/favicon.ico' }],
    script: [
      {
        src: 'https://cdn.jsdelivr.net/npm/jquery@3.5.1/dist/jquery.slim.min.js',
        integrity: 'sha384-DfXdz2htPH0lsSSs5nCTpuj/zy4C+OGpamoFVy38MVBnE+IbbVYUew+OrCXaRkfj',
        crossOrigin: 'anonymous'
      },
      {
        src: 'https://cdn.jsdelivr.net/npm/popper.js@1.16.1/dist/umd/popper.min.js',
        integrity: 'sha384-9/reFTGAW83EW2RDu2S0VKaIzap3H66lZH81PoYlFhbGU+6BZp6G7niu735Sk7lN',
        crossOrigin: 'anonymous'
      },
      {
        src: 'https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/js/bootstrap.min.js',
        integrity: 'sha384-+sLIOodYLS7CIrQpBjl+C7nPvqq+FbNUBDunl/OZv93DB7Ln/533i8e/mZXLi/P+',
        crossOrigin: 'anonymous'
      }
    ]
  },
  buildModules: buildModules(),
  build: {
    plugins: definePlugin(),
    parallel: true,
    cache: true,
    ssr: false,
    splitChunks: {
      layouts: false,
      pages: true,
      commons: true
    },
    transpile: ['vee-validate/dist/rules'],
    extends (config, options) {
      webpackBaseConf(config, options)
    }
  },
  plugins: [
    'shared/plugins/notifier',
    'shared/plugins/loading',
    'shared/plugins/adminSocket',
    { src: 'shared/plugins/editor.js', mode: 'client' },
    { src: 'shared/plugins/api-urls.js', mode: 'client' },
    'shared/plugins/api-urls.js',
    'shared/plugins/activity-tracker.js',
    'shared/plugins/copyPopup'

  ],
  css: [
    './src/shared/assets/styles/style.scss',
    'vue2-datepicker/index.css',
    './src/shared/assets/styles/datepicker.scss',
    './src/shared/assets/styles/font.css'
  ],
  components: false,
  fontawesome: {
    icons: {
      solid: true,
      regular: true,
      brands: true
    }
  },
  optimizedImages: {
    optimizeImages: true
  },
  modules: [
    '@nuxtjs/axios',
    '@nuxtjs/style-resources',
    'cookie-universal-nuxt',
    '~/modules/reportDeposit/index.js',
    '~/modules/reportAnalyst/index.js',
    '~/modules/auth/index.js',
    '~/modules/master/index.js',
    '~/modules/customer/index.js',
    '~/modules/order/index.js',
    '~/modules/user/index.js',
    '~/modules/reminder/index.js',
    '~/modules/newReminder/index.js',
    '~/modules/template/index.js',
    '~/modules/chat/index.js',
    '~/modules/broadcast/index.js',
    '~/modules/sekeranjang/index.js',
    '~/modules/blog/index.js',
    '~/modules/merchandise/index.js',
    '~/modules/web-management/index.js',
    '~/modules/flash-sale/index.js',
    'nuxt-vue-select',
    'nuxt-socket-io'
  ],
  styleResources: {
    scss: ['./src/shared/assets/styles/variables/_variables.scss']
  },
  axios: {},
  storybook: {
    stories: ['~/stories/**/*.stories.js']
  },
  server: {
    port: process.env.PORT || 8081
  },
  env: {
    WEB_BASE_URL: process.env.WEB_BASE_URL,
    ASSETS_URL: process.env.ASSETS_URL,
    // Default API URLs
    API_AUTH_URL: process.env.API_AUTH_URL,
    API_USER_URL: process.env.API_USER_URL,
    API_MASTER_URL: process.env.API_MASTER_URL,
    API_CUSTOMER_URL: process.env.API_CUSTOMER_URL,
    API_ORDER_URL: process.env.API_ORDER_URL,
    API_PAYMENT_URL: process.env.API_PAYMENT_URL,
    API_NOTIFICATION_URL: process.env.API_NOTIFICATION_URL,
    API_MEDIA_URL: process.env.API_MEDIA_URL,
    API_CHAT_URL: process.env.API_CHAT_URL,
    SOCKET_CHAT_URL: process.env.SOCKET_CHAT_URL,
    API_GATEWAY_URL: process.env.API_GATEWAY_URL,
    // Braintech API URLs
    BRAINTECH_API_AUTH_URL: process.env.BRAINTECH_API_AUTH_URL,
    BRAINTECH_API_USER_URL: process.env.BRAINTECH_API_USER_URL,
    BRAINTECH_API_MASTER_URL: process.env.BRAINTECH_API_MASTER_URL,
    BRAINTECH_API_CUSTOMER_URL: process.env.BRAINTECH_API_CUSTOMER_URL,
    BRAINTECH_API_ORDER_URL: process.env.BRAINTECH_API_ORDER_URL,
    BRAINTECH_API_PAYMENT_URL: process.env.BRAINTECH_API_PAYMENT_URL,
    BRAINTECH_API_NOTIFICATION_URL: process.env.BRAINTECH_API_NOTIFICATION_URL,
    BRAINTECH_API_MEDIA_URL: process.env.BRAINTECH_API_MEDIA_URL,
    BRAINTECH_API_CHAT_URL: process.env.BRAINTECH_API_CHAT_URL,
    BRAINTECH_API_GATEWAY_URL: process.env.BRAINTECH_API_GATEWAY_URL
  },
  io: {
    sockets: [{
      name: 'chatAdmin',
      url: process.env.SOCKET_CHAT_URL, // IO server lives here
      default: true,
      vuex: {
        mutations: [
          { types: 'SOCKET_CONNECT', handler: 'SOCKET_CONNECT' },
          { types: 'SOCKET_DISCONNECT', handler: 'SOCKET_DISCONNECT' }
        ]
      },
      options: {
        reconnection: true,
        reconnectionAttempts: 5,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        timeout: 20000,
        pingTimeout: 60000,
        pingInterval: 25000,
        upgrade: true,
        rememberUpgrade: true,
        transports: ['websocket', 'polling']
      }
    }]
  }
}
