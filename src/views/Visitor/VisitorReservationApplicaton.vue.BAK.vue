@ -1,927 +1,930 @@
<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Visitor" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="visitor-main-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('VISITOR.VISITORFORM.pageTitle') }}</h2>
        <h4>{{ $t('VISITOR.VISITORFORM.pageSubTitle') }}</h4>
      </div>

      <div class="gx-box" v-html="$t('VISITOR.VISITORFORM.ProgramInformation')"></div>
      <div>
        <div class="signup-lease-cmn-body">
          <div class="signup-items">
            <div class="personal-cmnhead top-cmnhead">
              <h3>{{ $t('VISITOR.VISITORFORM.consentTitle') }}</h3>
              <h4>{{ $t('VISITOR.VISITORFORM.consentSubTitle') }}</h4>
            </div>
            <!-- <div class="personal-inform" v-html="$t('VISITOR.VISITORFORM.consentDescription')">
                        </div> -->
            <ConsentDescription />
            <div class="form_input_check big-check">
              <label>
                <input type="checkbox" v-model="isAgree" value="y" />
                <span>{{ $t('VISITOR.VISITORFORM.checkBoxText') }}</span>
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
                  <label
                    >{{ $t('VISITOR.VISITORFORM.labelsPerson.tenantCompany') }}
                    <span>*</span></label
                  >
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
                  <label
                    >{{ $t('VISITOR.VISITORFORM.labelsPerson.visitBuilding') }}
                    <span>*</span></label
                  >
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
          <!-- <div>Test</div> -->

          <div class="signup-items" v-for="(ele, ind) in arr" :key="ind">
            <div class="personal-cmnhead flex-heading">
              <h3>
                <span>{{ ind + 1 }}</span
                >.
                {{ $t('VISITOR.VISITORFORM.formVisitorTitle') }}
              </h3>
              <div class="important-star">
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
                  <label
                    >{{ $t('VISITOR.VISITORFORM.labelsVisitor.visitorName') }} <span>*</span></label
                  >
                  <input
                    type="text"
                    v-model="ele.visitor_name"
                    onkeypress="return /^[^0-9]+$/i.test(event.key)"
                    @input="
                      visitorForm.visitor_name = visitorForm.visitor_name.replace(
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
                      visitorForm.visitor_company_name = visitorForm.visitor_company_name.replace(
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
                      visitorForm.visitor_email = visitorForm.visitor_email.replace(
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
                  <label
                    >{{ $t('VISITOR.VISITORFORM.labelsVisitor.contact') }}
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
                    maxlength="11"
                    v-model="ele.visitor_mobile"
                    @input="formatContactNumber"
                    :placeholder="$t('VISITOR.VISITORFORM.placeholderVisitor.contact')"
                  />
                </div>
              </div>
              <div class="col-6">
                <div class="form-group">
                  <label
                    >{{ $t('VISITOR.VISITORFORM.labelsVisitor.dateVisit') }} <span>*</span></label
                  >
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
                  <!-- <input type="date" :min="minDate" v-model="visitorForm.visit_date"
                                        placeholder="YYYY.MM.DD" /> -->
                </div>
              </div>
              <div class="col-6" ref="targetElement">
                <div class="form-group visit-timesec">
                  <label
                    >{{ $t('VISITOR.VISITORFORM.labelsVisitor.visitTime') }} <span>*</span></label
                  >
                  <!-- <select v-model="visitorForm.visit_time">
                                        <option value="" disabled>{{
                                            $t('VISITOR.VISITORFORM.placeholderVisitor.visitTime') }}</option>
                                        <option v-for="time in visitPeriod" :key="time" :value="time">{{ time }}</option>
                                    </select> -->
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
                          visitorForm.visit_time === visit_time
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
                  <label
                    >{{ $t('VISITOR.VISITORFORM.labelsPerson.landingFloor') }}<span>*</span></label
                  >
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
            <button type="button" @click="requestAddVisitor" class="btn">
              {{ $t('VISITOR.VISITORFORM.visitorReservationApplicationBtn') }}
            </button>
          </div>
          <!-- } )} -->
          <!-- <div>Test</div> -->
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
      @confirm="requestConfirmation"
      @close="isConfirm = false"
    >
      <h5>{{ $t('CONFIRMATIONMODAL.visitReservationDescription') }}</h5>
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
        floor: '',
        visitor_name: '',
        visitor_company_name: '',
        visitor_email: '',
        visitor_mobile: '',
        visit_date: '',
        visit_time: '',
        visit_purpose: '',
        language: 'ko'
      },
      companyList: [],
      buildingList: [],
      floorList: [],
      visitPeriod: [],
      visitPurpose: []
    }
  },
  mounted() {
    // console.log('Page mounted')
    if (localStorage.getItem('name')) {
      this.updateProfileData()
    }
    // Attach the event listener
    console.log('1')
    window.addEventListener('click', this.handleOutsideClick)
  },
  beforeUnmount() {
    // Remove the event listener
    window.removeEventListener('click', this.handleOutsideClick)
  },
  methods: {
    async funcTest(e) {
      console.log('e', e)
    },
    async updateProfileData() {
      try {
        this.AuthenticationService.updateProfile().then(async (response) => {
          await (this.visitorForm.visited_person_company_id = response?.company_id),
            await (this.visitorForm.visited_person_user_id = response?.user_id),
            (this.visitorForm.visited_person_name = response?.name),
            // (this.visitorForm.building = response?.building)
            (this.visitorForm.building = response?.building_key)

          this.getFloorById()
        })
      } catch (err) {
        console.log(err)
      }
    },
    handlePaste(event, key) {
      // Prevent default paste behavior
      event.preventDefault()

      // Get the pasted text from the clipboard
      const pastedText = (event.clipboardData || window.clipboardData).getData('text')

      // Process the pasted text (remove emojis)
      const sanitizedText = pastedText.replace(/[\uD800-\uDFFF]./g, '')

      // Update the text input
      this[key] = sanitizedText

      // If you want to allow only alphabets and spaces, you can modify the regex
      // this.textInput = sanitizedText.replace(/[^a-zA-Z\s]/g, '');
    },
    filterCharacters() {
      // Replace special characters using a regular expression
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
      // this.$refs.targetElement가 배열인지, 그리고 currentIndex가 유효한지 확인
      if (
        Array.isArray(this.$refs.targetElement) &&
        this.currentIndex !== null &&
        this.currentIndex >= 0 &&
        this.$refs.targetElement[this.currentIndex]
      ) {
        const currentTargetElement = this.$refs.targetElement[this.currentIndex] // 해당 인덱스의 DOM 요소 가져오기
        // 현재 요소가 존재하고, 클릭된 요소(event.target)가 현재 요소 내부에 포함되지 않는 경우
        if (currentTargetElement && !currentTargetElement.contains(event.target)) {
          this.isDatepickerOpen = false // 시간 선택 팝업 닫기
          console.log('Clicked outside the target element for index:', this.currentIndex)
        }
      }
    },
    selectVisitTime(val, ind) {
      try {
        this.arr[ind].visit_time = val
        // this.visitorForm.visit_time = val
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
        console.log('dd', this.pagination.current_page, this.pagination.total_pages)
        if (this.pagination.current_page < this.pagination.total_pages) {
          this.pagination.current_page++
        }
      } catch (err) {
        console.log('err', err)
      }
    },
    async getVisitDetail() {
      try {
        this.VisitorService.visitDetail({
          visit_id: this.visit_id || this.$route.params.visit_id
        }).then((res) => {
          console.log('res', res)
          this.visitorForm = res
          this.contact = res?.visitor_mobile
          this.formatContactNumber()
          this.getFloorById()
          // this.visitorForm.visited_person_user_id = res?.visited_person_user_id;
          // this.visitorForm.visited_person_name = res?.visited_person_name;
          // this.visitorForm.building = res?.building;
          // this.visitorForm.floor = res?.floor;
        })
      } catch (err) {
        console.log('err', err)
      }
    },
    formatContactNumber() {
      console.log('cantact', this.contact)
      // Assuming you want the format (XXX) XXX-XXXX for a US phone number
      const phoneNumber = this.contact.replace(/\D/g, '') // Remove any non-numeric characters
      console.log('phoneNumber', phoneNumber)
      const formattedPhoneNumber = phoneNumber.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
      console.log('formattedPhoneNumber', formattedPhoneNumber)
      this.contact = formattedPhoneNumber
      return formattedPhoneNumber
    },
    requestConfirmation() {
      try {
        this.isConfirm = false
        if (Number(this.visit_id)) {
          this.requestUpdateConfirmation()
          return 1
        }
        var self = this
        this.visitorForm.visit_date = this.visitorForm.visit_date.split('T')[0]
        this.visitorForm.visitor_mobile = this.contact.replace(/\D/g, '')

        const data = {
          visited_person_company_id: this.visitorForm.visited_person_company_id.toString(),
          visited_person_user_id: this.visitorForm.visited_person_user_id.toString(),
          visited_person_name: this.visitorForm.visited_person_name,
          building: this.visitorForm.building,
          // floor: this.visitorForm.floor,
          visitor_list: this.arr
        }
        this.VisitorService.multipleVisitorReservation(data)
          .then((response) => {
            // console.log(response)
            self.btnName = 'Confirm'
            self.validationIds = ''
            self.isOpen = true
            self.errorTitle = response.title
            self.errorMsg = response.message || 'Something went wrong'
            window.gtag('event', 'Visitor_Reservation_submission_Form', {
              event_category: 'Visitor Reservation submission',
              event_label: 'Visitor Reservation Form'
            })
          })
          .catch((err) => {
            const error = err?.response?.data
            self.btnName = 'Check'
            self.isOpen = true
            self.error = error
            self.validationIds = ''
            self.errorTitle = error?.title
            self.errorMsg = error?.message
            window.gtag('event', 'Visitor_Reservation_submission_Form_Failed', {
              event_category: 'Visitor Reservation submission failed',
              event_label: 'Visitor Reservation Form'
            })
          })
      } catch (err) {
        console.log(err)
      }
    },
    requestUpdateConfirmation() {
      try {
        this.isConfirm = false
        const data = {
          visitor_name: this.visitorForm.visitor_name,
          visitor_company_name: this.visitorForm.visitor_company_name,
          visitor_email: this.visitorForm.visitor_email,
          visitor_mobile: this.contact.replace(/\D/g, ''),
          visit_date: this.visitorForm.visit_date.split('T')[0],
          visit_time: this.visitorForm.visit_time,
          visit_purpose: this.visitorForm.visit_purpose,
          visitor_reservation_id: this.visit_id,
          language: this.visitorForm.language
        }

        this.VisitorService.visitDetailUpdate(data)
          .then((response) => {
            // console.log(response)
            self.btnName = 'Confirm'
            self.validationIds = ''
            self.isOpen = true
            self.errorTitle = response.title
            self.errorMsg = response.message || 'Something went wrong'
            this.$router.push({ name: 'VisitorReservationMain' })
          })
          .catch((err) => {
            const error = err?.response?.data
            self.btnName = 'Check'
            self.isOpen = true
            self.error = error
            self.validationIds = ''
            self.errorTitle = error?.title
            self.errorMsg = error?.message
          })
      } catch (err) {
        console.log(err)
      }
    },
    // multipleVisitorReservationFunction() {
    //   try {
    //     this.isConfirm = false
    //     const data = {
    //       visited_person_company_id: this.visitorForm.visited_person_company_id,
    //       visited_person_user_id: this.visitorForm.visited_person_user_id,
    //       visited_person_name: this.visitorForm.visited_person_name,
    //       building: this.visitorForm.building,
    //       // floor: this.visitorForm.floor,
    //       visitor_list: this.arr
    //     }

    //     this.VisitorService.multipleVisitorReservation(data)
    //       .then((response) => {
    //         // console.log(response)
    //         self.btnName = 'Confirm'
    //         self.validationIds = ''
    //         self.isOpen = true
    //         self.errorTitle = response.title
    //         self.errorMsg = response.message || 'Something went wrong'
    //         this.$router.push({ name: 'VisitorReservationMain' })
    //       })
    //       .catch((err) => {
    //         const error = err?.response?.data
    //         self.btnName = 'Check'
    //         self.isOpen = true
    //         self.error = error
    //         self.validationIds = ''
    //         self.errorTitle = error?.title
    //         self.errorMsg = error?.message
    //       })
    //   } catch (err) {
    //     console.log(err)
    //   }
    // },
    async requestAddVisitor() {
      console.log('arr', this.arr)
      const a = await this.arr.map((ele) => {
        return { ...ele, visit_date: ele.visit_date.split('T')[0] }
      })
      this.arr = a
      let err = false
      await a.forEach((obj) => {
        // console.log('obj', obj)
        try {
          // this.visitorForm.visitor_mobile = this.contact
          // const { isInvalid, error } = ValidateVisitorApplication(this.visitorForm, {
          const { isInvalid, error } = ValidateVisitorApplication(
            {
              ...obj,
              visitor_mobile: obj.visitor_mobile.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3'),
              visited_person_company_id: this.visitorForm.visited_person_company_id,
              visited_person_user_id: this.visitorForm.visited_person_user_id,
              visited_person_name: this.visitorForm.visited_person_name,
              building: this.visitorForm.building
              // floor: this.visitorForm.floor
            },
            {
              isAgree: this.isAgree
            }
          )
          console.log('isInvalid, error', isInvalid, error)
          if (isInvalid) {
            err = true
            this.btnName = 'Check'
            this.isOpen = true
            this.validationIds = error
            this.errorMsg = ''
            console.log(error)
          } else {
            // this.isConfirm = true
          }
        } catch (err) {
          console.log(err)
        }
      })
      if (!err) {
        this.isConfirm = true
      }
    },
    close() {
      try {
        if (this.btnName === 'Check') {
          this.isOpen = false
        } else {
          this.$router.push({ name: 'VisitorReservationMain' })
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
      console.log('floor Api called')
      try {
        console.log('hello', this.visitorForm)
        this.CompanyService.getFloorById({
          company_id: this.visitorForm.visited_person_company_id
        })
          .then((res) => {
            this.floorList = res.data.map((el) => {
              return { label: el.floor, value: el.floor }
            })
          })
          .catch((err) => {
            console.log(err)
          })
      } catch (err) {
        console.log(err)
      }
    },
    initializeData() {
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
            console.log(results[0])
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
    }
  },
  created() {
    this.CompanyService = new CompanyService()
    this.TenantService = new TenantService()
    this.VisitorService = new VisitorService()
    this.AuthenticationService = new AuthenticationService()
    this.visit_id = this.$route.params.visit_id
    if (Number(this.visit_id) || Number(this.$route.params.visit_id)) {
      this.getVisitDetail()
    }

    this.initializeData()
    // this.getFloorById()
  }
}
</script>

<style scoped>
input[type='radio']:checked + span:before {
  background: #cc6047;
  border-color: #cc6047;
}
</style>
