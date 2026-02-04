// import { toRupiah } from 'helper/utils/currency'
import SekeranjangService from 'sekeranjang/services'

export const state = () => ({
  filterProduct: {
    limit: 10,
    page: 1,
    keywoard: '',
    status: undefined,
    isSeakun: '',
    isAvailable: ''
  },
  loading: false,
  loadingProduct: false,
  loadingEditProduct: false,
  productDetail: {
    data: {},
    loading: false
  },
  products: {
    list: [],
    pagination: {},
    loading: false
  },
  productImages: {
    list: [],
    loading: false
  },
  isShowModalEdit: false,
  isShowModalEditImage: false
})

export const actions = {
  applyFilterProduct ({ state, dispatch, commit }, filterData) {
    commit('SET_FILTER_DATA', { ...state.filterProduct, ...filterData })
    dispatch('fetchProduct')
  },
  updateShowModalEdit ({ commit }, show) {
    commit('SET_SHOW_MODAL_EDIT', show)
  },
  updateShowModalImage ({ commit }, show) {
    commit('SET_SHOW_MODAL_IMAGE', show)
  },
  async addProduct ({ state }, params) {
    this.$loadingBar.showLoading()
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchCreateProduct = await SekeranjangServices.addProduct(params)
      if (fetchCreateProduct) {
        this.$router.push('/sekeranjang/product')
        this.$notifier.showMessage({
          content: 'Product created successfully',
          color: 'bg-success',
          title: 'Success'
        })
      } else {
        throw new Error(fetchCreateProduct)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Error occured. Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    this.$loadingBar.hideLoading()
  },
  async addProductImage ({ dispatch, state }, params) {
    this.$loadingBar.showLoading()
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchAddProductImage = await SekeranjangServices.addProductImage(params)
      if (fetchAddProductImage) {
        dispatch('fetchProductByUid', state.productDetail.data.uid)
        dispatch('fetchImageByProductUid', state.productDetail.data.uid)
        this.$notifier.showMessage({
          content: 'Product image added successfully',
          color: 'bg-success',
          title: 'Success'
        })
      } else {
        throw new Error(fetchAddProductImage)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Error occured. Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    this.$loadingBar.hideLoading()
  },
  async fetchProduct ({ commit, state }) {
    commit('SET_LOADING_PRODUCT', true)
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchProducts = await SekeranjangServices.getProduct(state.filterProduct)
      if (fetchProducts) {
        const { data, pagination } = fetchProducts.data
        commit('SET_PRODUCT_LIST', { data, pagination })
      } else {
        throw new Error(fetchProducts)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Error occured. Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    commit('SET_LOADING_PRODUCT', false)
  },
  async fetchProductByUid ({ commit }, productUid) {
    commit('SET_LOADING_PRODUCT_DETAIL', true)
    this.$loadingBar.showLoading()
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchProductDetail = await SekeranjangServices.getProductByUid(productUid)
      if (fetchProductDetail) {
        const { data } = fetchProductDetail.data
        commit('SET_PRODUCT_DETAIL', { data })
      } else {
        throw new Error(fetchProductDetail)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Error occured. Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    commit('SET_LOADING_PRODUCT_DETAIL', false)
    this.$loadingBar.hideLoading()
  },
  async fetchImageByProductUid ({ commit }, productUid) {
    commit('SET_LOADING_IMAGE', true)
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchProductImages = await SekeranjangServices.getImageByProductUid(productUid)
      if (fetchProductImages) {
        const { data } = fetchProductImages.data
        commit('SET_PRODUCT_IMAGES', { data })
      } else {
        throw new Error(fetchProductImages)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Error occured. Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    commit('SET_LOADING_IMAGE', false)
  },
  async updateProduct ({ dispatch, commit }, { uid, params }) {
    commit('SET_LOADING_EDIT', true)
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchEditProduct = await SekeranjangServices.updateProduct(uid, params)
      if (fetchEditProduct) {
        this.$notifier.showMessage({
          content: 'Product updated successfully',
          color: 'bg-success',
          title: 'Success'
        })
        commit('SET_SHOW_MODAL_EDIT', false)
        dispatch('fetchProductByUid', uid)
      } else {
        throw new Error(fetchEditProduct)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Failed to update order, Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    commit('SET_LOADING_EDIT', false)
  },
  async updateProductStatus ({ dispatch, commit }, { uid, status }) {
    this.$loadingBar.showLoading()
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchEditProductStatus = await SekeranjangServices.updateProductStatus(uid, status)
      if (fetchEditProductStatus) {
        this.$notifier.showMessage({
          content: 'Product status updated successfully',
          color: 'bg-success',
          title: 'Success'
        })
        dispatch('fetchProduct')
      } else {
        throw new Error(fetchEditProductStatus)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Failed to update product status, Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    this.$loadingBar.hideLoading()
  },
  async updateImageSequence ({ dispatch }, params) {
    this.$loadingBar.showLoading()
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchEditImageSequence = await SekeranjangServices.updateImageSequence(params.productUid, params.imageUid, params.sequence)
      if (fetchEditImageSequence) {
        this.$notifier.showMessage({
          content: 'Image sequence updated successfully',
          color: 'bg-success',
          title: 'Success'
        })
        dispatch('fetchProductByUid', params.productUid)
        dispatch('fetchImageByProductUid', params.productUid)
      } else {
        throw new Error(fetchEditImageSequence)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Failed to update image sequence, Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    this.$loadingBar.hideLoading()
  },
  async deleteImage ({ dispatch }, { uid, fileName, productUid }) {
    this.$loadingBar.showLoading()
    try {
      const SekeranjangServices = new SekeranjangService(this)
      const fetchDeleteImage = await SekeranjangServices.deleteImage(uid, fileName)
      if (fetchDeleteImage.data) {
        this.$notifier.showMessage({
          content: 'Product image deleted successfully',
          color: 'bg-success',
          title: 'Success'
        })
        dispatch('fetchProductByUid', productUid)
        dispatch('fetchImageByProductUid', productUid)
      } else {
        throw new Error(fetchDeleteImage)
      }
    } catch (err) {
      console.log(err)
      this.$notifier.showMessage({
        content: 'Failed to delete product image, Please try again later',
        color: 'bg-danger',
        title: 'Error'
      })
    }
    this.$loadingBar.hideLoading()
  }
}

export const mutations = {
  SET_FILTER_DATA (state, filterData) {
    state.filterProduct = filterData
  },
  SET_LOADING_PRODUCT (state, loading) {
    state.products = {
      ...state.products,
      loading
    }
  },
  SET_LOADING_PRODUCT_DETAIL (state, loading) {
    state.productDetail = {
      ...state.productDetail,
      loading
    }
  },
  SET_LOADING_EDIT (state, loading) {
    state.loadingEditProduct = loading
  },
  SET_LOADING_IMAGE (state, loading) {
    state.productImages = {
      ...state.productImages,
      loading
    }
  },
  SET_SHOW_MODAL_EDIT (state, show) {
    state.isShowModalEdit = show
  },
  SET_SHOW_MODAL_IMAGE (state, show) {
    state.isShowModalEditImage = show
  },
  SET_PRODUCT_LIST (state, { data, pagination }) {
    state.products = {
      ...state.products,
      list: data,
      pagination
    }
  },
  SET_PRODUCT_DETAIL (state, { data }) {
    state.productDetail = {
      ...state.productDetail,
      data
    }
  },
  SET_PRODUCT_IMAGES (state, { data }) {
    state.productImages = {
      ...state.productImages,
      list: data
    }
  }
}

export const getters = {
  getProducts: (state) => {
    return state.products
  },
  getProductImages: (state) => {
    return state.productImages
  },
  getProductDetail: (state) => {
    return state.productDetail
  },
  getFilterProduct: (state) => {
    return state.filterProduct
  },
  getShowModalEdit: (state) => {
    return state.isShowModalEdit
  },
  getShowModalImage: (state) => {
    return state.isShowModalEditImage
  },
  getLoadingEditProduct: (state) => {
    return state.loadingEditProduct
  }
}

export default {
  namespaced: true,
  actions,
  state,
  getters,
  mutations
}
