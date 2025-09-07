<template>
  <div class="inner-wrapper">
    <Breadcrumb :links="breadcrumbData" />
    <div class="cmn-main-gap">
      <div class="small-container">
        <div class="cmn-hdr text-center">
          <h2>{{ $t('MYPAGE.title') }}</h2>
          <h4>{{ $t('MYPAGE.subTitle') }}</h4>
        </div>
        <div class="mb-40">
          <div class="my-page-otr">
            <div :class="user_type !== 'user' ? 'my-page-innr' : 'my-page-innr company-maypage'">
              <div class="my-page-left">
                <figure><img src="@/assets/icons/user.svg" alt="" /></figure>
                <h4 class="mb-8 both">
                  {{ $t('MYPAGE.greet') }}
                  <a @click="$router.push({ name: 'EditInfo' })" class="right-link"
                    >{{ $t('MYPAGE.editMember')
                    }}<img src="@/assets/icons/right-arrow-gray.svg" alt=""
                  /></a>
                </h4>
                <h4>
                  <span>{{ name }}</span
                  >{{ $t('MYPAGE.sir') }}
                </h4>
              </div>
            </div>
            <div :class="user_type !== 'user' ? 'my-page-innr' : 'my-page-innr company-maypage'">
              <div class="my-page-left">
                <figure>
                  <img src="@/assets/icons/buildings.svg" alt="" />
                </figure>
                <h4 class="mb-8 both">
                  {{ $t('MYPAGE.companyName') }}
                  <a
                    v-if="isVisitorManager"
                    @click="$router.push({ name: 'VisitorReservationInquiryResult' })"
                    class="right-link"
                    >방문자 승인 대기:&nbsp;<b>{{ waiting_visitor_approval }}</b
                    >명<img src="@/assets/icons/right-arrow-gray.svg" alt=""
                  /></a>
                </h4>
                <h4>
                  <span>{{ company_name }}</span>
                </h4>
              </div>
            </div>
            <div
              :class="user_type !== 'user' ? 'my-page-innr' : 'my-page-innr company-maypage'"
              v-if="user_type !== 'user'"
            >
              <div class="my-page-left">
                <figure><img src="@/assets/icons/users.svg" alt="" /></figure>
                <h4 class="mb-8 both">
                  {{ $t('MYPAGE.employees') }}

                  <a @click="$router.push({ name: 'EmployeeManagement' })" class="right-link"
                    >{{ $t('MYPAGE.manage') }}
                    <img src="@/assets/icons/right-arrow-gray.svg" alt=""
                  /></a>
                </h4>
                <h4>
                  <span>{{ no_of_employees }}</span
                  >{{ $t('MYPAGE.nop') }}
                </h4>
              </div>
            </div>
          </div>
        </div>
        <div class="serv-otr">
          <div
            :class="user_type !== 'user' ? 'serv-box' : 'serv-box serv-box3 cursor-point'"
            v-if="user_type !== 'user'"
          >
            <a href="https://mretailweb.tmapparking.co.kr" target="_blank">
              <div class="serv-innr">
                <figure><img src="@/assets/icons/car.svg" alt="" /></figure>
                <p>{{ $t('MYPAGE.freeParking') }}</p>
              </div>
            </a>
          </div>
          <div
            :class="
              user_type !== 'user' ? 'serv-box cursor-point' : 'serv-box serv-box3 cursor-point'
            "
            @click="
              $router.push({
                name: 'WellnessReservationHistory',
                query: { tab: 'golf' }
              })
            "
          >
            <div class="serv-innr">
              <figure>
                <img
                  src="@/assets/icons/barbell2.svg"
                  style="margin-top: 6px; margin-bottom: 6px"
                  alt=""
                />
              </figure>
              <p>{{ $t('MYPAGE.wellnessReservationHistory') }}</p>
            </div>
          </div>
          <div
            :class="
              user_type !== 'user' ? 'serv-box cursor-point' : 'serv-box serv-box3 cursor-point'
            "
            @click="
              $router.push({
                name: 'AmenityReservationHistory',
                query: { tab: 'sleepingRoom' }
              })
            "
          >
            <div class="serv-innr">
              <figure>
                <img src="@/assets/icons/document-text.svg" alt="" />
              </figure>
              <p>{{ $t('MYPAGE.amenityReservationHistory') }}</p>
            </div>
          </div>
          <div
            :class="
              user_type !== 'user' ? 'serv-box cursor-point' : 'serv-box serv-box3 cursor-point'
            "
            @click="$router.push({ name: 'VocApplicationDetails' })"
          >
            <div class="serv-innr">
              <figure>
                <img src="@/assets/icons/light-bulb.svg" alt="" />
              </figure>
              <p>{{ $t('MYPAGE.voCapplicationDetails') }}</p>
            </div>
          </div>
        </div>

        <div v-if="nap_room_credit" class="my-vouchers-container">
          <div>
            <div class="col-xs-12 col-lg-6 start-lg">
              {{ $t('MYPAGE.paidSleepingRoomVoucher') }}
            </div>
            <div class="col-xs-12 col-lg-6 end-lg">
              <span class="available-color"
                >{{ nap_room_credit.current_left }}{{ $t('MYPAGE.textPaid') }}</span
              >
              / {{ nap_room_credit.current_total }}{{ $t('MYPAGE.textPaid') }}
              <span v-if="nap_room_credit.next_left !== null">
                ({{ $t('MYPAGE.MEMBERSHIP.sleepingRoomChargedTicket') }}:
                {{ nap_room_credit.next_left }}{{ $t('MYPAGE.textPaid') }})
              </span>
            </div>
          </div>
        </div>

        <!-- <div v-if="nap_room_credit" class="naproom-voucher-section row">
          <div class="col-xs-12 center-xs col-lg-4 start-lg">
            {{ $t('MYPAGE.paidSleepingRoomVoucher') }}
          </div>
          <div class="col-xs-12 center-xs col-lg-8 end-lg">
            {{ nap_room_credit.current_left }}{{ $t('MYPAGE.textPaid') }} /
            {{ nap_room_credit.current_total }}{{ $t('MYPAGE.textPaid') }}
            <span v-if="nap_room_credit.next_left !== null">
              (미사용권: {{ nap_room_credit.next_left }}{{ $t('MYPAGE.textPaid') }})
            </span>
          </div>
        </div> -->

        <div v-if="wellness_contracts" class="my-vouchers-container">
          <div v-for="contract in wellness_contracts" :key="contract.id" class="list-item row">
            <div class="col-xs-12 col-lg-6 start-lg">
              {{ contract.name }}
            </div>

            <div class="col-xs-12 col-lg-6 end-lg">
              <span v-if="contract.type === 'ONE_ON_ONE'">
                {{ $t('MYPAGE.MEMBERSHIP.session') }}:
                <span class="available-color"
                  >{{ contract.sessionQty - contract.exSessionCnt
                  }}{{ $t('MYPAGE.textPaid') }}</span
                >
                / {{ contract.sessionQty }}{{ $t('MYPAGE.textPaid') }}
                <br />
              </span>
              <span v-if="contract.startDate && contract.endDate">
                {{ $t('MYPAGE.MEMBERSHIP.expirationDate') }}:
                <span class="available-color"
                  >{{ formatDate(contract.startDate) }} ~ {{ formatDate(contract.endDate) }}</span
                >

                <span v-if="contract.type === 'MEMBERSHIP'" class="membership-links">
                  <span @click="isGymTermOpen = true" style="cursor: pointer"
                    >{{ $t('MYPAGE.MEMBERSHIP.wellnessMembershipPause') }} >&nbsp;</span
                  >
                  &nbsp; &nbsp;
                  <span @click="isGxTermOpen = true" style="cursor: pointer"
                    >{{ $t('MYPAGE.MEMBERSHIP.wellnessMembershipQuit') }} >&nbsp;</span
                  >
                </span>
              </span>
            </div>
          </div>
        </div>

        <!-- <div v-if="wellness_contracts" class="membership-section">
          <div
            class="membership-contract row"
            v-for="contract in wellness_contracts"
            :key="contract.id"
          >
            <div class="col-xs-12 center-xs col-lg-4 start-lg">{{ contract.name }}</div>
            <div v-if="contract.type === 'MEMBERSHIP'"></div>
            <div class="col-xs-12 center-xs col-lg-8 end-lg">
              <span v-if="contract.status === 'ACTIVE'"
                >사용 기한: {{ formatDate(contract.startDate) }} ~
                {{ formatDate(contract.endDate) }}</span
              >
              <span v-if="contract.status === 'PENDING'"
                >정지 기한: {{ formatDate(contract.waitStartDate) }} ~
                {{ formatDate(contract.waitEndDate) }}</span
              >
              <span v-if="contract.type === 'ONE_ON_ONE'" class="membership-session-qty col-xs-12">
                세션: {{ contract.sessionQty - contract.exSessionCnt }}{{ $t('MYPAGE.textPaid') }} /
                {{ contract.sessionQty }}{{ $t('MYPAGE.textPaid') }}
              </span>
            </div>
          </div>
        </div> -->
      </div>
    </div>
    <TermsOfUseModal
      :isConfirm="isGymTermOpen"
      :confirmBtn="'닫기'"
      @confirm="agreeTerms"
      @close="isGymTermOpen = false"
    >
      <h4 v-html="$t('MYPAGE.MEMBERSHIP.wellnessMembershipPause')" style="text-align: center"></h4>
      <p v-html="termsOfGymUse"></p>
    </TermsOfUseModal>

    <TermsOfUseModal
      :isConfirm="isGxTermOpen"
      :confirmBtn="'닫기'"
      @confirm="agreeTerms"
      @close="isGxTermOpen = false"
    >
      <h4 v-html="$t('MYPAGE.MEMBERSHIP.wellnessMembershipQuit')" style="text-align: center"></h4>
      <p v-html="termsOfGxUse"></p>
    </TermsOfUseModal>
  </div>
