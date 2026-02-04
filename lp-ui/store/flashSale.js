import MasterService from '~/services/MasterServices.js';

export const state = () => ({
  flashSaleData: {},
  flashSaleVariants: [],
  reksaleData: [],
  floatingBtnData: {},
});

export const getters = {
  getFlashSaleData(state) {
    return state.flashSaleData;
  },
  getFlashSaleVariants(state) {
    return state.flashSaleVariants;
  },
  getRekaSaleData(state) {
    return state.reksaleData;
  },
  getFloatingBtn(state) {
    return state.floatingBtnData;
  },
};

export const mutations = {
  SET_FLASH_SALE_DATA(state, data) {
    state.flashSaleData = data;
  },
  SET_FLASH_SALE_VARIANTS(state, data) {
    state.flashSaleVariants = data;
  },
  SET_REKA_SALE_DATA(state, data) {
    state.reksaleData = data;
  },
  SET_FLOATING_BUTTON(state, data) {
    state.floatingBtnData = data;
  },
};
export const actions = {
  async fetchFlashSaleData({ commit }) {
    try {
      const masterService = new MasterService(this);
      const getRes = await masterService.getFlashSaleData({
        page: 1,
        limit: 10,
      });
      const data = getRes?.data?.data;
      if (data && data.length > 0) {
        const flashSaleData = data[0];
        commit('SET_FLASH_SALE_DATA', flashSaleData);
        return flashSaleData;
      }
    } catch (error) {
      console.error(error);
      return { error: error?.response?.status };
    }
  },
  async fetchFlashSaleVariants({ commit }) {
    try {
      const masterService = new MasterService(this);
      const getRes = await masterService.getFlashSaleVariant({
        page: 1,
        limit: 20,
      });
      const data = getRes?.data?.data;
      if (data && data.length > 0) {
        commit('SET_FLASH_SALE_VARIANTS', data);
      }
    } catch (error) {
      console.error(error);
    }
  },
  async getFlashSaleBanner(_, params) {
    try {
      const masterService = new MasterService(this);

      return await masterService.getFlashSaleBanner(params);
    } catch (error) {
      console.error(error);
    }
  },
  async getProviderRekafin({ commit }) {
    try {
      const masterService = new MasterService(this);
      const getRes = await masterService.getProviderDetail({
        slug: 'rekafin',
      });
      const data = getRes?.data?.data;
      if (data) {
        const filtered = {
          ...data,
          packages: (data.packages || [])
            .filter((pkg) => pkg.active === 1)
            .map((pkg) => ({
              ...pkg,
              variants: pkg.variants.filter(
                (item) => item.isActive === 1 && item.duration === 14
              ),
            })),
        };

        commit('SET_REKA_SALE_DATA', filtered);
      }
    } catch (error) {
      console.error(error);
    }
  },
};
export default { state, getters, mutations, actions };
