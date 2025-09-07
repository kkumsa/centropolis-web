import { axiosV2, axios_v2 } from '@/config/axios-interceptor'

export default class MembershipService {
  async getMembership() {
    axios_v2()
    return await axiosV2.get('/mypage/membership')
  }
}
