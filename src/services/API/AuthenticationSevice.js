import axios from 'axios'

export default class AuthenticationService {
  async logIn(data) {
    return await axios.post('/login', data).then((res) => res.data)
  }
  async requestId(data) {
    return await axios.post('/find-username', data).then((res) => res.data)
  }
  async requestPassword(data) {
    return await axios.post('/find-password', data).then((res) => res.data)
  }
  async signUp(data) {
    return await axios.post('/signup', data).then((res) => res.data)
  }
  async verifyUsername(data) {
    return await axios.post('/verify-username', data).then((res) => res.data)
  }
  async updatePersonInfo(data) {
    return await axios.post('/mypage/update-profile', data).then((res) => res.data)
  }
  async updatePassword(data) {
    return await axios.post('/mypage/update-password', data).then((res) => res.data)
  }
  async updateProfile() {
    return await axios.post('/mypage/profile').then((res) => res.data)
  }
}
