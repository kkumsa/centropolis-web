import { axiosV2, axios_v2 } from '@/config/axios-interceptor'

export default class SleepingRoomReservationService {
  async getStartTimeList(data) {
    axios_v2()
    return await axiosV2.post('/sleeping-room-reservation/sleeping-room-schedule', data)
  }
  async getUsageTimeList(data) {
    axios_v2()
    return await axiosV2.post('/sleeping-room-reservation/sleeping-room-usage-time', data)
  }
  async getSeatAvailabilityList(data) {
    axios_v2()
    return await axiosV2.post('/sleeping-room-reservation/sleeping-seat', data)
  }
  async sleepingRoomReservation(data) {
    axios_v2()
    return await axiosV2
      .post('/sleeping-room-reservation/sleeping-room-reservation', data)
      .then((res) => res.data)
  }
  async sleepingRoomReservationUpdate(data) {
    axios_v2()
    return await axiosV2.post('/mypage/sleeping-reservation-update', data).then((res) => res.data)
  }
  async avaliableSeatByTime(data) {
    axios_v2()
    return await axiosV2
      .post('/sleeping-room-reservation/available-sleeping-seat', data)
      .then((res) => res.data)
  }
  async getSleepingRoomResevationDetail(data) {
    axios_v2()
    return await axiosV2.post('/mypage/sleeping-reservation-details', data).then((res) => res.data)
  }
}
