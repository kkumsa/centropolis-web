import { axiosV2, axios_v2 } from '@/config/axios-interceptor'

export default class GxReservationService {
  async getAvailableSchedules(data) {
    axios_v2()
    return await axiosV2.get('/wellness-center/gx', data)
  }
  async gxReservation(data) {
    axios_v2()
    return await axiosV2.post('/wellness-center/gx', data)
  }
  async gxSchedules() {
    axios_v2()
    return await axiosV2.post('/gx-reservation/gx-schedule')
  }
  async getGxList() {
    return await axiosV2.get('/wellness-center/gx-list')
  }
}
