<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="executive-lounge-panel cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('FITNESS.title') }}</h2>
        <h4>{{ $t('FITNESS.subTitle') }}</h4>
      </div>

      <div class="fitness-tab-block">
        <TabWrapper :activeTab="activeTab" @selectedTab="switchTab">
          <Tabs title="fitnessreservation">
            <div class="gx-box mb-0">
              <div v-if="!isProgramConfirm" v-html="$t('FITNESS.FTEVENTProgramInformation')"></div>
              <div class="fitness-table-innr">
                <p class="ft-txt">{{ $t('FITNESS.vatExcluded') }}</p>
                <div class="fitness-table-scroll">
                  <table class="fitness-table">
                    <tbody>
                      <tr>
                        <td rowspan="2">
                          {{ $t('FITNESS.InfoTable.firstRow.ColumnOne') }}
                        </td>
                        <td>
                          {{ $t('FITNESS.InfoTable.firstRow.ColumnTwoValueOne') }}
                        </td>
                        <td>2,000</td>
                        <td></td>
                      </tr>
                      <tr class="fitness-row">
                        <td>
                          {{ $t('FITNESS.InfoTable.firstRow.ColumnTwoValueTwo') }}
                        </td>
                        <td>30,000</td>
                        <td></td>
                      </tr>
                      <tr>
                        <td></td>
                        <td>
                          {{ $t('FITNESS.InfoTable.firstRow.ColumnTwoValueTwo') }}
                        </td>
                        <td>10,000</td>
                        <td></td>
                      </tr>
                      <tr>
                        <td rowspan="2">
                          {{ $t('FITNESS.InfoTable.secondRow.ColumnOne') }}
                        </td>
                        <td>
                          {{ $t('FITNESS.InfoTable.secondRow.ColumnTwoValueTwo') }}
                        </td>
                        <td>27,000</td>
                        <td></td>
                      </tr>
                      <tr>
                        <td>
                          {{ $t('FITNESS.InfoTable.secondRow.ColumnTwoValueThree') }}
                        </td>
                        <td>88,000</td>
                        <td></td>
                      </tr>
                      <tr>
                        <td></td>
                        <td>
                          {{ $t('FITNESS.InfoTable.secondRow.ColumnTwoValueFour') }}
                        </td>
                        <td>10,000</td>
                        <td>
                          {{ $t('FITNESS.InfoTable.secondRow.ColumnThreeValue') }}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <!-- <ConfirmFitnessReservation></ConfirmFitnessReservation> -->
          </Tabs>
          <Tabs title="ReserveGX">
            <div
              class="gx-box"
              v-if="!isProgramConfirm"
              v-html="$t('FITNESS.GXEVENTProgramInformation')"
            ></div>
            <div class="fitness-gx-body" v-if="!isProgramConfirm">
              <div class="personal-cmnhead">
                <h3>{{ $t('FITNESS.tableHeading') }}</h3>
              </div>

              <div class="table-wrapper">
                <table class="table">
                  <thead>
                    <tr>
                      <th>{{ $t('FITNESS.tableHeader.NO') }}</th>
                      <th>{{ $t('FITNESS.tableHeader.Title') }}</th>
                      <th>{{ $t('FITNESS.tableHeader.Dayofweek') }}</th>
                      <th>{{ $t('FITNESS.tableHeader.Yes/Free') }}</th>
                      <th>{{ $t('FITNESS.tableHeader.dateuse') }}</th>
                      <th>{{ $t('FITNESS.tableHeader.applicationperiod') }}</th>
                      <th>
                        {{ $t('FITNESS.tableHeader.Application/Numberpeople') }}
                      </th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody v-if="gxReservationList?.length">
                    <tr v-for="(program, index) in gxReservationList" :key="program.id">
                      <td>{{ gxReservationList?.length - index }}</td>

                      <td>
                        <div class="text-lft uppercase-txt">
                          {{ program.title }}
                        </div>
                      </td>
                      <td>
                        <span v-for="(day, index) in program.program_days" :key="day"
                          >{{ day.value }}
                          <span v-if="program.program_days?.length !== index + 1">,</span></span
                        >
                      </td>
                      <td>
                        {{ program.payment_type }}
                      </td>
                      <td>{{ program.start_date }} ~ {{ program.end_date }}</td>
                      <td>
                        {{ program.application_start_date }} ~
                        {{ program.application_end_date }}
                      </td>
                      <td>{{ program.applied_nop }} / {{ program.total_nop }}</td>
                      <td>
                        <button
                          @click="
                            program.status === 'deadline'
                              ? program.is_modal_shown === 'y'
                                ? (isOpen = true)
                                : (isOpen = false)
                              : confirmReservationInfo(program)
                          "
                          :class="
                            program.status === 'deadline'
                              ? 'btn small outline disable'
                              : 'btn small outline outline-red'
                          "
                        >
                          {{ $t(`FITNESS.GXPROGRAM.${program.status}`) }}
                        </button>
                      </td>
                    </tr>
                  </tbody>
                  <tbody v-else>
                    <tr>
                      <td>{{ $t('TABLE.NORECORD') }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <SimpleModal :isOpen="isOpen" :btnName="$t(`MODAL.Check`)" @close="isOpen = false">
              <p>{{ $t(`FITNESS.GXPROGRAM.deadlineModalMesssage`) }}</p>
            </SimpleModal>
            <div class="pagination" v-if="!programInfo">
              <ul>
                <li
                  :class="
                    pagination.current_page !== 1 && gxReservationList?.length
                      ? 'pagination-enable'
                      : 'pagination-disable'
                  "
                >
                  <a
                    ><img
                      src="@/assets/icons/left-arrow.svg"
                      alt="left"
                      @click="
                        getReservationGXProgramList({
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
                      getReservationGXProgramList({
                        limit: this.pagination.pagination_limit,
                        page: index
                      })
                    "
                    >{{ index }}</a
                  >
                </li>
                <li
                  :class="
                    pagination.current_page !== pagination.total_pages && gxReservationList?.length
                      ? 'pagination-enable'
                      : 'pagination-disable'
                  "
                >
                  <a
                    ><img
                      src="@/assets/icons/right-arrow.svg"
                      alt="right"
                      @click="
                        getReservationGXProgramList({
                          limit: this.pagination.pagination_limit,
                          page: this.pagination.total_pages
                        })
                      "
                  /></a>
                </li>
              </ul>
            </div>

            <ConfirmProgramGxReservation
              v-if="isProgramConfirm"
              :programInfo="programInfo"
              :gxreservationInfo="gxreservationInfo"
              @openList="isProgramConfirm = false"
            ></ConfirmProgramGxReservation>
          </Tabs>
          <Tabs title="PaidPTReservation">
            <div
              class="gx-box"
              v-if="!isProgramConfirm"
              v-html="$t('FITNESS.PTEVENTProgramInformation')"
            ></div>
            <ConfirmPtReservation :ptData="ptData"></ConfirmPtReservation>
          </Tabs>

          <Tabs title="PaidLockerReservation">
            <div
              class="gx-box"
              v-if="!isProgramConfirm"
              v-html="$t('FITNESS.PAIDEVENTProgramInformation')"
            ></div>
            <ConfirmPaidLockerReservation
              :lockerData="paidLockerData"
            ></ConfirmPaidLockerReservation>
          </Tabs>
        </TabWrapper>
      </div>
    </div>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import TabWrapper from '@/components/TabWrapper.vue'
import Tabs from '@/components/Tabs.vue'
import AmenitiesService from '../../../services/API/AmenitiesService'
import ConfirmProgramGxReservation from './ConfirmProgramGxReservation.vue'
import ConfirmPtReservation from './ConfirmPtReservation.vue'
import ConfirmPaidLockerReservation from './ConfirmPaidLockerReservation.vue'
// import ConfirmFitnessReservation from './ConfirmFitnessReservation.vue';
import BannerImage from '@/assets/images/amenities-banner.jpg'
import { store } from '@/store/index'
import SimpleModal from '@/components/SimpleModal.vue'
export default {
  name: 'FitnessReservation',
  components: {
    InnerBanner,
    Breadcrumb,
    Tabs,
    TabWrapper,
    ConfirmProgramGxReservation,
    ConfirmPtReservation,
    ConfirmPaidLockerReservation,
    // ConfirmFitnessReservation,
    SimpleModal
  },
  computed: {
    getLangId() {
      return store.getLangId
    }
  },
  watch: {
    getLangId() {
      this.getReservationGXProgramList({ page: 1, limit: 10 })
    }
  },
  data() {
    return {
      activeTab: 'fitnessreservation',
      banner: BannerImage,
      isProgramConfirm: false,
      isOpen: false,
      gxReservationList: [],
      pagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },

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
      programInfo: null,
      paidLockerData: {
        name: '',
        company_name: '',
        email: '',
        mobile: '',
        used_months: '',
        start_date: ''
      },
      ptData: {
        name: '',
        company_name: '',
        email: '',
        mobile: '',
        usage_time: '',
        reservation_date: '',
        start_time: '',
        end_time: ''
      },
      gxreservationInfo: {
        program_id: '',
        name: '',
        company_name: '',
        email: '',
        mobile: ''
      }
    }
  },
  methods: {
    async getDetailbyId() {
      try {
        if (this.$route.params.category === 'PaidLockerReservation') {
          this.AmenitiesService.getLockerFitnessDetail({
            reservation_id: this.$route.params.id,
            reservation_category: 'locker'
          }).then((res) => {
            this.paidLockerData.name = res.name
            this.paidLockerData.company_name = res.company_name
            this.paidLockerData.mobile = res.mobile
            this.paidLockerData.email = res.email
            this.paidLockerData.start_date = res.start_date
            this.paidLockerData.used_months = res.used_months
          })
        } else if (this.$route.params.category === 'PaidPTReservation') {
          this.AmenitiesService.getPtFitnessDetail({
            reservation_id: this.$route.params.id,
            reservation_category: 'pt'
          }).then((res) => {
            this.ptData.name = res.name
            this.ptData.company_name = res.company_name
            this.ptData.mobile = res.mobile
            this.ptData.email = res.email
            this.ptData.usage_time =
              res.usage_time.split('~')[0].trim() + '~' + res.usage_time.split('~')[1].trim()
            this.ptData.reservation_date = res.reservation_start_date
          })
        } else if (this.$route.params.category === 'ReserveGX') {
          this.AmenitiesService.getGxFitnessDetail({
            reservation_id: this.$route.params.id,
            reservation_category: 'gx'
          }).then(async (res) => {
            console.log('res--->>', res)
            ;(this.gxreservationInfo.program_id = res.id),
              (this.gxreservationInfo.name = res.name),
              (this.gxreservationInfo.company_name = res.company_name),
              (this.gxreservationInfo.email = res.email),
              (this.gxreservationInfo.mobile = res.mobile)
            console.log('gxReservationList', this.gxReservationList, res.program_id)
            setTimeout(() => {
              if (this.gxReservationList.length) {
                this.programInfo = this.gxReservationList.find((el) => el.id === res.program_id)
                console.log('programInfo====>>>>>>', this.programInfo)
                this.isProgramConfirm = true
              }
            }, 1000)
          })
        }
      } catch (err) {
        console.log(err)
      }
    },
    switchTab(tab) {
      try {
        if (Number(this.$route.params.id)) {
          this.$router.push({
            name: 'FitnessReservation',
            params: { id: 0, category: 'fitnessreservation' }
          })
          this.activeTab = tab
        } else {
          this.activeTab = tab
        }
      } catch (err) {
        console.log(err)
      }
    },
    confirmReservationInfo(program) {
      try {
        this.programInfo = program
        this.isProgramConfirm = true
      } catch (err) {
        console.log(err)
      }
    },
    async getReservationGXProgramList(data) {
      try {
        const pagination = {
          page: data.page || 1,
          limit: data.limit || 10
        }
        this.AmenitiesService.getGXProgramList(pagination).then((res) => {
          this.gxReservationList = res?.reservegx_data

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
    this.AmenitiesService = new AmenitiesService()
    this.getReservationGXProgramList({ page: 1, limit: 10 })

    if (Number(this.$route.params.id)) {
      this.activeTab = this.$route.params.category
      this.getDetailbyId()
    }
  }
}
</script>
