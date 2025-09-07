<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Visitor" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="visitor-main-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('VISITOR.VISITORINQUIRY.title') }}</h2>
        <h4>{{ $t('VISITOR.VISITORINQUIRY.subTitle') }}</h4>
      </div>
      <div>
        <div class="reserve-formcontainer">
          <div class="col-row col-form-row">
            <div class="col-12">
              <div class="form-group">
                <label>{{ $t('VISITOR.VISITORINQUIRY.labels.visitorName') }}</label>
                <input
                  type="text"
                  v-model="visitor.visitor_name"
                  onkeypress="return /^[^0-9]+$/i.test(event.key)"
                  @input="
                    visitor.visitor_name = visitor.visitor_name.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('VISITOR.VISITORINQUIRY.placeholder.visitorName')"
                />
              </div>
            </div>
            <div class="col-12" v-if="!isVisitorManager">
              <div class="form-group">
                <label>{{ $t('VISITOR.VISITORINQUIRY.labels.email') }}</label>
                <input
                  type="text"
                  v-model="visitor.visitor_email"
                  @input="
                    visitor.email = visitor.email.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('VISITOR.VISITORINQUIRY.placeholder.email')"
                />
              </div>
            </div>
            <div class="col-12" v-if="!isVisitorManager">
              <div class="form-group">
                <label>{{ $t('VISITOR.VISITORINQUIRY.labels.contact') }}</label>
                <input
                  type="text"
                  onkeypress="return /[0-9]/i.test(event.key)"
                  maxlength="11"
                  v-model="contact"
                  @input="formatContactNumber"
                  :placeholder="$t('VISITOR.VISITORINQUIRY.placeholder.contact')"
                />
              </div>
            </div>
          </div>
          <div class="reserve-btn mt-60" v-if="!isVisitorManager">
            <button
              type="button"
              @click="requestVisitorInfo({ limit: 100, page: 1, status: '' })"
              class="btn full-btn"
            >
              {{ $t('VISITOR.VISITORINQUIRY.reservationInquiryBtn') }}
            </button>
          </div>
          <div class="reserve-btn mt-60" v-else>
            <button
              type="button"
              @click="requestVisitorList({ limit: 10, page: 1, status: '' })"
              class="btn full-btn"
            >
              {{ $t('VISITOR.VISITORINQUIRY.reservationInquiryBtn') }}
            </button>
          </div>
        </div>

        <div class="data-filter-block" v-if="visitorList?.length || statusfilter">
          <div class="border mt-60"></div>
          <div class="data-filter-header">
            <h3>{{ $t('VISITOR.VISITORINQUIRY.tableTitle') }}</h3>

            <div class="d-flex align-items-center">
              <div class="data-select ml-20" style="display: flex">
                <button
                  v-if="isVisitorManager"
                  @click="approveSelected"
                  type="button"
                  :class="selectedIds.length > 0 ? 'btn' : 'btn disable outline outline-red'"
                  style="margin-right: 15px"
                >
                  {{ $t('VISITOR.VISITORINQUIRY.approveSelected') }}
                </button>
                <select v-model="statusfilter">
                  <option value="">
                    {{ $t('VISITOR.VISITORINQUIRY.selectStatus') }}&nbsp;&nbsp;&nbsp;&nbsp;
                  </option>
                  <option v-for="status in statusList" :key="status.value" :value="status.value">
                    {{ status.text }}
                  </option>
                </select>
              </div>
            </div>
          </div>
          <div class="table-wrapper visit-reserve-table">
            <table class="table">
              <thead>
                <tr>
                  <th class="wd-4">
                    <label class="checkbox">
                      <input type="checkbox" @change="toggleSelectAll" :checked="isAllSelected" />
                    </label>
                  </th>
                  <th>{{ $t('VISITOR.VISITORINQUIRY.tableHeader.no') }}</th>
                  <th>
                    {{ $t('VISITOR.VISITORINQUIRY.tableHeader.visitorName') }}
                  </th>
                  <th>
                    {{ $t('VISITOR.VISITORINQUIRY.tableHeader.visitorCompanyName') }}
                  </th>
                  <th>
                    {{ $t('VISITOR.VISITORINQUIRY.tableHeader.personInCharge') }}
                  </th>
                  <th>
                    {{ $t('VISITOR.VISITORINQUIRY.tableHeader.tenantCompanyName') }}
                  </th>
                  <th>
                    {{ $t('VISITOR.VISITORINQUIRY.tableHeader.visitDate') }}
                  </th>
                  <th>
                    {{ $t('VISITOR.VISITORINQUIRY.tableHeader.visitTime') }}
                  </th>
                  <th>{{ $t('VISITOR.VISITORINQUIRY.tableHeader.status') }}</th>
                  <th>{{ $t('VISITOR.VISITORINQUIRY.tableHeader.action') }}</th>
                </tr>
              </thead>
              <tbody v-if="visitorList?.length">
                <tr v-for="(visitor, index) in visitorList" :key="index">
                  <td class="wd-4">
                    <label class="checkbox">
                      <input
                        type="checkbox"
                        :value="visitor.id"
                        v-model="selectedIds"
                        :disabled="visitor.status !== 'request_for_approval'"
                    /></label>
                  </td>
                  <td class="wd-8">
                    <span class="t-gray">{{ index + 1 }}</span>
                  </td>
                  <td>{{ visitor.visitor_name }}</td>
                  <td>{{ visitor.company_name }}</td>
                  <td>{{ visitor.visited_person_name }}</td>
                  <td>{{ visitor.tenant_company_name }}</td>
                  <td class="wd-12">{{ visitor.visit_date.split(' ')[0] }}</td>
                  <td class="wd-8">
                    {{ visitor.visit_time.split(':')[0] + ':' + visitor.visit_time.split(':')[1] }}
                  </td>
                  <td class="wd-8">
                    <span
                      :class="
                        visitor.status === 'cancelled' || visitor.status === 'rejected'
                          ? 'tag-number t-orange '
                          : visitor.status === 'visit_completed'
                            ? 'tag-number t-gray'
                            : 'tag-number t-black'
                      "
                      >{{ visitor.display_status }}</span
                    >
                  </td>
                  <td class="wd-12">
                    <div class="btn-grp">
                      <button
                        v-if="user_type !== 'user'"
                        :disabled="visitor.status !== 'request_for_approval'"
                        :class="
                          visitor.status !== 'request_for_approval'
                            ? 'btn outline disable tiny '
                            : 'btn tiny'
                        "
                        @click="requestApproveVisit(visitor.id)"
                      >
                        {{ $t('VISITOR.VISITORINQUIRY.approve') }}
                      </button>
                      <button
                        :disabled="visitor.status !== 'request_for_approval'"
                        :class="
                          visitor.status !== 'request_for_approval'
                            ? 'btn outline disable tiny '
                            : 'btn outline outline-red tiny'
                        "
                        @click="
                          $router.push({
                            name: 'VisitorReservationApplicaton',
                            params: { visit_id: visitor.id }
                          })
                        "
                      >
                        {{ $t('VISITOR.VISITORINQUIRY.edit') }}
                      </button>
                      <button
                        :disabled="visitor.status !== 'request_for_approval'"
                        :class="
                          visitor.status !== 'request_for_approval'
                            ? 'btn outline disable tiny '
                            : 'btn outline outline-red tiny'
                        "
                        @click="requestCancelVisit(visitor.id)"
                      >
                        {{ $t('VISITOR.VISITORINQUIRY.cancel') }}
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
              <tbody v-else>
                <tr>
                  <td style="position: relative; left: 45%">
                    {{ $t('TABLE.NORECORD') }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="pagination">
            <ul>
              <li
                :class="pagination.current_page !== 1 ? 'pagination-enable' : 'pagination-disable'"
              >
                <a
                  ><img
                    src="@/assets/icons/left-arrow.svg"
                    alt="left"
                    @click="
                      requestVisitorList({
                        limit: this.pagination.pagination_limit,
                        page: 1,
                        status: visitor.status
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
                    requestVisitorList({
                      limit: this.pagination.pagination_limit,
                      page: index,
                      status: visitor.status
                    })
                  "
                  >{{ index }}</a
                >
              </li>
              <li
                :class="
                  pagination.current_page !== pagination.total_pages
                    ? 'pagination-enable'
                    : 'pagination-disable'
                "
              >
                <a
                  ><img
                    src="@/assets/icons/right-arrow.svg"
                    alt="right"
                    @click="
                      requestVisitorList({
                        limit: this.pagination.pagination_limit,
                        page: this.pagination.total_pages,
                        status: visitor.status
                      })
                    "
                /></a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <SimpleModal :isOpen="isOpenWarn" :btnName="$t(`MODAL.Check`)" @close="isOpenWarn = false">
      <div v-if="warnTitle">
        <h5>{{ $t(`VALIDATION.ERROR.${warnTitle}`) }}</h5>
        <p>{{ $t(`VALIDATION.ERROR.${warnDescription}`) }}</p>
      </div>
    </SimpleModal>
    <SimpleModal :isOpen="isOpen" :btnName="$t(`MODAL.Check`)" @close="isOpen = false">
      <div v-if="errorTitle">
        <h5>{{ errorTitle }}</h5>
        <p v-if="errorMsg">{{ errorMsg }}</p>
      </div>
      <div v-if="!errorTitle">
        <h5 v-if="errorMsg">{{ errorMsg }}</h5>
        <h5 v-if="Object.keys(validationIds).length">
          {{ $t(`VALIDATION.ERROR.${Object.keys(validationIds)[0]}`) }}
        </h5>
      </div>
    </SimpleModal>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import SimpleModal from '@/components/SimpleModal.vue'
import validateVisitorInquiry from '@/validations/validateVisitorInquiry'
import VisitorService from '@/services/API/VisitorService'
import MypageService from '@/services/API/MypageService'
import BannerImage from '@/assets/images/tenant-service-home-banner.jpg'
import { store } from '@/store/index'
export default {
  name: 'VisitorReservationInquiry',
  components: {
    InnerBanner,
    Breadcrumb,
    SimpleModal
  },
  watch: {
    statusfilter(val) {
      // this.visitor.status = val;
      this.requestVisitorList({ limit: 10, page: 1, status: val })
    },
    getLangId() {
      if (this.visitor.status || this.visitorList?.length) {
        this.requestVisitorList({
          limit: 10,
          page: 1,
          status: this.visitor.status
        })
      }

      this.getVisitorStatusList()
    }
  },
  computed: {
    getLangId() {
      return store.getLangId
    },
    // '전체 선택' 체크박스 로직을 위한 computed 속성들 추가
    approvableIdsOnPage() {
      // 현재 보이는 목록에서 '승인 요청' 상태인 항목들의 ID만 추출
      return this.visitorList.filter((v) => v.status === 'request_for_approval').map((v) => v.id)
    },
    isAllSelected() {
      // '승인 가능'한 항목이 있고, 그 모든 항목이 선택되었다면 true 반환
      return (
        this.approvableIdsOnPage.length > 0 &&
        this.approvableIdsOnPage.every((id) => this.selectedIds.includes(id))
      )
    },
    isVisitorManager() {
      return (
        this.account_type === 'tenant_manager' ||
        this.account_type === 'tenant_visitor_employee' ||
        this.account_type === 'tenant_conference_visitor_employee' ||
        this.account_type === 'tenant_conference_excutive_visitor_employee' ||
        this.account_type === 'tenant_executive_visitor_employee'
      )
    }
  },
  data() {
    return {
      banner: BannerImage,
      statusList: [],
      statusfilter: '',
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'visitor',
          navigate: 'VisitorReservationMain',
          isChild: 'Home'
        },
        {
          name: 'visitReservationInquiry',
          navigate: '',
          isChild: 'Visitor'
        }
      ],
      isOpenWarn: false,
      warnTitle: '',
      warnDescription: '',
      isOpen: false,
      errorMsg: '',
      errorTitle: '',
      contact: '',
      visitor: {
        page: 1,
        limit: 10,
        visitor_name: '',
        visitor_email: '',
        visitor_contact: '',
        status: ''
      },
      visitorList: [],
      pagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      validationIds: '',
      requestStatus: false,
      user_type: localStorage.getItem('user_type') || 'user',
      account_type: localStorage.getItem('account_type') || '',
      selectedIds: [] // 선택된 ID들
    }
  },
  created() {
    this.VisitorService = new VisitorService()
    this.MypageService = new MypageService()
    this.getVisitorStatusList()
    if (this.isVisitorManager) {
      console.log('isVisitorManager', this.isVisitorManager, this.account_type)
      this.requestVisitorList({
        page: 1,
        limit: 10, // 기본 페이지당 개수
        status: '' // 모든 상태를 조회하기 위해 status는 비워둡니다.
      })
    }
  },
  methods: {
    async requestCancelVisit(id) {
      try {
        console.log('id====>>>>', id)
        this.VisitorService.cancelVisit({ visit_id: id })
          .then((res) => {
            this.isOpen = true
            this.errorTitle = res?.title
            this.validationIds = ''
            this.errorMsg = res?.message || 'Something went wrong'
            this.visitorList = this.visitorList.filter((el) => el.id != id)
          })
          .catch((err) => {
            this.isOpen = true
            const error = err?.response?.data
            this.validationIds = ''
            this.errorTitle = error?.title
            this.errorMsg = error?.message
          })
      } catch (err) {
        console.log(err)
      }
    },

    // '선택된 방문 승인하기' 버튼 클릭 시 실행될 메소드
    async approveSelected() {
      if (this.selectedIds.length === 0) {
        // 선택된 항목이 없으면 아무것도 안 함
        console.log('선택된 IDs 없음')
        return
      }
      try {
        console.log('선택된 IDs', this.selectedIds)
        this.MypageService.setVisitApprove({ ids: this.selectedIds })
          .then((res) => {
            this.isOpen = true
            this.errorTitle = res?.title
            this.validationIds = ''
            this.errorMsg = res?.message || '승인 처리 되었습니다.'
            // 성공적으로 승인된 항목들을 목록에서 제거
            // this.visitorList = this.visitorList.filter(
            //   (visitor) => !this.selectedIds.includes(visitor.id)
            // )
            // 선택된 ID 목록 초기화
            this.selectedIds = []
            this.requestVisitorList({
              limit: 10,
              page: 1,
              status: this.visitor.status
            })
          })
          .catch((err) => {
            this.isOpen = true
            const error = err?.response?.data
            this.validationIds = ''
            this.errorTitle = error?.title
            this.errorMsg = error?.message
          })
      } catch (err) {
        console.log(err)
      }
    },
    // '전체 선택' 체크박스 클릭 시 실행될 메소드
    toggleSelectAll() {
      if (this.isAllSelected) {
        // 이미 전체 선택된 상태면, 모든 선택 해제
        this.selectedIds = this.selectedIds.filter((id) => !this.approvableIdsOnPage.includes(id))
        console.log('toggleSelectAll', this.selectedIds)
      } else {
        // 전체 선택이 아니면, 현재 페이지의 승인 가능한 모든 항목 선택
        const idsToAdd = this.approvableIdsOnPage.filter((id) => !this.selectedIds.includes(id))
        this.selectedIds.push(...idsToAdd)
        console.log('toggleSelectAll', this.selectedIds)
      }
    },

    async requestApproveVisit(id) {
      try {
        // this.VisitorService.setVisitApprove({ ids: [id] })
        this.MypageService.setVisitApprove({ ids: [id] })
          .then((res) => {
            this.isOpen = true
            this.errorTitle = res?.title
            this.validationIds = ''
            this.errorMsg = res?.message || '승인 처리 되었습니다.'
            this.visitorList = this.visitorList.filter((el) => el.id != id)
          })
          .catch((err) => {
            this.isOpen = true
            const error = err?.response?.data
            this.validationIds = ''
            this.errorTitle = error?.title
            this.errorMsg = error?.message
          })
      } catch (err) {
        console.log(err)
      }
    },

    formatContactNumber() {
      // Assuming you want the format (XXX) XXX-XXXX for a US phone number
      const phoneNumber = this.contact.replace(/\D/g, '') // Remove any non-numeric characters
      const formattedPhoneNumber = phoneNumber.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
      this.contact = formattedPhoneNumber
      return formattedPhoneNumber
    },
    setPagination(data) {
      this.pagination.current_page = data.current_page
      this.pagination.total_pages = data.total_pages
      this.pagination.total_records = data.total_records
      this.pagination.pagination_limit = data.pagination_limit
      this.visitor.page = data.current_page
      this.visitor.limit = data.pagination_limit
    },
    async getVisitorStatusList() {
      try {
        this.VisitorService.getStatusList({ type: 'inquiry' }).then((res) => {
          this.statusList = res.data
          console.log('statusList', res.data)
        })
      } catch (err) {
        console.log(err)
      }
    },
    async requestVisitorInfo(data) {
      try {
        this.visitor.limit = data.limit || 100 // 기본적으로 100 지정했음. 방문자용 조회는 페이징이 불가능 하도록
        this.visitor.page = data.page
        this.visitor.status = data.status
        this.statusfilter = data.status
        this.visitor.visitor_contact = this.contact
        const { isInvalid, error } = validateVisitorInquiry(this.visitor)
        if (isInvalid) {
          this.isOpen = true
          this.validationIds = error
          this.errorMsg = ''
        } else {
          var self = this
          this.visitor.visitor_contact = this.contact.replace(/\D/g, '')
          this.VisitorService.visitorInquiry(this.visitor)
            .then((res) => {
              this.visitorList = res.data
              console.log('res.data', res.data)
              if (!this.visitorList?.length && !data.status) {
                this.isOpenWarn = true
                this.warnTitle = 'InvalidInput'
                this.warnDescription = 'InvalidInputDescription'
              }
              this.setPagination(res)
              window.gtag('event', 'Visitor_Inquiry_submission_Form', {
                event_category: 'Visitor Inquiry submission',
                event_label: 'Visitor Inquiry Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              self.validationIds = ''
              self.isOpen = true
              self.errorTitle = error?.title
              self.errorMsg = error?.message
              window.gtag('event', 'Visitor_Inquiry_submission_Form_Failed', {
                event_category: 'Visitor Inquiry submission failed',
                event_label: 'Visitor Inquiry Form'
              })
            })
        }
      } catch (err) {
        console.log(err)
      }
    },
    async requestVisitorList(data) {
      try {
        this.visitor.limit = data.limit
        this.visitor.page = data.page
        this.visitor.status = data.status
        this.statusfilter = data.status
        var self = this

        this.VisitorService.visitorInquiry(this.visitor)
          .then((res) => {
            this.visitorList = res.data
            console.log('res.data', res.data)
            if (!this.visitorList?.length && !data.status) {
              this.isOpenWarn = true
              this.warnTitle = 'InvalidInput'
              this.warnDescription = 'InvalidInputDescription'
            }
            this.setPagination(res)
            window.gtag('event', 'Visitor_Inquiry_submission_Form', {
              event_category: 'Visitor Inquiry submission',
              event_label: 'Visitor Inquiry Form'
            })
          })
          .catch((err) => {
            const error = err?.response?.data
            self.validationIds = ''
            self.isOpen = true
            self.errorTitle = error?.title
            self.errorMsg = error?.message
            window.gtag('event', 'Visitor_Inquiry_submission_Form_Failed', {
              event_category: 'Visitor Inquiry submission failed',
              event_label: 'Visitor Inquiry Form'
            })
          })
      } catch (err) {
        console.log(err)
      }
    }
  }
}
</script>

<style scoped>
.checkbox {
  input[type='checkbox'] {
    width: 16px;
    height: 16px;
  }
}

.btn-grp {
  display: flex;
  justify-content: center;
  gap: 10px;
}
</style>
