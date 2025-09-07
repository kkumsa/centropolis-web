<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="executive-lounge-panel cmn-main-gap">
    <div class="container" v-if="!isConfirmScreen">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('EXECUTIVELOUNGERESERVATION.title') }}</h2>
        <h4>{{ $t('EXECUTIVELOUNGERESERVATION.subTitle') }}</h4>
      </div>

      <div class="gx-box" v-html="$t('EXECUTIVELOUNGERESERVATION.ProgramInformation')"></div>
      <div>
        <div class="signup-items">
          <div class="personal-cmnhead flex-heading">
            <h3>{{ $t('EXECUTIVELOUNGERESERVATION.formTitle') }}</h3>
            <div class="important-star">
              <span>*</span>{{ $t('EXECUTIVELOUNGERESERVATION.requiredText') }}
            </div>
          </div>
          <div class="col-row col-form-row">
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.labels.name') }} </label>
                <input
                  type="text"
                  :readonly="true"
                  v-model="executiveLoungeForm.name"
                  @input="
                    executiveLoungeForm.name = executiveLoungeForm.name.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('EXECUTIVELOUNGERESERVATION.placeholder.name')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.labels.tenantCompany') }}</label>
                <input
                  type="text"
                  :readonly="true"
                  v-model="executiveLoungeForm.company_name"
                  @input="
                    executiveLoungeForm.company_name = executiveLoungeForm.company_name.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('EXECUTIVELOUNGERESERVATION.placeholder.tenantCompany')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.labels.email') }} <span>*</span></label>
                <input
                  type="text"
                  v-model="executiveLoungeForm.email"
                  @input="
                    executiveLoungeForm.email = executiveLoungeForm.email.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('EXECUTIVELOUNGERESERVATION.placeholder.email')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.labels.contact') }} <span>*</span></label>
                <input
                  type="text"
                  onkeypress="return /[0-9]/i.test(event.key)"
                  maxlength="11"
                  v-model="contact"
                  @input="formatContactNumber"
                  :placeholder="$t('EXECUTIVELOUNGERESERVATION.placeholder.contact')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.labels.dateUse') }} <span>*</span></label>
                <VueDatePicker
                  v-model="executiveLoungeForm.reservation_date"
                  utc
                  :disabled="Number(selectedId)"
                  :locale="$t('lang.langId')"
                  :cancelText="$t('datePicker.cancel')"
                  :clearable="false"
                  :selectText="$t('datePicker.select')"
                  :min-date="minDate"
                  :start-date="minDate"
                  :enable-time-picker="false"
                  :placeholder="$t('EXECUTIVELOUNGERESERVATION.placeholder.dateUse')"
                  :disabled-week-days="[6, 0]"
                ></VueDatePicker>
                <!-- <input type="date" :min="minDate" v-model="executiveLoungeForm.reservation_date"
                                    placeholder="YYYY.MM.DD"> -->
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.labels.usageTime') }}<span>*</span></label>
                <select
                  v-model="executiveLoungeForm.type"
                  :disabled="!executiveLoungeForm.reservation_date"
                >
                  <option disabled value="">
                    {{ $t('EXECUTIVELOUNGERESERVATION.placeholder.usageTime') }}
                  </option>
                  <option
                    v-for="slot in timeSlots"
                    :key="slot.value"
                    :value="slot.value"
                    :disabled="!slot.available"
                  >
                    {{ slot.text }}
                  </option>
                </select>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label
                  >{{ $t('EXECUTIVELOUNGERESERVATION.labels.startTime') }} <span>*</span></label
                >
                <select
                  :disabled="executiveLoungeForm.type !== 'manual'"
                  v-model="executiveLoungeForm.start_time"
                >
                  <option disabled value="">
                    {{ $t('EXECUTIVELOUNGERESERVATION.placeholder.startTime') }}
                  </option>
                  <option
                    v-for="start_time in timePeriod"
                    :key="start_time.value"
                    :value="start_time.value"
                  >
                    {{ start_time.value }}
                  </option>
                </select>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label>{{ $t('EXECUTIVELOUNGERESERVATION.labels.endTime') }}<span>*</span></label>
                <select
                  :disabled="
                    executiveLoungeForm.type !== 'manual' || !executiveLoungeForm?.start_time
                  "
                  v-model="executiveLoungeForm.end_time"
                >
                  <option disabled value="">
                    {{ $t('EXECUTIVELOUNGERESERVATION.placeholder.endTime') }}
                  </option>
                  <option
                    v-for="end_time in timePeriod"
                    :key="end_time.value"
                    :value="end_time.value"
                    :disabled="
                      new Date(
                        0,
                        0,
                        0,
                        executiveLoungeForm.start_time.toString().split(':')[0],
                        executiveLoungeForm.start_time.toString().split(':')[1]
                      ).getTime() +
                        2 * 60 * 60 * 1000 >
                      new Date(0, 0, 0, end_time.value.split(':')[0], end_time.value.split(':')[1])
                    "
                  >
                    {{ end_time.value }}
                  </option>
                </select>
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label
                  >{{ $t('EXECUTIVELOUNGERESERVATION.labels.eventPurpose') }} <span>*</span></label
                >
                <input
                  type="text"
                  v-model="executiveLoungeForm.purpose"
                  @input="
                    executiveLoungeForm.purpose = executiveLoungeForm.purpose.replace(
                      /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu,
                      ''
                    )
                  "
                  :placeholder="$t('EXECUTIVELOUNGERESERVATION.placeholder.eventPurpose')"
                />
              </div>
            </div>
            <div class="col-6">
              <div class="form-group">
                <label
                  >{{ $t('EXECUTIVELOUNGERESERVATION.labels.NumberParticipants') }}
                  <span>*</span>
                  <div class="tooltip">
                    <img src="@/assets/icons/tooltip_circle.svg" />
                    <ul class="tooltiptext complaient_category">
                      <li>
                        {{ $t('EXECUTIVELOUNGERESERVATION.toolTipDescriptionParticipants') }}
                      </li>
                    </ul>
                  </div>
                </label>
                <input
                  type="text"
                  v-model="executiveLoungeForm.no_of_participants"
                  onkeypress="return /[0-9]/i.test(event.key)"
                  maxlength="3"
                  :placeholder="$t('EXECUTIVELOUNGERESERVATION.placeholder.NumberParticipants')"
                />
                <!-- <select v-model="executiveLoungeForm.no_of_participants">
                                    <option disabled value="">{{
                                        $t('EXECUTIVELOUNGERESERVATION.placeholder.NumberParticipants') }}
                                    </option>
                                    <option v-for="number in NumberParticipantsList" :key="number.text"
                                        :value="number.text">
                                        {{ number.text }}</option>
                                </select> -->
              </div>
            </div>
            <div class="col-12">
              <div class="form-group">
                <label
                  >{{ $t('EXECUTIVELOUNGERESERVATION.labels.equipment') }}
                  <span>*</span>
                  <div class="tooltip">
                    <img src="@/assets/icons/tooltip_circle.svg" />
                    <ul class="tooltiptext complaient_category">
                      <li>
                        {{
                          $t('EXECUTIVELOUNGERESERVATION.toolTipDescriptionParticipantsEquipments')
                        }}
                      </li>
                    </ul>
                  </div>
                </label>

                <div class="form-group">
                  <ul class="radio-list">
                    <li>
                      <label class="radio-input">
                        <input
                          type="radio"
                          v-model="executiveLoungeForm.isRequest"
                          name="isRequest"
                          value="request"
                          id="request"
                        />
                        <span>{{ $t('EXECUTIVELOUNGERESERVATION.labels.request') }}</span>
                        <span class="checkmark"></span>
                      </label>
                    </li>
                    <li>
                      <label class="radio-input">
                        <input
                          type="radio"
                          v-model="executiveLoungeForm.isRequest"
                          name="isRequest"
                          value=""
                          @input="executiveLoungeForm.equipments = []"
                          id="no_request"
                        />
                        <span>{{ $t('EXECUTIVELOUNGERESERVATION.labels.noRequest') }}</span>
                        <span class="checkmark"></span>
                      </label>
                    </li>
                  </ul>
                </div>
                <ul class="checkbox-list">
                  <li
                    class="form_input_check checkbox-align-box big-check mt-16"
                    v-for="equipment in equipmentsList"
                    :key="equipment.value"
                  >
                    <label>
                      <input
                        type="checkbox"
                        :disabled="!executiveLoungeForm.isRequest"
                        :checked="executiveLoungeForm.equipments.includes(equipment.value)"
                        ref="checkbox"
                        :value="equipment.value"
                        @change="selectEquipments(equipment.value)"
                      />
                      <span :class="!executiveLoungeForm.isRequest ? 'disabled' : ''">{{
                        equipment.text
                      }}</span>
                    </label>
                  </li>
                </ul>
              </div>
            </div>
            <div class="col-12">
              <div class="form-group">
                <label
                  >{{ $t('EXECUTIVELOUNGERESERVATION.labels.paymentMethod') }}
                  <span>*</span>
                  <div class="tooltip">
                    <img src="@/assets/icons/tooltip_circle.svg" />
                    <ul class="tooltiptext complaient_category">
                      <li>
                        {{ $t('EXECUTIVELOUNGERESERVATION.toolTipDescription') }}
                      </li>
                    </ul>
                  </div>
                </label>
                <select v-model="executiveLoungeForm.payment_method">
                  <option disabled value="">
                    {{ $t('EXECUTIVELOUNGERESERVATION.placeholder.paymentMethod') }}
                  </option>
                  <option
                    v-for="Payment in paymentMethodList"
                    :key="Payment.value"
                    :value="Payment.value"
                  >
                    {{ Payment.text }}
                  </option>
                </select>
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
              v-html="$t('EXECUTIVELOUNGERESERVATION.labels.consentText')"
            ></span>
          </div>
          <div class="btn-group mt-60">
            <button type="button" class="btn outline outline-red" @click="isConfirm = true">
              {{ $t('EXECUTIVELOUNGERESERVATION.cancelBtn') }}
            </button>
            <button type="button" class="btn" @click="validateExecutiveForm">
              {{ $t('EXECUTIVELOUNGERESERVATION.nextBtn') }}
            </button>
          </div>
        </div>
      </div>
    </div>
    <ConfirmExecutiveLoungeReservation
      v-if="isConfirmScreen"
      @before="isConfirmScreen = false"
      :reservationData="executiveLoungeForm"
    ></ConfirmExecutiveLoungeReservation>
    <SimpleModal :isOpen="isOpen" :btnName="$t('MODAL.Check')" @close="isOpen = false">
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
      :confirmBtn="$t('CONFIRMATIONMODAL.confirmBtn')"
      :cancelBtn="$t('CONFIRMATIONMODAL.cancelBtn')"
      @confirm="$router.push({ name: 'TenantServiceHome' })"
      @close="isConfirm = false"
    >
      <h5>{{ $t('CONFIRMATIONMODAL.cancelReservationTitle') }}</h5>
      <p>{{ $t('CONFIRMATIONMODAL.cancelReservationDescription') }}</p>
    </ConfirmationModal>
    <TermsUseModal :isOpen="isTermOpen" @close="isTermOpen = false">
      <span v-html="$t('EXECUTIVELOUNGERESERVATION.termsUse')"></span>
    </TermsUseModal>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import validateExecutiveLounge from '../../../validations/validateExecutiveLounge'
