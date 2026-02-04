import { resolve } from 'path'

const alias = {
  images: resolve(__dirname, 'src/shared/assets/images'),
  style: resolve(__dirname, 'src/shared/assets/style'),
  helper: resolve(__dirname, 'src/shared/helper'),
  master: resolve(__dirname, 'src/modules/master'),
  reminder: resolve(__dirname, 'src/modules/reminder'),
  auth: resolve(__dirname, 'src/modules/auth'),
  components: resolve(__dirname, 'src/shared/components')
}

export default alias
