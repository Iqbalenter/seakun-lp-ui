import { API_MASTER_URL } from '~/constants/api.constants.js';
import { httpRequest, httpRequestAuth } from '~/helpers/httpRequest.js';

class CampaignService {
  constructor(ctx) {
    this.ctx = ctx;
    this.serviceApi = httpRequest(ctx, API_MASTER_URL).serviceApi;
    this.serviceApiAuth = httpRequestAuth(ctx, API_MASTER_URL).serviceApi;
  }

  getLog() {
    return this.serviceApiAuth.get('/customer/event/anniv/logs');
  }

  attendLive() {
    return this.serviceApiAuth.post('/customer/event/anniv/live-attendance');
  }

  submitMission(missionNumber, payload) {
    return this.serviceApiAuth.post(
      `customer/event/anniv/mission/${missionNumber}`,
      payload
    );
  }

  reviewMission(status, formdata) {
    return this.serviceApi.post(
      `/customer/event/anniv/mission/${status}`,
      formdata
    );
  }
  getUniqueCode() {
    return this.serviceApiAuth.get('/customer/event/anniv/unique-code');
  }

  getMissionReward() {
    return this.serviceApiAuth.get(
      'customer/event/anniv/mission/special/claim'
    );
  }
}

export default CampaignService;
