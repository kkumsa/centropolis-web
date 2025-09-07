import axios from 'axios'

export default class VisitorService {
  async setVisitApprove(data) {
    return await axios.post('/visit-approve ', data).then((res) => res.data)
  }

  async visitorInquiry(data) {
    return await axios.post('/amenity/visit-inquiry', data).then((res) => res.data)
  }
  async addVisitor(data) {
    return await axios.post('/amenity/visitor-reservation', data).then((res) => res.data)
  }
  async getVisitPurpose(data) {
    return await axios.post('/common/visit-purpose', data).then((res) => res.data)
  }
  async getVisitTime(data) {
    return await axios.post('/common/visit-time', data).then((res) => res.data)
  }

  async verifyVisitor(data) {
    return await axios
      .post('/amenity/visitor-reservation-check-person', data)
      .then((res) => res.data)
  }
  async getStatusList(data) {
    return await axios.post('/common/visit-status-list', data).then((res) => res.data)
  }
  async visitDetailUpdate(data) {
    return await axios.post('/amenity/update-visitor-reservation', data).then((res) => res.data)
  }
  async multipleVisitorReservation(data) {
    return await axios.post('/amenity/multiple-visitor-reservation', data).then((res) => res.data)
  }
  async visitDetail(data) {
    return await axios.post('/amenity/visitor-reservation-view', data).then((res) => res.data)
  }
  async uploadvisitorExcel(data) {
    return await axios
      .post('/amenity/visitor-reservation-excel-upload', data)
      .then((res) => res.data)
  }
  async cancelVisit(data) {
    return await axios.post('amenity/cancel-visitor-reservation', data).then((res) => res.data)
  }
}
