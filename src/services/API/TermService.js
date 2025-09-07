import { axiosV2, axios_v2 } from '@/config/axios-interceptor'

export default class TermService {
  async getTerm(type) {
    axios_v2()
    return await axiosV2.get(`/terms?type=${type}`)
  }
  async getPreviewImages(data) {
    axios_v2()
    return await axiosV2.post('/common/preview-images', data)
  }
  async getInstructorList(data) {
    axios_v2()
    //return await axiosV2.post('/admin/wellness-center/instructor-list', data)
    return await axiosV2.post('/wellness-center/instructor-list', data)
  }
}
