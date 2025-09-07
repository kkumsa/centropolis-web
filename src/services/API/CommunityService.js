import axios from 'axios'

export default class CommunityService {
  async getCommunitiesList(data) {
    return await axios.post('/cms/community-list', data).then((res) => res.data)
  }
  async getCommunityById(id) {
    return await axios.post('/cms/community-view', { community_id: id }).then((res) => res.data)
  }
}
