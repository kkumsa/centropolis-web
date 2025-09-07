import axios from 'axios'

export default class CompanyService {
  async getCompanies(data) {
    return await axios.post('/company-list', data).then((res) => res.data)
  }
  async getFloorById(data) {
    return await axios.post('/common/company-floor-list', data).then((res) => res.data)
  }
}
