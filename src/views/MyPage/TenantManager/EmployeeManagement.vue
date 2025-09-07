<template>
  <div class="inner-wrapper">
    <Breadcrumb :links="breadcrumbData" />
    <div class="cmn-main-gap">
      <div class="container">
        <div class="cmn-hdr text-center">
          <h2>{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.title') }}</h2>
        </div>
        <h3 class="table-hdr">
          {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.tableTitle') }}
        </h3>
        <p class="tble-sub-hdr">
          {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.total') }}
          <span>{{ employessList?.length }}</span>
          {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.people') }}
        </p>
        <div class="table-wrapper management-table">
          <table class="table">
            <thead>
              <tr>
                <th>{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.tableHeader.no') }}</th>
                <th>{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.tableHeader.name') }}</th>
                <th>{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.tableHeader.id') }}</th>
                <th>
                  {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.tableHeader.contact') }}
                </th>
                <th>{{ $t('MYPAGE.EMPLOYEEMANAGEMENT.tableHeader.email') }}</th>
                <th>
                  {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.tableHeader.status') }}
                </th>
                <th>
                  {{ $t('MYPAGE.EMPLOYEEMANAGEMENT.tableHeader.registeredDate') }}
                </th>
              </tr>
            </thead>
            <tbody v-if="employessList?.length">
              <tr
                v-for="(employee, index) in employessList"
                :key="index"
                @click="
                  this.$router.push({
                    name: 'EmployeeDetails',
                    params: { id: employee.user_id }
                  })
                "
              >
                <td>
                  <span class="t-gray">{{ employessList.length - index }}</span>
                </td>
                <td>
                  {{ employee.name }}
                </td>
                <td>
                  {{ employee.username }}
                </td>
                <td>
                  <a>{{ employee.mobile.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3') }}</a>
                </td>
                <td>
                  <a>{{ employee.email }}</a>
                </td>
                <td>
                  <span
                    :class="
                      employee.status == 'active'
                        ? 't-gray'
                        : employee.status == 'inactive'
                          ? 't-orange'
                          : 't-gray'
                    "
                    >{{ employee.display_status }}</span
                  >
                </td>
                <td>{{ employee.registration_date.split(' ')[0] }}</td>
              </tr>
            </tbody>
            <tbody v-else>
              <tr>
                <td>{{ $t('TABLE.NORECORD') }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="mt-24 text-right">
          <a @click="$router.push({ name: 'EmployeeRegistration' })" class="btn small btn-mbl">{{
            $t('MYPAGE.EMPLOYEEMANAGEMENT.addMemberBtn')
          }}</a>
        </div>
        <div class="pagination">
          <ul>
            <li
              :class="
                pagination.current_page !== 1 && employessList?.length
                  ? 'pagination-enable'
                  : 'pagination-disable'
              "
            >
              <a
                ><img
                  src="@/assets/icons/left-arrow.svg"
                  alt="left"
                  @click="
                    requestEmployeeLisst({
                      limit: this.pagination.pagination_limit,
                      page: 1
                    })
                  "
              /></a>
            </li>
            <li
              :class="pagination.current_page === index ? 'active' : ''"
              v-for="index in pagination.total_pages"
              :key="index"
            >
              <a
                @click="
                  requestEmployeeLisst({
                    limit: this.pagination.pagination_limit,
                    page: index
                  })
                "
                >{{ index }}</a
              >
            </li>
            <li
              :class="
                pagination.current_page !== pagination.total_pages && employessList?.length
                  ? 'pagination-enable'
                  : 'pagination-disable'
              "
            >
              <a
                ><img
                  src="@/assets/icons/right-arrow.svg"
                  alt="right"
                  @click="
                    requestEmployeeLisst({
                      limit: this.pagination.pagination_limit,
                      page: this.pagination.total_pages
                    })
                  "
              /></a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Breadcrumb from '@/components/Breadcrumb.vue'
import EmployeesService from '../../../services/API/EmployeesService'
import { store } from '@/store/index'
export default {
  name: 'EmployeeManagement',
  components: {
    Breadcrumb
  },
  computed: {
    getLangId() {
      return store.getLangId
    }
  },
  watch: {
    getLangId() {
      this.requestEmployeeLisst({ page: 1, limit: 10 })
    }
  },
  data() {
    return {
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
      ],
      employessList: [],
      pagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      }
    }
  },
  methods: {
    async requestEmployeeLisst(data) {
      try {
        this.EmployeesService.getEmployeesList(data).then((res) => {
          this.employessList = res?.user_data
          this.setPagination(res)
        })
      } catch (err) {
        console.log(err)
      }
    },
    setPagination(data) {
      this.pagination.current_page = data.current_page
      this.pagination.total_pages = data.total_pages
      this.pagination.total_records = data.total_records
      this.pagination.pagination_limit = data.pagination_limit
    }
  },
  created() {
    this.EmployeesService = new EmployeesService()
    this.requestEmployeeLisst({ page: 1, limit: 10 })
  }
}
</script>
