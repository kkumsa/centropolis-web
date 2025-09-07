import axios from 'axios'

export default class RetailService {
  async getRetailFloors(data) {
    return await axios.post('/common/retail-floor-list', data).then((res) => res.data)
  }
  async getRetailTenantList(data) {
    return await axios.post('/cms/retail-tenant-list', data).then((res) => res.data)
  }
  async getRetailTenantData(data) {
    return await axios.post('/cms/retail-tenant-view', data).then((res) => res.data)
  }
}
