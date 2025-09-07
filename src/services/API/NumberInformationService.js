import axios from 'axios'
export default class NumberInformationService {
  async getNumberInformationList(data) {
    return await axios.post('/inquiry/list', data)
  }
  async registrationInquiry(data) {
    return await axios.post('/inquiry/save', data)
  }
  async viewInquiryDetailWaitingReply(data) {
    return await axios.post(`inquiry/view`, data).then((res) => res)
  }
  async updateInquiryById(data) {
    return await axios.post('/inquiry/save', data)
  }
  async getInquiryCommentList(data) {
    return await axios.post('/inquiry/comment-list', data)
  }
  async deleteCommentFromCommentList(data) {
    return await axios.post('/inquiry/delete-comment', data)
  }
  async deleteInquiryFromInquiryList(data) {
    return await axios.post('/inquiry/delete', data)
  }
}
