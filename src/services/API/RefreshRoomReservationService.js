import { axiosV2, axios_v2 } from '@/config/axios-interceptor'

export default class RefreshRoomReservationService {
  async getStartTimeList(data) {
    axios_v2()
    return await axiosV2.post('/refresh-room-reservation/refresh-room-schedule', data)
  }
  async getUsageTimeList(data) {
    axios_v2()
    return await axiosV2.post('/refresh-room-reservation/refresh-room-usage-time', data)
  }
  async getSeatAvailabilityList(data) {
    axios_v2()
    return await axiosV2.post('/refresh-room-reservation/refresh-seat', data)
  }
  async refreshRoomReservation(data) {
    axios_v2()
    return await axiosV2
      .post('/refresh-room-reservation/refresh-room-reservation', data)
      .then((res) => res.data)
  }
  async refreshRoomReservationUpdate(data) {
    axios_v2()
    return await axiosV2.post('/mypage/refresh-reservation-update', data).then((res) => res.data)
  }
  async avaliableSeatByTime(data) {
    axios_v2()
    return await axiosV2
      .post('/refresh-room-reservation/available-refresh-seat', data)
      .then((res) => res.data)
  }
  async getRefreshRoomResevationDetail(data) {
    axios_v2()
    return await axiosV2.post('/mypage/refresh-reservation-details', data).then((res) => res.data)
  }
}