import AmenitiesService from '../../../services/API/AmenitiesService'
import VocService from '../../../services/API/VocService'
import SimpleModal from '../../../components/SimpleModal.vue'
import TermsUseModal from '../../../components/TermsUseModal.vue'
import ConfirmationModal from '../../../components/ConfimationModal.vue'
import BannerImage from '@/assets/images/amenities-banner.jpg'
import ConfirmExecutiveLoungeReservation from './ConfirmExecutiveLoungeReservation.vue'
import AuthenticationService from '../../../services/API/AuthenticationSevice'

import { store } from '@/store/index'

export default {
  name: 'AmentiesExecutiveLoungeReservation',
  components: {
    InnerBanner,
    Breadcrumb,
    SimpleModal,
    ConfirmationModal,
    ConfirmExecutiveLoungeReservation,
    TermsUseModal
  },
  computed: {
    minDate() {
      // get today's date and format it as yyyy-mm-dd
      const today = new Date()
      today.setDate(today.getDate() + 14)
      return today.toDateString()
    },
    getLangId() {
      return store.getLangId
    }
  },
  data() {
    return {
      selectedId: '',
      isTermOpen: false,
      banner: BannerImage,
      isConfirmScreen: false,
      isConfirm: false,
      isAgree: '',
      validationIds: '',
      errorTitle: '',
      errorMsg: '',
      isOpen: false,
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
          name: 'amenity',
          navigate: '',
          isChild: 'Tenant Service'
        }
      ],
      contact: '',
      executiveLoungeForm: {
        name: '',
        company_name: '',
        email: '',
        mobile: '',
        type: '',
        start_time: '',
        end_time: '',
        reservation_date: '',
        purpose: '',
        no_of_participants: '',
        payment_method: '',
        equipments: [],
        isRequest: 'request'
      },
      paymentMethodList: [],
      // NumberParticipantsList: [],
      equipmentsList: [],
      timeSlots: [],
      timePeriod: []
    }
  },
  methods: {
    async getDetailbyId() {
      try {
        this.AmenitiesService.getExecutiveLoungeDetail({
          executive_reservation_id: this.$route.params.id
        }).then((res) => {
          this.executiveLoungeForm.name = res.name
          this.executiveLoungeForm.name = res.company_name
          this.executiveLoungeForm.email = res.email
          this.executiveLoungeForm.mobile = res.contact
          setTimeout(() => {
            this.executiveLoungeForm.type = res.type
          }, 1000)

          this.executiveLoungeForm.reservation_date = res.reservation_date
          this.executiveLoungeForm.no_of_participants = res.no_of_participants
          this.executiveLoungeForm.payment_method = res.payment_method
          this.executiveLoungeForm.purpose = res.purpose
          this.executiveLoungeForm.equipments = res.equipments_values.map((el) => el.value)
          if (res.type === 'manual') {
            this.executiveLoungeForm.start_time =
              res.start_time.split(':')[0] + ':' + res.start_time.split(':')[1]
            this.executiveLoungeForm.end_time =
              res.end_time.split(':')[0] + ':' + res.end_time.split(':')[1]
          }
        })
      } catch (err) {
        console.log(err)
      }
    },
    openTermsBox(event) {
      if (event.target.tagName.toLowerCase() === 'u') {
        this.isTermOpen = true
      }
    },
    selectEquipments(value) {
      try {
        if (this.executiveLoungeForm.equipments.includes(value)) {
          const index = this.executiveLoungeForm.equipments.indexOf(value)
          this.executiveLoungeForm.equipments.splice(index, 1)
          console.log('remove', value, index, this.executiveLoungeForm.equipments)
        } else {
          this.executiveLoungeForm.equipments.push(value)
        }
      } catch (err) {
        console.log('err', err)
      }
    },
    async getloungeEquipmentslist() {
      try {
        this.AmenitiesService.loungeEquipmentslist().then((res) => {
          this.equipmentsList = res?.data
        })
      } catch (err) {
        console.log(err)
      }
    },
    async getPaymentMethodList() {
      try {
        this.AmenitiesService.paymentMethodlist().then((res) => {
          this.paymentMethodList = res?.data
        })
      } catch (err) {
        console.log(err)
      }
    },
    // async getnumberofParticipants() {
    //     try {
    //         this.AmenitiesService.numberofParticipants().then((res) => {

    //             this.NumberParticipantsList = res?.data
    //         })
    //     } catch (err) {
    //         console.log(err)
    //     }
    // },
    formatContactNumber() {
      // Assuming you want the format (XXX) XXX-XXXX for a US phone number
      const phoneNumber = this.contact.replace(/\D/g, '') // Remove any non-numeric characters
      const formattedPhoneNumber = phoneNumber.replace(/^(\d{3})(\d{4})(\d{4})$/, '$1-$2-$3')
      this.contact = formattedPhoneNumber
      return formattedPhoneNumber
    },
    async validateExecutiveForm() {
      try {
        if (this.$refs.checkbox.checked) {
          this.isAgree = 'checked'
        } else {
          this.isAgree = ''
        }
        this.executiveLoungeForm.mobile = this.contact
        const { isInvalid, error } = validateExecutiveLounge(this.executiveLoungeForm, {
          isAgree: this.isAgree
        })
        if (isInvalid) {
          this.isOpen = true
          this.validationIds = error
          this.errorMsg = ''
        } else {
          this.isConfirmScreen = true
          // this.executiveLoungeForm.mobile = this.contact.replace(/\D/g, '');
          // this.executiveLoungeForm.reservation_date = this.executiveLoungeForm.reservation_date.split('T')[0]
          // this.$store.dispatch({
          //     type: 'TenantService/setReservationExecutiveFormData',
          //     value: this.executiveLoungeForm
          // })
          // this.$router.push({ name: 'ConfirmExecutiveLoungeReservation' })
        }
      } catch (err) {
        console.log(err)
      }
    },
    async getTimeSlots() {
      try {
        this.AmenitiesService.loungeTimeSlots({
          reservation_date: this.executiveLoungeForm.reservation_date.split('T')[0]
        }).then((res) => {
          this.timeSlots = res?.data
        })
      } catch (err) {
        console.log(err)
      }
    },
    async setStartend_time(value) {
      if (value !== 'manual') {
        const slot = this.timeSlots?.filter((el) => el.value === value)[0]
        console.log('executiveLoungeForm', value, this.timeSlots, slot)
        this.executiveLoungeForm.start_time = slot.start_time
        this.executiveLoungeForm.end_time = slot.end_time
        this.timePeriod.push({ value: slot.start_time }, { value: slot.end_time })
      } else {
        this.getTimePeriod()
        this.executiveLoungeForm.start_time = ''
        this.executiveLoungeForm.end_time = ''
      }
    },
    async getTimePeriod() {
      try {
        await this.AmenitiesService.getLoungeTime().then((res) => {
          this.timePeriod = res?.list
        })
      } catch (err) {
        console.log('err', err)
      }
    },
    async updateProfileData() {
      try {
        this.AuthenticationService.updateProfile().then((response) => {
          const userInfo = ['name', 'email', 'mobile', 'company_name']
          for (const key in this.executiveLoungeForm) {
            if (userInfo.includes(key)) {
              this.executiveLoungeForm[key] = response[key]
            }
            this.contact = response['mobile']
            this.formatContactNumber()
          }
        })
      } catch (err) {
        console.log(err)
      }
    }
  },

  created() {
    this.AmenitiesService = new AmenitiesService()
    this.AuthenticationService = new AuthenticationService()
    this.VocService = new VocService()
    // this.getTimeSlots()
    this.getTimePeriod()
    this.updateProfileData()
    this.getPaymentMethodList()
    // this.getnumberofParticipants()
    this.getloungeEquipmentslist()
    if (this.$route.params.id) {
      this.selectedId = this.$route.params.id
      this.getDetailbyId()
    }
  },
  watch: {
    'executiveLoungeForm.type'(val) {
      this.setStartend_time(val)
    },
    'executiveLoungeForm.reservation_date'() {
      this.getTimeSlots()
      this.executiveLoungeForm.type = ''
      this.executiveLoungeForm.start_time = ''
      this.executiveLoungeForm.end_time = ''
    },
    getLangId() {
      this.getTimeSlots()
      this.getTimePeriod()
      this.updateProfileData()
      this.getPaymentMethodList()
      // this.getnumberofParticipants()
      this.getloungeEquipmentslist()
      if (Number(this.$route.params.id)) {
        this.getDetailbyId()
      }
    }
  }
}
</script>
