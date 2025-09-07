import { axiosV2, axios_v2 } from '@/config/axios-interceptor'

export default class ConferenceRoomReservationServiceV2 {
  async getCompanyMembers() {
    axios_v2()
    return await axiosV2.post('/conference-room-reservation/company-members', {})
  }
  async getConferenceRooms() {
    axios_v2()
    return await axiosV2.post('/conference-room-reservation/conference-combos', {})
  }
  async getConferenceRoomCalc(data) {
    axios_v2()
    return await axiosV2.post('/conference-room-reservation/calc', data)
  }
  async getConferenceRoomTimes(data) {
    axios_v2()
    return await axiosV2.post('/conference-room-reservation/available-conference-room', data)
  }
  async getConferenceRoomReservationAvailableTimes(data) {
    axios_v2()
    return await axiosV2.post('/conference-room-reservation/available-conference-room', data)
  }
  async setConferenceRoomReservation(data) {
    axios_v2()
    return await axiosV2.post('/conference-room-reservation/conference-room-reservation', data)
  }
}
