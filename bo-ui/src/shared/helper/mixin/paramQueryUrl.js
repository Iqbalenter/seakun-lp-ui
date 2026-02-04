import ObjectHelper from 'helper/utils/object'

const mixinParamQueryUrl = params => ({
  created () {
    const objectQuery = this.checkingParamsWithUrl(this.$route.query, params)
    this[params] = objectQuery
  },
  methods: {
    convertObjectToUrl (data) {
      const dataActual = {}
      Object.keys(data).forEach((key) => {
        if (data[key]) {
          dataActual[key] = data[key]
        }
      })
      this.$router.replace({ query: dataActual })
      return dataActual
    },
    checkingParamsWithUrl (objectQuery, params) {
      const queryParamsUrl = objectQuery
      const dataActual = {}
      Object.keys(this[params]).forEach((key) => {
        if (queryParamsUrl[key]) {
          dataActual[key] = queryParamsUrl[key]
        } else if (this[params][key]) {
          dataActual[key] = this[params][key]
        }
      })
      return dataActual
    }
  },
  watch: {
    [params] (newVal, oldVal) {
      if (!ObjectHelper.isEquals(newVal, oldVal)) {
        this.convertObjectToUrl(newVal)
      }
    }
  }
})
export default mixinParamQueryUrl
