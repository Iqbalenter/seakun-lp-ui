import MasterService from '~/services/MasterServices.js';

const params = {
    platform: 'main',
  };

export default ({ app }, inject) => {
    inject('checkMaintenance', async () => {
      try {
        const MasterServices = new MasterService(app);
        const response = await MasterServices.getMaintenanceStatus(params);
        const { data } = response.data;
        const isUnderMaintenance = data.isActive === 1;
        if (isUnderMaintenance) {
          app.router.replace('/info/maintenance');
        }
      } catch (error) {
        console.error('Failed to fetch maintenance status:', error);
      }
    })
}
