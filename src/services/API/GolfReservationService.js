import { axiosV2, axios_v2 } from '@/config/axios-interceptor'

export default class GolfReservationService {
  async getSeatAvailabilityList(data) {
    axios_v2()
    return await axiosV2.post('/golf-reservation/golf-seat', data)
  }

  async golfReservation(data) {
    axios_v2()
    return await axiosV2.post('/golf-reservation/golf-reservation', data)
  }
}
