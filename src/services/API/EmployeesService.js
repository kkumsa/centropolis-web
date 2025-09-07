import axios from 'axios'

export default class EmployeesService {
  async getEmployeesList(data) {
    return await axios.post('/employee/list', data).then((res) => res.data)
  }
  async getEmployeeById(data) {
    return await axios.post('/employee/view', data).then((res) => res.data)
  }
  async deleteEmployeeById(data) {
    return await axios.post('/employee/delete', data).then((res) => res.data)
  }
  async addEmployee(data) {
    return await axios.post('/employee/add', data).then((res) => res.data)
  }
  async updateEmployee(data) {
    return await axios.post('/employee/update', data).then((res) => res.data)
  }
  async getAccountTypes(data) {
    return await axios.post('/common/member-type-list', data).then((res) => res.data)
  }
  async getAccountStatus(data) {
    return await axios.post('/common/member-status-list', data).then((res) => res.data)
  }
}
