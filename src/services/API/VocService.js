// /common/complaint-type
import axios from 'axios';
import { axiosV2, axios_v2 } from '@/config/axios-interceptor';

export default class VocService {
  async getComplaintType(data) {
    axios_v2();
    return await axiosV2.post('/common/complaint-type', data).then((res) => res.data)
  }
  async addComplaint(data) {
    axios_v2();
    return await axiosV2.post('/cms/complaint', data).then((res) => res.data)
  }
  async requestLightOut(data) {
    axios_v2();
    return await axiosV2.post('/amenity/light-out-inquiry', data).then((res) => res.data)
  }
  async getLightOutTimeSlots(data) {
    axios_v2();
    return await axiosV2.post('/common/ac-lights-time', data).then((res) => res.data)
  }
  async getUsagePeriodList(data) {
    axios_v2();
    return await axiosV2.post('/common/period-list', data).then((res) => res.data)
  }
  async requestCoolingHeating(data) {
    axios_v2();
    return await axiosV2.post('/amenity/ac-inquiry', data).then((res) => res.data)
  }
  async getVentalationTypes(data) {
    axios_v2();
    return await axiosV2.post('/common/ac-inquiry-type-list', data).then((res) => res.data)
  }
  // My Page
  async getReceiveComplaitList(data) {
    axios_v2();
    return await axiosV2.post('/mypage/complaint-list', data).then((res) => res.data)
  }
  async getReceiveComplaintDetail(data) {
    axios_v2()
    return await axiosV2.post('/mypage/complaint-details', data).then((res) => res.data)
  }
  async getLightOutList(data) {
    axios_v2();
    return await axiosV2.post('/mypage/light-out-inquiry-list', data).then((res) => res.data)
  }
  async getLightOutDetail(data) {
    axios_v2();
    return await axiosV2.post('/mypage/light-out-inquiry-details', data).then((res) => res.data)
  }
  async getAirConditioningList(data) {
    axios_v2();
    return await axiosV2.post('/mypage/ac-inquiry-list', data).then((res) => res.data)
  }
  async getAirConditioningDetail(data) {
    axios_v2();
    return await axiosV2.post('/mypage/ac-inquiry-details', data).then((res) => res.data)
  }
  async submitRating(data) {
    axios_v2();
    return await axiosV2.post('/mypage/rate-complaint', data).then((res) => res.data)
  }
  async resolveInquiry(data) {
    axios_v2();
    return await axiosV2.post('mypage/complete-complaint', data).then((res) => res.data)
  }
}
