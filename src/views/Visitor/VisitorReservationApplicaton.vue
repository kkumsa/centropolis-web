<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Visitor" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="visitor-main-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('VISITOR.VISITORFORM.pageTitle') }}</h2>
        <h4 v-if="Number(visit_id)">{{ $t('VISITOR.VISITORFORM.pageSubTitleUpdate') }}</h4>
        <h4 v-else>{{ $t('VISITOR.VISITORFORM.pageSubTitle') }}</h4>
      </div>

      <div class="gx-box" v-html="$t('VISITOR.VISITORFORM.ProgramInformation')"></div>
      <div>
        <div class="signup-lease-cmn-body">
          <div class="signup-items">
            <div class="personal-cmnhead top-cmnhead">
              <h3>{{ $t('VISITOR.VISITORFORM.consentTitle') }}</h3>
              <h4>{{ $t('VISITOR.VISITORFORM.consentSubTitle') }}</h4>
            </div>
            <ConsentDescription />
            <!-- 수정하기 하면 이 자리로 이동 -->
            <div ref="signupForm" class="form_input_check big-check">
              <label>
                <input type="checkbox" v-model="isAgree" value="y" />
                <span v-html="$t('VISITOR.VISITORFORM.checkBoxText')"></span>
              </label>
            </div>
          </div>
          <div class="border"></div>

          <div class="signup-items">
            <div class="personal-cmnhead flex-heading">
              <h3>{{ $t('VISITOR.VISITORFORM.formPersonTitle') }}</h3>
              <div class="important-star">
                <span>*</span> {{ $t('VISITOR.VISITORFORM.requiredText') }}
              </div>
            </div>
            <div class="col-row col-form-row">
              <div class="col-6">
                <div class="form-group">
                  <label>
                    {{ $t('VISITOR.VISITORFORM.labelsPerson.tenantCompany') }}
                    <span>*</span>
                  </label>
                  <select
                    v-model="visitorForm.visited_person_company_id"
                    :disabled="Number(visit_id) || loggedIn"
                    @change="getFloorById"
                  >
                    <option value="" disabled>
                      {{ $t('VISITOR.VISITORFORM.placeholderPerson.tenantCompany') }}
                    </option>
                    <option
                      v-for="company in companyList"
                      :key="company.company_id"
                      :value="company.company_id"
                    >
                      {{ company.company_name }}
                    </option>
                  </select>
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>{{ $t('VISITOR.VISITORFORM.labelsPerson.name') }} <span>*</span></label>
                  <input
                    type="text"
                    v-model="visitorForm.visited_person_name"
                    :disabled="
                      !visitorForm.visited_person_company_id || Number(visit_id) || loggedIn
                    "
                    @blur="requestVerification"
                    @input="filterCharacters"
                    :placeholder="$t('VISITOR.VISITORFORM.placeholderPerson.name')"
                  />
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>
                    {{ $t('VISITOR.VISITORFORM.labelsPerson.visitBuilding') }}
                    <span>*</span>
                  </label>
                  <select
                    v-model="visitorForm.building"
                    @change="funcTest"
                    :disabled="Number(visit_id) || loggedIn"
                  >
                    <option value="" disabled>
                      {{ $t('VISITOR.VISITORFORM.placeholderPerson.visitBuilding') }}
                    </option>
                    <option
                      v-for="building in buildingList"
                      :key="building.value"
                      :value="building.value"
                    >
                      {{ building.text }}
                    </option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          <div class="border"></div>

          <div class="signup-items" v-for="(ele, ind) in arr" :key="ind">
            <div class="personal-cmnhead flex-heading">
              <h3>
                <span>{{ ind + 1 }}</span
                >.
                {{ $t('VISITOR.VISITORFORM.formVisitorTitle') }}
              </h3>
              <div class="important-star" v-if="!Number(visit_id)">
                <button
                  v-if="ind > 0"
                  @click="
                    () => {
                      if (this.arr.length > 1) {
                        this.arr.splice(ind, 1)
                      }
                    }
                  "
                >
                  <img src="@/assets/icons/minus.svg" alt="" />
                </button>
                <button
                  @click="
                    () => {
                      if (this.arr.length < 5) {
                        this.arr.push({
                          visitor_name: '',
                          visitor_company_name: '',
                          visitor_email: '',
                          visitor_mobile: '',
                          visit_date: '',
                          visit_time: '',
                          visit_purpose: '',
                          floor: '',
                          language: 'ko'
                        })
                      }
                    }
                  "
                >
                  <img src="@/assets/icons/plus.svg" alt="" />
                </button>
              </div>
            </div>
            <div class="col-row col-form-row">
              <div class="col-6">
                <div class="form-group">
                  <label>
                    {{ $t('VISITOR.VISITORFORM.labelsVisitor.visitorName') }} <span>*</span>
                  </label>
                  <input
                    type="text"
                    v-model="ele.visitor_name"
                    onkeypress="return /^[^0-9]+$/i.test(event.key)"
                    @input="
                      ele.visitor_name = ele.visitor_name.replace(
                        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                        ''
                      )
                    "
                    :placeholder="$t('VISITOR.VISITORFORM.placeholderVisitor.visitorName')"
                  />
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>{{ $t('VISITOR.VISITORFORM.labelsVisitor.companyName') }}</label>
                  <input
                    type="text"
                    v-model="ele.visitor_company_name"
                    @input="
                      ele.visitor_company_name = ele.visitor_company_name.replace(
                        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                        ''
                      )
                    "
                    :placeholder="$t('VISITOR.VISITORFORM.placeholderVisitor.companyName')"
                  />
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>{{ $t('VISITOR.VISITORFORM.labelsVisitor.email') }} <span>*</span></label>
                  <input
                    type="text"
                    v-model="ele.visitor_email"
                    @input="
                      ele.visitor_email = ele.visitor_email.replace(
                        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                        ''
                      )
                    "
                    :placeholder="$t('VISITOR.VISITORFORM.placeholderVisitor.email')"
                  />
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>
                    {{ $t('VISITOR.VISITORFORM.labelsVisitor.contact') }}
                    <span>*</span>
                    <div class="tooltip">
                      <img src="@/assets/icons/tooltip_circle.svg" />
                      <ul class="tooltiptext complaient_category">
                        <li>
                          {{ $t('VISITOR.VISITORFORM.toolTipDescription') }}
                        </li>
                      </ul>
                    </div>
                  </label>
                  <input
                    type="text"
                    onkeypress="return /[0-9]/i.test(event.key)"
                    maxlength="13"
                    v-model="ele.visitor_mobile"
                    @input="formatContactNumber(ind)"
                    :placeholder="$t('VISITOR.VISITORFORM.placeholderVisitor.contact')"
                  />
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>
                    {{ $t('VISITOR.VISITORFORM.labelsVisitor.dateVisit') }} <span>*</span>
                  </label>
                  <VueDatePicker
                    v-model="ele.visit_date"
                    utc
                    :min-date="new Date()"
                    :cancelText="$t('datePicker.cancel')"
                    :selectText="$t('datePicker.select')"
                    :locale="$t('lang.langId')"
                    :enable-time-picker="false"
                    :clearable="false"
                    :placeholder="$t('VISITOR.VISITORFORM.placeholderVisitor.dateVisit')"
                  >
                  </VueDatePicker>
                </div>
              </div>
              <div class="col-6" ref="targetElement">
                <div class="form-group visit-timesec">
                  <label>
                    {{ $t('VISITOR.VISITORFORM.labelsVisitor.visitTime') }} <span>*</span>
                  </label>
                  <div
                    class="time-visit"
                    @click="
                      () => {
                        currentIndex = ind
                        isDatepickerOpen = !isDatepickerOpen
                      }
                    "
                  >
                    {{
                      ele.visit_time
                        ? ele.visit_time
                        : $t('VISITOR.VISITORFORM.placeholderVisitor.visitTime')
                    }}
                  </div>
                  <div class="visit-reserve-select" v-if="isDatepickerOpen && currentIndex === ind">
                    <div class="visit-reserve-header">
                      <button
                        type="button"
                        :class="pagination.current_page === 1 ? 'inactive-arrow' : ''"
                        @click="prev"
                      >
                        <img src="@/assets/icons/left-arrow.svg" />
                      </button>
                      <h5>
                        <strong>{{ $t('VISITOR.VISITORFORM.placeholderVisitor.time') }}</strong>
                      </h5>
                      <button
                        type="button"
                        :class="
                          pagination.current_page === pagination.total_pages ? 'inactive-arrow' : ''
                        "
                        @click="next"
                      >
                        <img src="@/assets/icons/right-arrow.svg" />
                      </button>
                    </div>
                    <div class="visit-optionbox" v-if="visitedTimes?.length">
                      <div
                        :class="
                          ele.visit_time === visit_time
                            ? 'visit-option-item visit-optionactive'
                            : 'visit-option-item'
                        "
                        v-for="(visit_time, index) in visitedTimes"
                        :key="index"
                        @click="selectVisitTime(visit_time, ind)"
                      >
                        <span>{{ visit_time }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>{{ $t('VISITOR.VISITORFORM.labelsVisitor.purposeVisit') }}</label>
                  <select v-model="ele.visit_purpose">
                    <option value="" disabled>
                      {{ $t('VISITOR.VISITORFORM.placeholderVisitor.purposeVisit') }}
                    </option>
                    <option
                      v-for="purpose in visitPurpose"
                      :key="purpose.value"
                      :value="purpose.value"
                    >
                      {{ purpose.text }}
                    </option>
                  </select>
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label>
                    {{ $t('VISITOR.VISITORFORM.labelsPerson.landingFloor') }}<span>*</span>
                  </label>
                  <select v-model="ele.floor" :disabled="Number(visit_id)">
                    <option value="" disabled>
                      {{ $t('VISITOR.VISITORFORM.placeholderPerson.landingFloor') }}
                    </option>
                    <option v-for="floor in floorList" :key="floor.value" :value="floor.value">
                      {{ floor.label }}
                    </option>
                  </select>
                </div>
              </div>

              <div class="col-6">
                <div class="form-group">
                  <label>{{ $t('VISITOR.VISITORFORM.labelsVisitor.requestedLang') }} </label>
                  <div class="form_input_check form-inline" style="margin-top: 20px">
                    <label>
                      <input
                        type="radio"
                        :name="'영어' + ind + 1"
                        value="en"
                        v-model="ele.language"
                      />
                      <span> {{ $t('VISITOR.VISITORFORM.labelsVisitor.english') }}</span>
                    </label>
                    <label>
                      <input
                        type="radio"
                        :name="'한글' + ind + 1"
                        value="ko"
                        v-model="ele.language"
                      />
                      <span> {{ $t('VISITOR.VISITORFORM.labelsVisitor.korean') }}</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="btn-group mt-60">
            <button type="button" @click="handleSubmit" class="btn">
              {{
                Number(visit_id)
                  ? $t('VISITOR.VISITORFORM.visitorReservationUpdateBtn')
                  : $t('VISITOR.VISITORFORM.visitorReservationApplicationBtn')
              }}
            </button>
          </div>
        </div>
      </div>
    </div>
    <SimpleModal :isOpen="isOpen" :btnName="$t(`MODAL.${btnName}`)" @close="close">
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
    <ConfirmationModal
      :isConfirm="isConfirm"
      :cancelBtn="$t('CONFIRMATIONMODAL.cancelBtn')"
      :confirmBtn="$t('CONFIRMATIONMODAL.confirmBtn')"
      @confirm="Number(visit_id) ? requestUpdateConfirmation() : requestConfirmation()"
      @close="isConfirm = false"
    >
      <h5>
        {{
          Number(visit_id)
            ? $t('CONFIRMATIONMODAL.visitUpdateDescription')
            : $t('CONFIRMATIONMODAL.visitReservationDescription')
        }}
      </h5>
    </ConfirmationModal>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import CompanyService from '../../services/API/CompanyService'
import TenantService from '../../services/API/TenantService'
import VisitorService from '../../services/API/VisitorService'
import AuthenticationService from '../../services/API/AuthenticationSevice'

import SimpleModal from '@/components/SimpleModal.vue'
import ConfirmationModal from '../../components/ConfimationModal.vue'
import ValidateVisitorApplication from '../../validations/validateVisitorApplication'
import BannerImage from '@/assets/images/tenant-service-home-banner.jpg'
import ConsentDescription from '@/components/ConsentDescription.vue'
import { store } from '@/store/index'
export default {
  name: 'VisitorReservationApplicaton',
  components: {
    InnerBanner,
    Breadcrumb,
    SimpleModal,
    ConfirmationModal,
    ConsentDescription
  },
  computed: {
    minDate() {
      // get today's date and format it as yyyy-mm-dd
      const today = new Date().toISOString().split('T')[0]
      return today
    },
    getLangId() {
      return store.getLangId
    },
    visitedTimes() {
      const startIndex = (this.pagination.current_page - 1) * this.pagination.pagination_limit
      const endIndex = startIndex + this.pagination.pagination_limit
      return this.visitPeriod.slice(startIndex, endIndex)
    }
  },
  watch: {
    isAgree(newValue) {
      if (newValue) {
        localStorage.setItem('visitor_application_isAgree', true)
      } else {
        localStorage.removeItem('visitor_application_isAgree')
      }
    },
    getLangId() {
      this.initializeData()
      this.updateProfileData()
    }
  },

  data() {
    return {
      loggedIn: localStorage.getItem('name'),
      pagination: {
        current_page: 1,
        pagination_limit: 12,
        total_pages: 0,
        total_records: this.visitPeriod?.length
      },
      arr: [
        {
          visitor_name: '',
          visitor_company_name: '',
          visitor_email: '',
          visitor_mobile: '',
          visit_date: '',
          visit_time: '',
          visit_purpose: '',
          floor: '',
          language: 'ko'
        }
      ],
      startIndex: 0,
      name: '',
      name1: '',
      inputValue: '',
      endIndex: 12,
      page: 1,
      banner: BannerImage,
      isAgree: '',
      errorMsg: '',
      errorTitle: '',
      validationIds: '',
      btnName: '',
      isOpen: false,
      isConfirm: false,
      isDatepickerOpen: false,
      visit_id: 0,
      currentIndex: 0,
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
          name: 'visitorReservationApplication',
          navigate: '',
          isChild: 'Visitor'
        }
      ],
      contact: '',
      visitorForm: {
        visited_person_company_id: '',
        visited_person_user_id: '',
        visited_person_name: '',
        building: '',
        floor: ''
        // The following fields are moved to the 'arr' array for multi-visitor support
        // visitor_name: '',
        // visitor_company_name: '',
        // visitor_email: '',
        // visitor_mobile: '',
        // visit_date: '',
        // visit_time: '',
        // visit_purpose: '',
        // language: 'ko'
      },
      companyList: [],
      buildingList: [],
      floorList: [],
      visitPeriod: [],
      visitPurpose: []
    }
  },
  mounted() {
    if (localStorage.getItem('name')) {
      this.updateProfileData()
    }
    this.isAgree = localStorage.getItem('visitor_application_isAgree') === 'true'
    window.addEventListener('click', this.handleOutsideClick)
  },
  beforeUnmount() {
    window.removeEventListener('click', this.handleOutsideClick)
  },
  methods: {
    async funcTest(e) {
      console.log('e', e)
    },
    async updateProfileData() {
      try {
        this.AuthenticationService.updateProfile().then(async (response) => {
          await (this.visitorForm.visited_person_company_id = response?.company_id)
          await (this.visitorForm.visited_person_user_id = response?.user_id)
          this.visitorForm.visited_person_name = response?.name
          this.visitorForm.building = response?.building_key

          this.getFloorById()
        })
      } catch (err) {
        console.log(err)
      }
    },
    handlePaste(event) {
      event.preventDefault()
      const pastedText = (event.clipboardData || window.clipboardData).getData('text')
      const sanitizedText = pastedText.replace(
        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
        ''
      )
      // This part might need adjustment depending on where you want to paste the sanitized text.
      // For now, it updates a generic 'inputValue'.
      this.inputValue = sanitizedText
    },
    filterCharacters() {
      this.visitorForm.visited_person_name = this.visitorForm.visited_person_name.replace(
        /[^\w\s\uac00-\ud7af\u1100-\u11ff\u3130-\u318f]/gi,
        ''
      )
      this.visitorForm.visited_person_name = this.visitorForm.visited_person_name.replace(
        /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
        ''
      )
    },
    handleOutsideClick(event) {
      if (
        Array.isArray(this.$refs.targetElement) &&
        this.currentIndex !== null &&
        this.currentIndex >= 0 &&
        this.$refs.targetElement[this.currentIndex]
      ) {
        const currentTargetElement = this.$refs.targetElement[this.currentIndex]
        if (currentTargetElement && !currentTargetElement.contains(event.target)) {
          this.isDatepickerOpen = false
        }
      }
    },
    selectVisitTime(val, ind) {
      try {
        this.arr[ind].visit_time = val
        this.isDatepickerOpen = false
      } catch (err) {
        console.log('err', err)
      }
    },
    prev() {
      try {
        if (this.pagination.current_page > 1) {
          this.pagination.current_page--
        }
      } catch (err) {
        console.log('err', err)
      }
    },
    next() {
      try {
        if (this.pagination.current_page < this.pagination.total_pages) {
          this.pagination.current_page++
        }
      } catch (err) {
        console.log('err', err)
      }
    },
    async getVisitDetail() {
      try {
        const res = await this.VisitorService.visitDetail({
          visit_id: this.visit_id || this.$route.params.visit_id
        })

        // Populate the main form data
        this.visitorForm.visited_person_company_id = res.visited_person_company_id
        this.visitorForm.visited_person_user_id = res.visited_person_user_id
        this.visitorForm.visited_person_name = res.visited_person_name
        this.visitorForm.building = res.building
        this.isAgree = true //
        // Populate the visitor array 'arr' with the fetched data
        // Since getVisitDetail fetches a single visitor, we put it in the array
        this.arr = [
          {
            visitor_name: res.visitor_name,
            visitor_company_name: res.visitor_company_name,
            visitor_email: res.visitor_email,
            visitor_mobile: res.visitor_mobile,
            visit_date: res.visit_date,
            visit_time: res.visit_time,
            visit_purpose: res.visit_purpose,
            floor: res.floor,
            language: res.language || 'ko'
          }
        ]
        this.formatContactNumber(0) // Format the phone number for the first (and only) visitor
        await this.getFloorById()

        this.$nextTick(() => {
          // this.$refs.signupForm이 존재하는지 확인 후 스크롤 실행
          if (this.$refs.signupForm) {
            this.$refs.signupForm.scrollIntoView({
              behavior: 'smooth', // 부드럽게 스크롤
              block: 'start' // 엘리먼트의 상단을 뷰포트 상단에 맞춤
            })
          }
        })
      } catch (err) {
        console.log('err', err)
      }
    },

    formatContactNumber(index) {
      if (this.arr[index] && this.arr[index].visitor_mobile) {
        let phoneNumber = this.arr[index].visitor_mobile.replace(/\D/g, '')
        if (phoneNumber.length > 11) {
          phoneNumber = phoneNumber.slice(0, 11)
        }
        let formattedPhoneNumber = ''
        if (phoneNumber.length <= 3) {
          formattedPhoneNumber = phoneNumber
        } else if (phoneNumber.length <= 7) {
          formattedPhoneNumber = `${phoneNumber.slice(0, 3)}-${phoneNumber.slice(3)}`
        } else {
          formattedPhoneNumber = `${phoneNumber.slice(0, 3)}-${phoneNumber.slice(
            3,
            7
          )}-${phoneNumber.slice(7)}`
        }
        this.arr[index].visitor_mobile = formattedPhoneNumber
      }
    },
    handleSubmit() {
      // Clear previous validation errors
      this.validationIds = ''
      this.errorMsg = ''
      let hasError = false

      // Validate each visitor in the array
      for (const visitor of this.arr) {
        // Create a full visitor object for validation
        const validationData = {
          ...this.visitorForm,
          ...visitor
          // visitor_mobile: visitor.visitor_mobile.replace(/-/g, '') // Remove hyphens for validation
        }
        this.isAgree = Number(this.visit_id) ? true : this.isAgree
        const { isInvalid, error } = ValidateVisitorApplication(validationData, {
          isAgree: this.isAgree
        })

        if (isInvalid) {
          this.btnName = 'Check'
          this.isOpen = true
          this.validationIds = error
          hasError = true
          break // Stop on the first error
        }
      }

      if (!hasError) {
        this.isConfirm = true
      }
    },
    async requestConfirmation() {
      this.isConfirm = false
      const self = this
      try {
        const visitor_list = this.arr.map((v) => ({
          ...v,
          // visit_date: v.visit_date.split('T')[0],
          visit_date: this.formatDateToYYYYMMDD(v.visit_date),
          visitor_mobile: v.visitor_mobile.replace(/\D/g, '')
        }))

        const data = {
          visited_person_company_id: this.visitorForm.visited_person_company_id.toString(),
          visited_person_user_id: this.visitorForm.visited_person_user_id.toString(),
          visited_person_name: this.visitorForm.visited_person_name,
          building: this.visitorForm.building,
          visitor_list: visitor_list
        }

        const response = await this.VisitorService.multipleVisitorReservation(data)
        self.btnName = 'Confirm'
        self.validationIds = ''
        self.isOpen = true
        self.errorTitle = response.title
        self.errorMsg = response.message || 'Something went wrong'
        window.gtag('event', 'Visitor_Reservation_submission_Form', {
          event_category: 'Visitor Reservation submission',
          event_label: 'Visitor Reservation Form'
        })
      } catch (err) {
        const error = err?.response?.data
        self.btnName = 'Check'
        self.isOpen = true
        self.validationIds = ''
        self.errorTitle = error?.title
        self.errorMsg = error?.message
        window.gtag('event', 'Visitor_Reservation_submission_Form_Failed', {
          event_category: 'Visitor Reservation submission failed',
          event_label: 'Visitor Reservation Form'
        })
      }
    },
    async requestUpdateConfirmation() {
      this.isConfirm = false
      const self = this
      try {
        // Since it's an update, we assume there's only one visitor in the array
        const visitorData = this.arr[0]
        const data = {
          visitor_reservation_id: this.visit_id,
          visitor_name: visitorData.visitor_name,
          visitor_company_name: visitorData.visitor_company_name,
          visitor_email: visitorData.visitor_email,
          visitor_mobile: visitorData.visitor_mobile.replace(/\D/g, ''),
          visit_date:
            typeof visitorData.visit_date === 'string'
              ? visitorData.visit_date.split('T')[0]
              : new Date(visitorData.visit_date).toISOString().split('T')[0],
          visit_time: visitorData.visit_time,
          visit_purpose: visitorData.visit_purpose,
          //   floor: visitorData.floor, // floor is part of visitor data now
          language: visitorData.language
        }

        const response = await this.VisitorService.visitDetailUpdate(data)
        self.btnName = 'Confirm'
        self.validationIds = ''
        self.isOpen = true
        self.errorTitle = response.title
        self.errorMsg = response.message || 'Something went wrong'
        // Redirect after successful update
        // this.$router.push({ name: 'VisitorReservationMain' });
      } catch (err) {
        const error = err?.response?.data
        self.btnName = 'Check'
        self.isOpen = true
        self.validationIds = ''
        self.errorTitle = error?.title
        self.errorMsg = error?.message
      }
    },
    close() {
      try {
        if (this.btnName === 'Check') {
          this.isOpen = false
        } else {
          const goToName = Number(this.visit_id)
            ? 'VisitorReservationInquiryResult'
            : 'VisitorReservationMain'
          this.$router.push({ name: goToName })
        }
      } catch (err) {
        console.log(err)
      }
    },
    async requestVerification() {
      try {
        if (!this.visitorForm.visited_person_name) {
          const valid = {
            InValidPerson: 'InValidPerson'
          }
          this.errorMsg = ''
          this.btnName = 'Check'
          this.isOpen = true

          this.validationIds = valid
          return
        }
        this.VisitorService.verifyVisitor({
          visited_person_company_id: this.visitorForm.visited_person_company_id,
          visited_person_name: this.visitorForm.visited_person_name
        })
          .then((res) => {
            this.visitorForm.visited_person_user_id = res.visited_person_user_id
          })
          .catch((err) => {
            console.log(err)
            this.validationIds = ''
            const error = err?.response?.data
            this.btnName = 'Check'
            this.isOpen = true
            this.error = error

            this.errorTitle = error?.title
            this.errorMsg = error?.message
          })
      } catch (err) {
        console.log(err)
      }
    },
    async getFloorById() {
      if (!this.visitorForm.visited_person_company_id) return
      try {
        const res = await this.CompanyService.getFloorById({
          company_id: this.visitorForm.visited_person_company_id
        })
        this.floorList = res.data.map((el) => {
          return { label: el.floor, value: el.floor }
        })
      } catch (err) {
        console.log(err)
      }
    },
    async initializeData() {
      try {
        const promises = [
          this.CompanyService.getCompanies({
            allow_visitor_reservation: 'y',
            set_order: 'y'
          }),
          this.TenantService.getTenantBuildingList(),
          this.VisitorService.getVisitTime(),
          this.VisitorService.getVisitPurpose()
        ]
        Promise.all(promises)
          .then((results) => {
            this.companyList = results[0].company_list
            this.buildingList = results[1].data
            this.visitPeriod = results[2].data
            this.visitPurpose = results[3].data
            this.pagination.total_pages = Math.ceil(this.visitPeriod?.length / 12)
          })
          .catch((error) => {
            console.error(error)
          })
      } catch (err) {
        console.log(err)
      }
    },
    formatDateToYYYYMMDD(date) {
      if (!date) return null
      // new Date()는 라이브러리가 어떤 형식으로 날짜를 주든 안전하게 Date 객체로 만듭니다.
      const d = new Date(date)
      const year = d.getFullYear()
      const month = String(d.getMonth() + 1).padStart(2, '0') // 월은 0부터 시작하므로 +1, 두 자리로 패딩
      const day = String(d.getDate()).padStart(2, '0') // 두 자리로 패딩
      return `${year}-${month}-${day}`
    }
  },
  async created() {
    this.CompanyService = new CompanyService()
    this.TenantService = new TenantService()
    this.VisitorService = new VisitorService()
    this.AuthenticationService = new AuthenticationService()

    await this.initializeData() // Wait for initial data to load

    const visitIdParam = this.$route.params.visit_id
    if (visitIdParam) {
      this.visit_id = Number(visitIdParam)
      if (this.visit_id > 0) {
        this.breadcrumbData[2].name = 'visitorReservationUpdate' // Breadcrumb 텍스트 변경
        await this.getVisitDetail()
      }
    }
  }
}
</script>

<style scoped>
input[type='radio']:checked + span:before {
  background: #cc6047;
  border-color: #cc6047;
}

/* 연락처 입력 필드 최대 길이 제한을 위한 스타일 추가 */
input[maxlength='13'] {
  width: 100%; /* 필요에 따라 조정 */
}
</style>
