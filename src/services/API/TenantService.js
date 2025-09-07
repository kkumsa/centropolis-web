import axios from 'axios'

export default class CompanyService {
  async getTenantBuildingList(data) {
    return await axios.post('/common/building-list', data).then((res) => res.data)
  }
  async getLeaseInquiryTypes(data) {
    return await axios.post('/common/lease-type-list', data).then((res) => res.data)
  }
  async addLeaseInquiry(data) {
    return await axios.post('/cms/lease-inquiry', data).then((res) => res.data)
  }
}
