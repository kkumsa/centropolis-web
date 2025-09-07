import axios from 'axios'
import { axiosV2, axios_v2 } from '@/config/axios-interceptor';

export default class AuthenticationService {
  async managerEmployeeList(data) {
    return await axios.post('/employee/list', data).then((res) => res.data)
  }
  async updatestatusHeatingCooling(data) {
    axios_v2();
    return await axiosV2.post('mypage/ac-inquiry-approve', data).then((res) => res.data)
  }
  async updatestatusLightOut(data) {
    axios_v2();
    return await axiosV2.post('mypage/light-out-approve', data).then((res) => res.data)
  }
}