</template>

<script>
import Breadcrumb from '@/components/Breadcrumb.vue'
import MypageService from '@/services/API/MypageService'
import ManagerService from '@/services/API/MangerServices'
import AuthenticationService from '@/services/API/AuthenticationSevice'
import MembershipService from '@/services/API/MembershipService'
import TermService from '@/services/API/TermService'
import TermsOfUseModal from '@/components/TermsOfUseModal.vue'

import { store } from '@/store/index'
export default {
  name: 'MyPage',
  components: {
    Breadcrumb,
    TermsOfUseModal
  },
  watch: {
    getLangId() {
      this.updateProfileData()
    }
  },
  computed: {
    getLangId() {
      return store.getLangId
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
          navigate: '',
          isChild: 'Home'
        }
      ],
      isGymTermOpen: false,
      termsOfGymUse: '',
      isGxTermOpen: false,
      termsOfGxUse: '',
      no_of_employees: 0,
      user_type: localStorage.getItem('user_type'),
      isVisitorManager: false,
      name: '',
      company_name: '',
      nap_room_credit: null,
      wellness_contracts: null,
      waiting_visitor_approval: 0
    }
  },
  methods: {
    formatDate(dateStr) {
      if (!dateStr) return ''
      const date = new Date(dateStr)
      if (isNaN(date)) return dateStr
      const yyyy = date.getFullYear()
      const mm = String(date.getMonth() + 1).padStart(2, '0')
      const dd = String(date.getDate()).padStart(2, '0')
      return `${yyyy}. ${mm}. ${dd}`
    },
    getManagerEmployees() {
      try {
        this.ManagerService.managerEmployeeList({ page: 1, limit: 10 }).then((res) => {
          this.no_of_employees = res.total_records
        })
      } catch (err) {
        console.log(err)
      }
    },
    async getMembership() {
      try {
        await this.MembershipService.getMembership().then((res) => {
          this.nap_room_credit = res?.data?.nap_room_credit || null
          this.wellness_contracts = res?.data?.wellness_center_membership?.contracts || null
          console.log('MEMBERSHIP', res)
        })
      } catch (err) {
        console.log(err)
      }
    },
    async updateProfileData() {
      try {
        this.MypageService.updateProfile().then((response) => {
          console.log('user', response)
          this.isVisitorManager =
            response.account_type === 'tenant_manager' ||
            response.account_type === 'tenant_visitor_employee' ||
            response.account_type === 'tenant_conference_visitor_employee' ||
            response.account_type === 'tenant_conference_excutive_visitor_employee' ||
            response.account_type === 'tenant_executive_visitor_employee'
          this.name = response?.name
          this.company_name = response?.company_name
          this.waiting_visitor_approval = response?.waiting_visitor_approval || 0
          console.log('isVisitorManager', this.isVisitorManager)
        })
      } catch (err) {
        console.log(err)
      }
    },

    async fetchTerms() {
      try {
        await this.TermService.getTerm('WELLNESS_SUSPEND').then((res) => {
          this.termsOfGymUse = res.data.content
        })
      } catch (err) {
        console.log(err)
      }
      try {
        await this.TermService.getTerm('WELLNESS_CANCEL').then((res) => {
          this.termsOfGxUse = res.data.content
        })
      } catch (err) {
        console.log(err)
      }
    },
    agreeTerms() {
      this.isGymTermOpen = false
      this.isGxTermOpen = false
    }
  },
  created() {
    this.MypageService = new MypageService()
    this.ManagerService = new ManagerService()
    this.AuthenticationService = new AuthenticationService()
    this.MembershipService = new MembershipService()
    this.TermService = new TermService()
    this.fetchTerms()
    this.updateProfileData()
    if (this.user_type !== 'user') {
      this.getManagerEmployees()
    }
    this.getMembership()
  }
}
</script>

