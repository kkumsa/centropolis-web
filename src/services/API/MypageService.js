import { axiosV2, axios_v2 } from '@/config/axios-interceptor'

export default class MypageService {
  async setVisitApprove(data) {
    axios_v2()
    return await axiosV2.post('/visit-approve', data).then((res) => res.data)
  }

  async updateProfile() {
    axios_v2()
    return await axiosV2.post('/mypage/profile').then((res) => res.data)
  }
  async getPtReservationList(data) {
    axios_v2()
    return await axiosV2.post('/mypage/pt-reservation-list', data)
  }
  async getGolfLessonReservationList(data) {
    axios_v2()
    return await axiosV2.post('/mypage/golf-lesson-reservation-list', data)
  }
  async getGolfSeatReservationList(data) {
    axios_v2()
    return await axiosV2.post('/mypage/golf-reservation-list', data)
  }
  async getGolfSeatReservationDetail(data) {
    axios_v2()
    return await axiosV2.post('/mypage/golf-reservation-detail', data)
  }
  async setGolfSeatReservationUpdate(data) {
    axios_v2()
    return await axiosV2.post('/mypage/golf-reservation-update', data)
  }
  async setGolfSeatReservationCancel(data) {
    axios_v2()
    return await axiosV2.post('/mypage/golf-reservation-cancel', data)
  }

  async getConferenceRoomReservationList(data) {
    axios_v2()
    return await axiosV2.post('/mypage/conference-room-reservation-list', data)
  }
  async getConferenceRoomReservationDetail(data) {
    axios_v2()
    return await axiosV2.post('/mypage/conference-room-reservation-details', data)
  }
  async setConferenceRoomReservationCancel(data) {
    axios_v2()
    return await axiosV2.post('/mypage/conference-room-reservation-cancel', data)
  }
  async setConferenceRoomReservationUpdate(data) {
    axios_v2()
    return await axiosV2.post('/mypage/conference-room-reservation-update', data)
  }
  async setConferenceRoomReservationUpdate(data) {
    axios_v2()
    return await axiosV2.post('/mypage/conference-room-reservation-update', data)
  }

  async getGxReservationList(data) {
    axios_v2()
    return await axiosV2.get('/mypage/gx', data)
  }
  async setGxReservationCancel(data) {
    axios_v2()
    return await axiosV2.delete('/wellness-center/gx', { data })
  }

  async getMyBanInfo() {
    axios_v2()
    return await axiosV2.post('/ban-info')
  }

  async getMemberQR(supportOnfitQR) {
    axios_v2()
    if (supportOnfitQR) {
      return await axiosV2.post('/mypage/qr/view-qr', { is_onfit: true })
    } else {
      return await axiosV2.post('/mypage/qr/view-qr')
    }
  }
}
