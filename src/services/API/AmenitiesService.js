// /common/complaint-type
import axios from 'axios'
import { axiosV2, axios_v2 } from '@/config/axios-interceptor'

export default class AmenitiesService {
  async executiveLoungeReservation(data) {
    return await axios.post('/amenity/exceutive-lounge-reservation', data).then((res) => res.data)
  }
  async getLoungeTime(data) {
    return await axios.post('/common/lounge-time-list', data).then((res) => res.data)
  }
  async loungeTimeSlots(data) {
    return await axios.post('/common/lounge-type', data).then((res) => res.data)
  }
  async getGXProgramList(data) {
    return await axios.post('/amenity/gx-program-list', data).then((res) => res.data)
  }
  async gxProgramReservation(data) {
    return await axios.post('/amenity/gx-program-reservation', data).then((res) => res.data)
  }
  async ptReservation(data) {
    return await axios.post('/amenity/personal-training-reservation', data).then((res) => res.data)
  }
  async getptTimeList(data) {
    return await axios.post('/common/pt-time', data).then((res) => res.data)
  }
  async paidLockerReservation(data) {
    return await axios.post('/amenity/fitness-locker-reservation', data).then((res) => res.data)
  }
  async getpaidPeriodList(data) {
    return await axios.post('/common/locker-period-list', data).then((res) => res.data)
  }
  async getSeatAvailibility(data) {
    return await axios.post('/amenity/fitness-center-seat', data).then((res) => res.data)
  }
  async getFitnessSchedule(data) {
    return await axios.post('/common/fitness-center-schedule', data).then((res) => res.data)
  }
  async getFitnessUsageTime(data) {
    return await axios.post('/common/fitness-center-usage-time', data).then((res) => res.data)
  }
  async fitnessReservation(data) {
    return await axios.post('/amenity/fitness-center-reservation', data).then((res) => res.data)
  }

  async paymentMethodlist() {
    return await axios.post('/common/lounge-payment-method-list').then((res) => res.data)
  }
  async numberofParticipants() {
    return await axios.post('/common/lounge-nop').then((res) => res.data)
  }
  async loungeEquipmentslist() {
    return await axios.post('/common/lounge-equipments-list').then((res) => res.data)
  }
  // MY-PAGE
  async getExecutiveLoungeList(data) {
    return await axios.post('/mypage/executive-lounge-list', data).then((res) => res.data)
  }
  async getExecutiveLoungeDetail(data) {
    return await axios.post('/mypage/executive-lounge-details', data).then((res) => res.data)
  }
  async cancelReservationExecutiveLounge(data) {
    return await axios.post('/mypage/executive-lounge-cancel', data).then((res) => res.data)
  }
  async getFitnessReservationList(data) {
    return await axios.post('/mypage/fitness-list', data).then((res) => res.data)
  }
  async getFitnessDetail(data) {
    return await axios.post('/mypage/fitness-center-details', data).then((res) => res.data)
  }
  async getPtFitnessDetail(data) {
    return await axios.post('/mypage/fitness-pt-details', data).then((res) => res.data)
  }
  async getGxFitnessDetail(data) {
    return await axios.post('/mypage/fitness-gx-details', data).then((res) => res.data)
  }
  async getLockerFitnessDetail(data) {
    return await axios.post('/mypage/fitness-locker-details', data).then((res) => res.data)
  }
  async getRefreshList(data) {
    axios_v2()
    return await axiosV2.post('/mypage/refresh-reservation-list', data).then((res) => res.data)
  }
  async getRefreshDetail(data) {
    axios_v2()
    return await axiosV2.post('/mypage/refresh-reservation-details', data).then((res) => res.data)
  }
  async uploadContract(data) {
    return await axios.post('/amenity/upload-contract', data).then((res) => res.data)
  }
  async updateExecutiveLounge(data) {
    return await axios
      .post('/amenity/exceutive-lounge-reservation-update', data)
      .then((res) => res.data)
  }
  async updatePaidLocker(data) {
    return await axios
      .post('/amenity/fitness-locker-reservation-update', data)
      .then((res) => res.data)
  }
  async updatePaidPt(data) {
    return await axios
      .post('/amenity/personal-training-reservation-update', data)
      .then((res) => res.data)
  }
  async updateGxProgram(data) {
    return await axios.post('/amenity/gx-program-reservation-update', data).then((res) => res.data)
  }
  // Alam
  async cancelReservationFitness(data) {
    return await axios.post('/mypage/fitness-reservation-cancel', data).then((res) => res.data)
  }
  async getConferenceReservationList(data) {
    return await axios.post('/mypage/conference-list', data).then((res) => res.data)
  }
  async getConferencDetail(data) {
    return await axios.post('/mypage/conference-details', data).then((res) => res.data)
  }
  async cancelReservationConference(data) {
    return await axios.post('/mypage/conference-cancel', data).then((res) => res.data)
  }
  async cancelReservationRefresh(data) {
    axios_v2()
    return await axiosV2.post('/mypage/sleeping-reservation-cancel', data).then((res) => res.data)
  }
  async cancelReservationRefreshReal(data) {
    axios_v2()
    return await axiosV2.post('/mypage/refresh-reservation-cancel', data).then((res) => res.data)
  }
  async getQRCode(data) {
    return await axios.post('/amenity/visitor-reservation-qr-code', data).then((res) => res.data)
  }
}
