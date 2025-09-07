<template>
  <div class="inner-wrapper">
    <Breadcrumb :links="breadcrumbData" />
    <div class="cmn-main-gap">
      <div class="container">
        <div class="cmn-hdr text-center">
          <h2>{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.EMPLOYEEDETAIL.title') }}</h2>
        </div>
        <div>
          <div class="signup-items">
            <div class="personal-cmnhead flex-heading mbl-vw">
              <h3>
                {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.EMPLOYEEDETAIL.formTitle') }}
              </h3>
              <button type="button" class="btn outline small" @click="isConfirm = true">
                {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.EMPLOYEEDETAIL.deleteBtn') }}
              </button>
            </div>
            <div class="col-row col-form-row">
              <div class="col-6">
                <div class="form-group reservation-result">
                  <label>{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.EMPLOYEEDETAIL.labels.name') }}</label>
                  <p>{{ employeeData?.name }}</p>
                </div>
              </div>
              <div class="col-6">
                <div class="form-group reservation-result">
                  <label>{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.EMPLOYEEDETAIL.labels.id') }}</label>
                  <p>{{ employeeData?.username }}</p>
                </div>
              </div>
              <div class="col-6">
                <div class="form-group reservation-result">
                  <label>{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.EMPLOYEEDETAIL.labels.email') }}</label>
                  <p>
                    <a>{{ employeeData?.email }}</a>
                  </p>
                </div>
              </div>
              <div class="col-6">
                <div class="form-group reservation-result">
                  <label>{{
                    $t('MYPAGE.EMPLOYEEMANAGEMENT.EMPLOYEEDETAIL.labels.contactNo')
                  }}</label>
                  <p>
                    <a>{{ employeeData?.mobile.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3') }}</a>
                  </p>
                </div>
              </div>
              <div class="col-6">
                <div class="form-group reservation-result">
                  <label>{{
                    $t('MYPAGE.EMPLOYEEMANAGEMENT.EMPLOYEEDETAIL.labels.companyName')
                  }}</label>
                  <p>{{ employeeData?.company_name }}</p>
                </div>
              </div>
              <div class="col-6">
                <div class="form-group reservation-result">
                  <label>{{
                    $t('MYPAGE.EMPLOYEEMANAGEMENT.EMPLOYEEDETAIL.labels.registeredDate')
                  }}</label>
                  <p>{{ employeeData?.registration_date.split(' ')[0] }}</p>
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>{{
                    $t('MYPAGE.EMPLOYEEMANAGEMENT.EMPLOYEEDETAIL.labels.accountStatus')
                  }}</label>
                  <select v-model="employeeData.status">
                    <option
                      v-for="status in accountStatus"
                      :key="status.value"
                      :value="status.value"
                    >
                      {{ status.text }}
                    </option>
                  </select>
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>{{
                    $t('MYPAGE.EMPLOYEEMANAGEMENT.EMPLOYEEDETAIL.labels.accountType')
                  }}</label>
                  <select v-model="employeeData.account_type">
                    <option v-for="types in accountTypes" :key="types.value" :value="types.value">
                      {{ types.text }}
                    </option>
                  </select>
                </div>
              </div>
            </div>
            <div class="btn-group mt-60">
              <button
                type="button"
                class="btn outline"
                @click="$router.push({ name: 'EmployeeManagement' })"
              >
                {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.EMPLOYEEDETAIL.beforeBtn') }}
              </button>
              <button type="button" class="btn" @click="requestUpdateEmployee">
                {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.EMPLOYEEDETAIL.saveBtn') }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <ConfimationModal
      :isConfirm="isConfirm"
      :cancelBtn="$t('CONFIRMATIONMODAL.cancelBtn')"
      :confirmBtn="$t('CONFIRMATIONMODAL.confirmBtn')"
      @confirm="requestDeleteEmployee"
      @close="isConfirm = false"
    >
      <h5>{{ $t('CONFIRMATIONMODAL.deleteEmpTitle') }}</h5>
      <p>{{ $t('CONFIRMATIONMODAL.deleteEmpDescription') }}</p>
    </ConfimationModal>
    <SimpleModal
      :isOpen="isOpen"
      :btnName="$t(`MODAL.Check`)"
      @close="$router.push({ name: 'EmployeeManagement' })"
    >
      <div v-if="errorTitle">
        <h5 v-show="errorTitle">{{ errorTitle }}</h5>
        <p v-if="errorMsg">{{ errorMsg }}</p>
      </div>
      <div v-else>
        <h5 v-if="errorMsg">{{ errorMsg }}</h5>
      </div>
    </SimpleModal>
  </div>
</template>

<script>
import Breadcrumb from '@/components/Breadcrumb.vue'
import EmployeesService from '../../../services/API/EmployeesService'
import ConfimationModal from '../../../components/ConfimationModal.vue'
import SimpleModal from '../../../components/SimpleModal.vue'
import { store } from '@/store/index'
export default {
  name: 'EmployeeDetails',
  components: {
    Breadcrumb,
    ConfimationModal,
    SimpleModal
  },
  computed: {
    getLangId() {
      return store.getLangId
    }
  },
  watch: {
    getLangId() {
      this.getAccountData()
      this.getEmployee()
    }
  },
  data() {
    return {
      isConfirm: false,
      isOpen: false,
      errorMsg: '',
      errorTitle: '',
      employee_id: '',
      accountStatus: [],
      accountTypes: [],
      employeeData: null,
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'myPage',
          navigate: 'MyPage',
          isChild: 'Home'
        },
        {
          name: 'staffManagement',
          navigate: '',
          isChild: 'MyPage'
        }
      ]
    }
  },
  methods: {
    async requestUpdateEmployee() {
      try {
        const data = {
          employee_id: this.employee_id || this.$route.params.employee_id,
          status: this.employeeData.status,
          account_type: this.employeeData.account_type
        }
        this.EmployeesService.updateEmployee(data)
          .then((res) => {
            console.log('res', res)
            this.isOpen = true
            this.errorTitle = res?.title
            this.errorMsg = res?.message
          })
          .catch((err) => {
            const error = err?.response?.data
            this.isOpen = true
            this.errorTitle = error?.title
            this.errorMsg = error?.message
          })
      } catch (err) {
        console.log(err)
      }
    },
    async requestDeleteEmployee() {
      try {
        this.EmployeesService.deleteEmployeeById({
          employee_id: this.employee_id || this.$route.params.id
        }).then((res) => {
          console.log(res)
          this.isConfirm = false
          this.$router.push({ name: 'EmployeeManagement' })
        })
      } catch (err) {
        console.log(err)
      }
    },
    async getAccountData() {
      try {
        const promises = [
          this.EmployeesService.getAccountTypes(),
          this.EmployeesService.getAccountStatus()
        ]
        Promise.all(promises)
          .then((results) => {
            console.log(results[0])
            this.accountTypes = results[0].data
            this.accountStatus = results[1].data
          })
          .catch((error) => {
            console.error(error)
          })
      } catch (err) {
        console.log(err)
      }
    },
    async getEmployee() {
      try {
        this.EmployeesService.getEmployeeById({
          employee_id: this.employee_id || this.$route.params.id
        }).then((res) => {
          this.employeeData = res
        })
      } catch (err) {
        console.log(err)
      }
    }
  },
  created() {
    this.EmployeesService = new EmployeesService()
    this.employee_id = this.$route.params.id
    this.getAccountData()
    this.getEmployee()
  }
}
</script>
