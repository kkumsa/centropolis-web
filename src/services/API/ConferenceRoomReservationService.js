import axios from 'axios'

export default class ConferenceRoomReservationService {
  async getStartTimeList(data) {
    return await axios.post('/common/conference-time', data)
  }
  async conferenceRoomReservation(data) {
    return await axios.post('/amenity/conference-reservation-inquiry', data).then((res) => res.data)
  }
  async getMeetingConference() {
    return await axios.post('/common/conference-packages')
  }
  async getConferenceRoom() {
    return await axios.post('/common/conference-halls')
  }
  async getConferenceRoomSchedule() {
    return await axios.post('/amenity/conference-schedule')
  }

  async getConferenceRoomEquipments() {
    return await axios.post('/common/conference-equipments-list')
  }

  async updateConferenceRoom(data) {
    return await axios.post('/amenity/conference-reservation-inquiry-update', data)
  }
}
