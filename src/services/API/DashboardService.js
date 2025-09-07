import { axiosV2, axios_v2 } from '@/config/axios-interceptor'

export default class DashboardService {
  async getDashboardNapRoomMen() {
    axios_v2()
    return await axiosV2.get('/common/dashboard/nap-room-men')
  }
  async getDashboardNapRoomWomen() {
    axios_v2()
    return await axiosV2.get('/common/dashboard/nap-room-women')
  }
}
