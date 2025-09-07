import axios from 'axios'

export default class AdvertisementService {
  async getAdvertisementList(data) {
    return await axios.post('/cms/advertisement-list', data).then((res) => res.data)
  }
  async getAdvertisementById(id) {
    return await axios
      .post('/cms/advertisement-view', { advertisement_id: id })
      .then((res) => res.data)
  }
}
