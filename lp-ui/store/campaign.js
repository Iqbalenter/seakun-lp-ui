import CampaignService from '../services/CampaignService';
import Vue from 'vue';
export const state = () => ({
  gameLog: {},
  isFecthingGameLog: false,
  isShowCampaignPopup: true,
  isLoadingSubmitAttendance: false,
});

export const getters = {
  getGameLog(state) {
    return state.gameLog;
  },
  getIsFecthingGameLog(state) {
    return state.isFecthingGameLog;
  },
  getIsShowCampaignPopup(state) {
    return state.isShowCampaignPopup;
  },
  getIsLoadingSubmitAttendance(state) {
    return state.isLoadingSubmitAttendance;
  },
};

export const mutations = {
  SET_GAME_LOG(state, data) {
    state.gameLog = data;
  },
  SET_IS_FECTHING_GAME_LOG(state, status) {
    state.isFecthingGameLog = status;
  },
  SET_MISSION_IN_GAME_LOG(state, data) {
    state.gameLog = {
      ...state.gameLog,
      missions: data,
    };
  },
  SET_UNIQUE_CODE(state, code) {
    state.gameLog = {
      ...state.gameLog,
      uniqueCode: code,
    };
  },
  SET_IS_SHOW_CAMPAIGN_POPUP(state, status) {
    state.isShowCampaignPopup = status;
  },
  SET_IS_LOADING_SUBMIT_ATTENDANCE(state, status) {
    state.isLoadingSubmitAttendance = status;
  }
};
export const actions = {
  async getLog({ commit }) {
    try {
      commit('SET_IS_FECTHING_GAME_LOG', true);
      const campaignService = new CampaignService(this);
      const getRes = await campaignService.getLog();
      if (getRes.status === 200) {
        const data = getRes?.data?.data;
        commit('SET_GAME_LOG', data);
      }
    } catch (error) {
      // console.error({ error });
    } finally {
      commit('SET_IS_FECTHING_GAME_LOG', false);
    }
  },
  async submitMission({ state, commit }, { missionNumber, formData }) {
    try {
      const campaignService = new CampaignService(this);
      const submitRes = await campaignService.submitMission(
        missionNumber,
        formData
      );

      if (submitRes?.data?.data?.status === 403) {
        Vue.prototype.$alert.show({
          status: 'error',
          title: 'Tidak Bisa Submit',
          message:
            'Kamu hanya bisa submit misi ini jika misi sebelumnya sudah completed.',
        });
      } else {
        if (submitRes.status === 200) {
          Vue.prototype.$alert.show({
            status: 'success',
            message: 'Misi berhasil disubmit.',
          });
          const data = submitRes?.data?.data;
          const mission = data.mission;

          const updateData = state.gameLog.missions.map((item) =>
            item.id === mission.id ? mission : item
          );
          commit('SET_MISSION_IN_GAME_LOG', updateData);

          return submitRes;
        }
      }
    } catch (error) {
      Vue.prototype.$alert.show({
        status: 'error',
        title: 'Terjadi Kesalahan',
        message: 'Silahkan coba beberapa saat lagi.',
      });

      console.log('error', error);
    }
  },
  async attendLive({ commit }) {
    commit('SET_IS_LOADING_SUBMIT_ATTENDANCE', true);
    try {
      const campaignService = new CampaignService(this);
      const submitRes = await campaignService.attendLive();

      if (submitRes?.data?.data?.code === 400) {
        Vue.prototype.$alert.show({
          status: 'success',
          title: 'Sudah Submit',
          message:
            'Kamu sudah melakukan absen live.',
        });
      } else if (submitRes?.data?.data?.code === 404) {
        Vue.prototype.$alert.show({
          status: 'error',
          title: 'Misi Tidak Ditemukan',
          message:
            'Kamu belum melaksanakan misi apapun.',
        });
      } else if (submitRes?.data?.data?.code === 403) {
        Vue.prototype.$alert.show({
          status: 'error',
          title: 'Absensi belum dibuka',
          message:
            'Kamu hanya bisa absen selama jam tayang live.',
        });
      } else if (submitRes?.data?.data?.code === 200) {
          Vue.prototype.$alert.show({
            status: 'success',
            message: 'Absensi undian live berhasil disubmit.',
          });

          return submitRes;
      }
    } catch (error) {
      Vue.prototype.$alert.show({
        status: 'error',
        title: 'Terjadi Kesalahan',
        message: 'Silahkan coba beberapa saat lagi.',
      });

      console.log('error', error);
    } finally {
      commit('SET_IS_LOADING_SUBMIT_ATTENDANCE', false);
    }
  },
  async generateUniqueCode({ commit }) {
    try {
      const campaignService = new CampaignService(this);
      const generateRes = await campaignService.getUniqueCode();
      const data = generateRes?.data?.data;
      if (data) {
        commit('SET_UNIQUE_CODE', data.uniqueCode);
        return generateRes.status;
      }
    } catch (error) {
      console.log(error);
    }
  },
  async getMissionReward4({ state, commit }) {
    try {
      const campaignService = new CampaignService(this);
      const claimRes = await campaignService.getMissionReward();

      if (claimRes.status === 200) {
        const data = claimRes?.data?.data;
        const mission = data.mission;

        const updateData = state.gameLog.missions.map((item) =>
          item.id === mission.id ? mission : item
        );
        commit('SET_MISSION_IN_GAME_LOG', updateData);
      }
    } catch (error) {
      console.log('error', error);
    }
  },
};
export default { state, getters, mutations, actions };