<!-- <style scoped lang="scss">
// 변수 사용 (선택 사항이지만 권장)
$color-silver: #fbfaf6; // 또는 #C0C0C0 등 구체적인 색상 코드
$color-brown: #b9644c; // 또는 #A52A2A 등 구체적인 색상 코드
$spacing-unit: 10px;

.paid-sleeping-ticket-box {
  padding: $spacing-unit * 2; // 20px
  background-color: $color-silver;
  margin: $spacing-unit; // 10px
  margin-top: $spacing-unit * 2.5; // 25px (기존 margin: 10px 보다 우선 적용됨)

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $spacing-unit; // 10px
    padding-bottom: $spacing-unit * 2; // 20px
  }

  // h5 태그에 직접 스타일을 적용하거나, title과 count 클래스에 각각 적용 가능
  // 여기서는 __title과 __count 클래스를 사용한 예시
  &__title {
    // 기본 h5 스타일을 따르거나, 필요한 경우 추가 스타일링
    color: black;
    margin: 0; // h5의 기본 마진 제거 등
    font-size: 1rem;
    font-weight: bold;
  }

  &__count {
    color: $color-brown;
    margin: 0; // h5의 기본 마진 제거 등
    font-size: 1rem;
    font-weight: bold;
  }
}

.naproom-voucher-section {
  margin-top: 24px;
  background-color: #fbfaf7;
  padding: 24px;
}

