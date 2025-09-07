<template>
  <div>
    <div class="signup-items fitness-signbox gx-pb-48">
      <div class="personal-cmnhead">
        <h3>
          {{ $t('FITNESS.GXPROGRAM.titleOne') }}

          <div class="tooltip" style="margin-bottom: 2px">
            <img src="@/assets/icons/fluent_info-16-filled.svg" @click="isTipOpen = true" />

            <!-- <ul
              class="tooltiptext tooltipRight"
              :style="{
                height: programInfo.description.length < 50 ? '70px' : '170px',
                width: programInfo.description.length < 50 ? '100%' : '300px',
              }"
            >
              <li v-html="programInfo.description"></li>
            </ul> -->
          </div>
        </h3>
      </div>
      <div class="col-row col-form-row">
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsOne.ProgramName') }}</label>
            <p>{{ programInfo.title }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsOne.Dayofweek') }}</label>
            <span v-for="(day, index) in programInfo.program_days" :key="day"
              >{{ day.value }}
              <span v-if="programInfo.program_days?.length !== index + 1">,</span></span
            >
          </div>
        </div>
        <!------------Newly added 03-05-23-->
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsOne.timeinformation') }}</label>
            <p>{{ programInfo.start_time }} ~ {{ programInfo.end_time }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsOne.UsageAmount') }}</label>
            <p>
              {{ $t('FITNESS.GXPROGRAM.labelsOne.KRW') }}
              {{ programInfo.price.toLocaleString('en-US') }}
              {{ $t('FITNESS.GXPROGRAM.labelsOne.permonth') }}
            </p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsOne.DateUse') }}</label>
            <p>{{ programInfo.start_date }} ~ {{ programInfo.end_date }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsOne.ApplicationPeriod') }}</label>
            <p>
              {{ programInfo.application_start_date }} ~
              {{ programInfo.application_end_date }}
            </p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsOne.Application/Numberpeople') }}</label>
            <p>{{ programInfo.applied_nop }} / {{ programInfo.total_nop }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsOne.instructor') }}</label>
            <p>
              {{
                programInfo.instructor
                  ? programInfo.instructor
                  : $t('FITNESS.GXPROGRAM.labelsOne.Noinstructor')
              }}
            </p>
          </div>
        </div>
      </div>
    </div>
    <div class="border"></div>
    <!-- Reservation Informaton -->
    <div class="signup-items" v-if="!isReservationInfoConfirm">
      <div class="personal-cmnhead flex-heading">
        <h3>{{ $t('FITNESS.GXPROGRAM.titleSecond') }}</h3>
        <div class="important-star"><span>*</span>{{ $t('FITNESS.GXPROGRAM.requiredText') }}</div>
      </div>
      <div class="col-row col-form-row">
        <div class="col-6">
          <div class="form-group">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsSecond.name') }} </label>
            <input
              type="text"
              :readonly="true"
              v-model="reservationInfo.name"
              @input="
                reservationInfo.name = reservationInfo.name.replace(
                  /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                  ''
                )
              "
              :placeholder="$t('FITNESS.GXPROGRAM.placeholder.name')"
            />
          </div>
        </div>
        <div class="col-6">
          <div class="form-group">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsSecond.tenantCompany') }}</label>
            <input
              type="text"
              :readonly="true"
              v-model="reservationInfo.company_name"
              @input="
                reservationInfo.company_name = reservationInfo.company_name.replace(
                  /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                  ''
                )
              "
              :placeholder="$t('FITNESS.GXPROGRAM.placeholder.tenantCompany')"
            />
          </div>
        </div>
        <div class="col-6">
          <div class="form-group">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsSecond.email') }} <span>*</span></label>
            <input
              type="text"
              v-model="reservationInfo.email"
              @input="
                reservationInfo.email = reservationInfo.email.replace(
                  /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                  ''
                )
              "
              :placeholder="$t('FITNESS.GXPROGRAM.placeholder.email')"
            />
          </div>
        </div>
        <div class="col-6">
          <div class="form-group">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsSecond.contact') }} <span>*</span></label>
            <input
              type="text"
              onkeypress="return /[0-9]/i.test(event.key)"
              maxlength="11"
              @input="formatContactNumber"
              v-model="contact"
              :placeholder="$t('FITNESS.GXPROGRAM.placeholder.contact')"
            />
          </div>
        </div>
      </div>
      <div class="form_input_check big-check mt-16 checkbox-align">
        <label>
          <input type="checkbox" ref="checkbox" value="check" />
          <span></span>
        </label>
        <span
          class="checkbox-align-txt"
          @click="openTermsBox"
          v-html="$t('FITNESS.GXPROGRAM.labelsSecond.consentText')"
        ></span>
      </div>
      <div class="btn-group mt-60">
        <button type="button" @click="$emit('openList')" class="btn outline outline-red">
          {{ $t('FITNESS.GXPROGRAM.cancelBtn') }}
        </button>
        <button type="button" @click="validateFitnessForm" class="btn">
          {{ $t('FITNESS.GXPROGRAM.nextBtn') }}
        </button>
      </div>
    </div>

    <!--------Fitness Reservation_GX Reservation Confirmation-->
    <div class="signup-items" v-if="isReservationInfoConfirm">
      <div class="personal-cmnhead">
        <h3>{{ $t('FITNESS.GXPROGRAM.titleSecond') }}</h3>
      </div>
      <div class="col-row col-form-row">
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsSecond.name') }}</label>
            <p>{{ reservationInfo.name }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsSecond.tenantCompany') }}</label>
            <p>{{ reservationInfo.company_name }}</p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsSecond.email') }}</label>
            <p>
              <a href="mailto:test1@centropolis.com" target="_blank">{{ reservationInfo.email }}</a>
            </p>
          </div>
        </div>
        <div class="col-6">
          <div class="form-group reservation-result">
            <label>{{ $t('FITNESS.GXPROGRAM.labelsSecond.contact') }}</label>
            <p>
              <a href="callto:01000000000" target="_blank">{{ reservationInfo.mobile }}</a>
            </p>
          </div>
        </div>
      </div>
      <div class="btn-group mt-60">
        <button
          type="button"
          @click="isReservationInfoConfirm = false"
          class="btn outline outline-red"
        >
          {{ $t('FITNESS.GXPROGRAM.beforeBtn') }}
        </button>
        <button type="submit" @click="requestForReservation" class="btn">
          {{ $t('FITNESS.GXPROGRAM.reservationBtn') }}
        </button>
      </div>
    </div>
    <SimpleModal :isOpen="isOpen" :btnName="$t(`MODAL.Check`)" @close="close">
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

    <SimpleModal :isOpen="isTipOpen" :btnName="$t(`MODAL.Check`)" @close="isTipOpen = false">
      <div>
        <h5>{{ $t('FITNESS.tableHeader.Title') }}</h5>
        <div
          :style="{
            height: programInfo.description?.length < 150 ? '70px' : '200px',
            overflowY: programInfo.description?.length < 150 ? '' : 'scroll'
          }"
        >
          <p v-html="programInfo.description"></p>
        </div>
      </div>
    </SimpleModal>

    <TermsUseModal :isOpen="isTermOpen" @close="isTermOpen = false">
      <span v-html="$t('FITNESS.GXPROGRAM.termsUse')"></span>
    </TermsUseModal>
  </div>
</template>

<script>
import AmenitiesService from '../../../services/API/AmenitiesService'
import validateProgramGxReservation from '../../../validations/validateProgramGxReservation'
import SimpleModal from '../../../components/SimpleModal.vue'
import TermsUseModal from '../../../components/TermsUseModal.vue'
import AuthenticationService from '../../../services/API/AuthenticationSevice'
import { store } from '@/store/index'
export default {
  name: 'ConfirmProgramGxReservation',
  props: ['programInfo', 'gxreservationInfo'],
  components: {
    SimpleModal,
    TermsUseModal
  },
  computed: {
    getLangId() {
      return store.getLangId
    }
  },
  watch: {
    getLangId() {
      this.updateProfileData()
    }
  },
  data() {
    return {
      isTermOpen: false,
      contact: '',
      reservationInfo: {
        program_id: '',
        name: '',
        company_name: '',
        email: '',
        mobile: ''
      },
      // programInfo: null,
      errorMsg: '',
      errorTitle: '',
      isTipOpen: false,
      requestStatus: false,
      isOpen: false,
      isAgree: '',
      breadcrumbData: [
        {
          name: 'home',
          navigate: 'Home',
          isChild: ''
        },
        {
          name: 'tenantService',
          navigate: 'TenantServiceHome',
          isChild: 'Home'
        },
        {
          name: 'amenities',
          navigate: '',
          isChild: 'Tenant Service'
        }
      ],
      isReservationInfoConfirm: false,
      validationIds: ''
    }
  },
  methods: {
    openTermsBox(event) {
      if (event.target.tagName.toLowerCase() === 'u') {
        this.isTermOpen = true
      }
    },
    formatContactNumber() {
      // Assuming you want the format (XXX) XXX-XXXX for a US phone number
      const phoneNumber = this.contact.replace(/\D/g, '') // Remove any non-numeric characters
      const formattedPhoneNumber = phoneNumber.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
      this.contact = formattedPhoneNumber
      return formattedPhoneNumber
    },
    async requestForReservation() {
      try {
        let data = {
          // program_id: this.programInfo.id,
          email: this.reservationInfo.email,
          mobile: this.contact.replace(/\D/g, '')
        }
        if (Number(this.$route.params.id)) {
          data.reservation_id = this.$route.params.id
          this.AmenitiesService.updateGxProgram(data)
            .then((res) => {
              this.isOpen = true
              this.validationIds = ''
              this.requestStatus = true
              this.errorTitle = res.title
              this.errorMsg = res.message || 'Something went wrong'
              window.gtag('event', 'Amenties_Fitness_GXprogram_update_form', {
                event_category: 'Amenties Fitness GXprogram Form updation',
                event_label: 'Amenties Fitness GXprogram Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              this.isOpen = true
              this.requestStatus = false
              this.validationIds = ''
              this.errorTitle = error?.title
              this.errorMsg = error?.message
              window.gtag('event', 'Amenties_Fitness_GXprogram_update_form_failed', {
                event_category: 'Amenties Fitness GXprogram Form updation failed',
                event_label: 'Amenties Fitness GXprogram Form'
              })
            })
        } else {
          data.program_id = this.programInfo.id
          this.AmenitiesService.gxProgramReservation(data)
            .then((res) => {
              this.isOpen = true
              this.validationIds = ''
              this.requestStatus = true
              this.errorTitle = res.title
              this.errorMsg = res.message || 'Something went wrong'
              window.gtag('event', 'Amenties_Fitness_GXprogram_submission_form', {
                event_category: 'Amenties Fitness GXprogram Form Submission',
                event_label: 'Amenties Fitness GXprogram Form'
              })
            })
            .catch((err) => {
              const error = err?.response?.data
              this.isOpen = true
              this.requestStatus = false
              this.validationIds = ''
              this.errorTitle = error?.title
              this.errorMsg = error?.message
              window.gtag('event', 'Amenties_Fitness_GXprogram_submission_form_failed', {
                event_category: 'Amenties Fitness GXprogram Form Submission Failed',
                event_label: 'Amenties Fitness GXprogram Form'
              })
            })
        }
      } catch (err) {
        console.log(err)
      }
    },
    close() {
      try {
        if (Object.keys(this.validationIds)?.length || !this.requestStatus) {
          this.isOpen = false
        } else {
          this.$router.push({ name: 'TenantServiceHome' })
          // this.$emit('openList')
        }
      } catch (err) {
        console.log(err)
      }
    },
    async updateProfileData() {
      try {
        this.AuthenticationService.updateProfile().then((response) => {
          const userInfo = ['name', 'email', 'mobile', 'company_name']
          for (const key in this.reservationInfo) {
            if (userInfo.includes(key)) {
              this.reservationInfo[key] = response[key]
              this.contact = response['mobile']
              this.formatContactNumber()
            }
          }
        })
      } catch (err) {
        console.log(err)
      }
    },
    async validateFitnessForm() {
      try {
        if (this.$refs.checkbox.checked) {
          this.isAgree = 'checked'
        } else {
          this.isAgree = ''
        }
        this.reservationInfo.mobile = this.contact
        const { isInvalid, error } = validateProgramGxReservation(this.reservationInfo, {
          isAgree: this.isAgree
        })
        if (isInvalid) {
          this.isOpen = true
          this.validationIds = error
          this.errorMsg = ''
          this.requestStatus = false
        } else {
          this.isReservationInfoConfirm = true
        }
      } catch (err) {
        console.log(err)
      }
    }
  },
  created() {
    this.AmenitiesService = new AmenitiesService()
    this.AuthenticationService = new AuthenticationService()
    this.updateProfileData()
    if (Number(this.$route.params.id)) {
      this.reservationInfo = this.gxreservationInfo
    }
  }
}
</script>
