import Vuex from 'vuex'
import Provider from './master-data/provider'
import Snackbar from './snackbar'
import Loading from './loading'
const createStore = () => {
  return new Vuex.Store({
    modules: {
      Provider,
      Snackbar,
      Loading
    }
  })
}

export default createStore