.membership-section {
  margin-top: 24px;
  background-color: #fbfaf7;
  padding: 24px;
}

.membership-contract {
  padding-bottom: 24px;
  &:not(:first-child) {
    padding-top: 24px;
  }
  &:not(:last-child) {
    border-bottom: 1px solid #e0e0e0; // 원하는 색상으로 변경 가능
  }
}

.membership-session-qty {
  padding-left: 10px;
}
</style> -->

<style scoped>
.both {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.both .right-link {
  margin-left: 4px;
  margin-top: 3px;
  margin-bottom: 2px;
}
.my-page-otr .my-page-innr .my-page-left {
  width: 100%;
}
.my-page-left h4 {
  white-space: nowrap;
}

.my-vouchers-container {
  background-color: #fbfaf6;
  min-height: 92px;
  margin-top: 20px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  border-radius: 2px;
  gap: 16px; /* 각 항목 사이의 간격 */
}

.list-item {
  border-bottom: 1px solid #eee; /* 하단 구분선 */
  padding-bottom: 16px; /* 구분선과의 여백 */
  align-items: center;
  color: #222;
}

.available-color {
  color: #b9644c;
}

/* col-xs-12 기본 스타일이 중앙 정렬이라면 아래는 필요 없을 수 있습니다. */
.col-xs-12 {
  text-align: center;
  margin-bottom: 8px; /* 모바일에서 상하 간격 */
}

.end-lg,
.start-lg {
  margin-bottom: 0;
}

.membership-links {
  display: flex;
  justify-content: flex-end;
  gap: 5px; /* 링크 사이의 간격 */
  font-size: 0.9em;
  color: #888;
  margin-top: 8px;
}

.membership-links a {
  color: inherit;
  text-decoration: none;
}

/* Large screens (lg) 이상일 때 적용 */
@media (min-width: 992px) {
  .start-lg {
    text-align: left;
  }
  .end-lg {
    text-align: right;
  }
}
</style>
