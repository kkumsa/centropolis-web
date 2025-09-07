import axios from 'axios'
export default class NoticeManagementService {
  async getNoticeManagementList(data) {
    return await axios.post('/cms/notice-list', data)
  }

  async downloadNoticeImage(data) {
    return await axios.get(`/common/download?url=${data}`).then((res) => res)
  }

  async viewNoticeManagement(ids) {
    return await axios.post(`cms/notice-view`, { notice_id: ids }).then((res) => res)
  }
}
