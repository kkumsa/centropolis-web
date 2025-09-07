import axios from 'axios'
export default class EventManagementService {
  async getEventManagementList(data) {
    return await axios.post('amenity/event-program-list', data).then((res) => res.data)
  }

  async eventProgramReservation(data) {
    return await axios.post('amenity/event-program-reservation', data).then((res) => res.data)
  }
}
