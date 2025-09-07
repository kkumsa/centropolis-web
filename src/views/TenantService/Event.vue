<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" />
  <div class="notice-sec cmn-main-gap">
    <div class="container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('EVENT.subTitle') }}</h2>
        <h4>{{ $t('EVENT.title') }}</h4>
      </div>
      <div v-show="!isProgramConfirm" class="personal-cmnhead">
        <h3>{{ $t('EVENT.tableHeading') }}</h3>
      </div>
      <div v-if="!isProgramConfirm" class="table-wrapper">
        <table class="table">
          <thead>
            <tr>
              <th>{{ $t('EVENT.tableHeader.NO') }}</th>
              <th>{{ $t('EVENT.tableHeader.Title') }}</th>
              <th>{{ $t('EVENT.tableHeader.Dayofweek') }}</th>
              <th>{{ $t('EVENT.tableHeader.Paid/Free') }}</th>
              <th>{{ $t('EVENT.tableHeader.dateuse') }}</th>
              <th>{{ $t('EVENT.tableHeader.applicationperiod') }}</th>
              <th>{{ $t('EVENT.tableHeader.Application/Numberpeople') }}</th>
              <th></th>
            </tr>
          </thead>
          <tbody v-if="eventReservationList?.length">
            <tr v-for="(program, index) in eventReservationList" :key="program.id">
              <td>{{ eventReservationList?.length - index }}</td>

              <td>
                <div class="text-lft uppercase-txt">{{ program.title }}</div>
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
      <div class="pagination" v-if="!programInfo">
        <ul>
          <li
            :class="
              pagination.current_page !== 1 && eventReservationList?.length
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
              pagination.current_page !== pagination.total_pages && eventReservationList?.length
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

      <ConfirmProgramEventReservation
        v-if="isProgramConfirm"
        :programInfo="programInfo"
        @openList="isProgramConfirm = false"
      >
      </ConfirmProgramEventReservation>
    </div>
  </div>
  <SimpleModal :isOpen="isOpen" :btnName="$t(`MODAL.Check`)" @close="isOpen = false">
    <p>{{ $t(`FITNESS.GXPROGRAM.deadlineModalMesssage`) }}</p>
  </SimpleModal>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import EventManagementService from '@/services/API/EventManagementService'
import { store } from '@/store/index'
import SimpleModal from '@/components/SimpleModal.vue'
import ConfirmProgramEventReservation from './ConfirmProgramEventReservation.vue'
import BannerImage from '@/assets/images/community-banner.jpg'
export default {
  // eslint-disable-next-line vue/multi-word-component-names
  name: 'Notice',
  components: {
    InnerBanner,
    Breadcrumb,
    SimpleModal,
    ConfirmProgramEventReservation
  },
  computed: {
    getLangId() {
      return store.getLangId
    }
  },

  data() {
    return {
      banner: BannerImage,
      search: '',
      isOpen: false,
      programInfo: null,
      isProgramConfirm: false,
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
          name: 'Event',
          navigate: '',
          isChild: 'Event'
        }
      ],

      totalrecords: '',
      pagination: {
        current_page: 1,
        pagination_limit: 10,
        total_pages: 0,
        total_records: 0
      },
      noticeList: [],
      eventReservationList: [],
      filterTitle: '',
      isLoggedin: localStorage.getItem('access_token')
    }
  },

  created() {
    this.eventManagementService = new EventManagementService()
  },
  watch: {
    'pagination.pagination_limit'(val) {
      this.noticeManagementList({ limit: val, page: 1 })
    },
    getLangId() {
      this.noticeManagementList({
        limit: this.pagination.pagination_limit,
        page: 1
      })
    }
  },
  mounted() {
    this.noticeManagementList({
      limit: this.pagination.pagination_limit,
      page: 1
    })
  },

  methods: {
    async noticeManagementList(data) {
      try {
        const pagination = {
          page: data.page || 1,
          limit: data.limit || 10
        }
        this.eventManagementService.getEventManagementList(pagination).then((res) => {
          console.log(res)
          this.eventReservationList = res?.reserve_data

          this.setPagination(res)
        })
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
    setPagination(data) {
      this.pagination.current_page = data.current_page
      this.pagination.total_pages = data.total_pages
      this.pagination.total_records = data.total_records
      this.pagination.pagination_limit = data.pagination_limit
    }
  }
}
</script>
