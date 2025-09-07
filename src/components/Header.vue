<!-- eslint-disable vue/no-reserved-component-Names -->
<template>
  <header
    :class="[
      'header-outer',
      $route.meta?.headercolor,
      active ? 'sticky' : '',
      isActive ? 'menuactive' : ''
    ]"
    id="nav"
  >
    <div class="container">
      <div class="header-inner">
        <div class="header-left-area">
          <div class="header-logo">
            <a href="/">
              <img class="logo" src="@/assets/images/header-logo.svg" alt="" />
              <img class="sticky-logo" src="@/assets/images/blk-logo.svg" alt="" />
              <img class="mobile-logo" src="@/assets/images/mobile-logo.svg" alt="" />
            </a>
          </div>
          <div class="header-menu">
            <ul>
              <li
                v-for="(item, index) of menuData"
                :key="index"
                @mouseover="isShow = true"
                @click="isShow = false"
              >
                <a
                  @click="
                    $router.push({
                      name:
                        item.label == 'aboutUs'
                          ? 'About'
                          : item.label == 'Tenants'
                            ? 'RetailMall'
                            : item.label == 'VISITOR'
                              ? 'VisitorReservationMain'
                              : item.label == 'TENANTSERVICE'
                                ? 'TenantServiceHome'
                                : 'NumberInformation'
                    })
                  "
                  >{{ $t(`HEADER.${item.label}.title`) }}</a
                >
                <div class="dropdown-menu" v-show="isShow">
                  <div class="container">
                    <div class="row">
                      <div class="drop-menu-innr">
                        <ul @click="isShow = false">
                          <li>
                            <a @click="$router.push({ name: 'About' })">{{
                              $t(`HEADER.aboutUs.options.buildingOutline`)
                            }}</a>
                          </li>
                          <li>
                            <a @click="$router.push({ name: 'Gallery' })">{{
                              $t(`HEADER.aboutUs.options.Gallery`)
                            }}</a>
                          </li>
                          <li>
                            <a @click="$router.push({ name: 'Location' })">{{
                              $t(`HEADER.aboutUs.options.WayCome`)
                            }}</a>
                          </li>
                          <li>
                            <a @click="$router.push({ name: 'Parking' })">{{
                              $t(`HEADER.aboutUs.options.ParkingInformation`)
                            }}</a>
                          </li>
                          <!-- <li>
                            <a @click="$router.push({ name: 'Amenities' })">{{
                              $t(`HEADER.aboutUs.options.TenantExclusiveAmenities`)
                            }}</a>
                          </li> -->
                          <li>
                            <a
                              @click="
                                $router.push({
                                  name: 'ExecutiveLoungeReservation'
                                })
                              "
                              >{{ $t(`HEADER.aboutUs.options.OtherServices`) }}</a
                            >
                          </li>
                        </ul>
                      </div>
                      <div class="drop-menu-innr">
                        <ul @click="isShow = false">
                          <li>
                            <a @click="$router.push({ name: 'LeaseInquiry' })">{{
                              $t(`HEADER.Tenants.options.LeaseInquiry`)
                            }}</a>
                          </li>
                          <li>
                            <a @click="$router.push({ name: 'RetailMall' })">{{
                              $t(`HEADER.Tenants.options.RetailTenants`)
                            }}</a>
                          </li>
                        </ul>
                      </div>
                      <div class="drop-menu-innr">
                        <ul @click="isShow = false">
                          <li>
                            <a
                              @click="
                                $router.push({
                                  name: 'VisitorReservationApplicaton',
                                  params: { visit_id: 0 }
                                })
                              "
                              >{{ $t(`HEADER.VISITOR.options.VisitorReservationApplication`) }}</a
                            >
                          </li>
                          <li>
                            <a
                              @click="
                                $router.push({
                                  name: 'VisitorReservationInquiryResult'
                                })
                              "
                              >{{ $t(`HEADER.VISITOR.options.VisitorReservationRequestQuery`) }}</a
                            >
                          </li>
                          <li>
                            <a
                              @click="
                                $router.push({
                                  name: 'VisitorReservationApplicaton',
                                  params: { visit_id: 0 }
                                })
                              "
                              >{{
                                $t(`HEADER.VISITOR.options.VisitorGroupReservationApplication`)
                              }}</a
                            >
                          </li>
                        </ul>
                      </div>
                      <div class="drop-menu-innr">
                        <ul @click="isShow = false">
                          <li>
                            <a @click="$router.push('/tenant-service/amenities')">{{
                              $t(`HEADER.TENANTSERVICE.options.Amenity`)
                            }}</a>
                          </li>
                          <li>
                            <a
                              @click="
                                $router.push({
                                  name: isLoggedin ? 'VocHome' : 'Login'
                                })
                              "
                              >{{ $t(`HEADER.TENANTSERVICE.options.VOC`) }}</a
                            >
                          </li>
                          <li>
                            <a @click="$router.push({ name: 'Event' })">{{
                              $t(`HEADER.TENANTSERVICE.options.Event`)
                            }}</a>
                          </li>
                        </ul>
                      </div>
                      <div class="drop-menu-innr">
                        <ul @click="isShow = false">
                          <li>
                            <a @click="$router.push({ name: 'Notice' })">{{
                              $t(`HEADER.community.options.Announcement`)
                            }}</a>
                          </li>
                          <li>
                            <a @click="$router.push({ name: 'Advertisement' })">{{
                              $t(`HEADER.community.options.Advertisement`)
                            }}</a>
                          </li>

                          <li>
                            <a @click="$router.push({ name: 'Community' })">{{
                              $t(`HEADER.community.options.Community`)
                            }}</a>
                          </li>
                          <li>
                            <a @click="$router.push({ name: 'NumberInformation' })">{{
                              $t(`HEADER.community.options.CustomerServiceCenter`)
                            }}</a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
        <div class="header-login-area">
          <div v-if="isLoggedin" class="qr-code desktop-hide">
            <a @click="openMemberQR">
              <img
                src="@/assets/icons/qr-icon.svg"
                alt=""
                :class="{
                  'black-qr': $route.meta?.headercolor === 'wh-header',
                  'white-qr': $route.meta?.headercolor !== 'wh-header'
                }"
              />
            </a>
          </div>
          <div class="login-link">
            <a v-if="!isLoggedin" @click="$router.push({ name: 'Login' })">{{
              $t('HEADER.logIn')
            }}</a>
            <!-- after login -->
            <a v-if="isLoggedin" href="javascript:void(0);" class="toggle" @click="toggleElement"
              >{{ name }} <span><img src="@/assets/icons/select-arrow.svg" alt="" /></span
            ></a>
            <ul
              v-if="isLoggedin"
              class="login-menu"
              ref="elementToHide"
              :class="{ menuopen: active2 }"
              @click.self="onOutsideClick"
            >
              <li class="li1">
                <a @click="navigateDashboard">{{ $t('HEADER.myPage') }}</a>
              </li>
              <li class="li2">
                <a @click="logout">{{ $t('HEADER.logOut') }}</a>
              </li>
            </ul>
          </div>
          <div class="lang-select">
            <select class="form-control" v-model="lang">
              <option v-for="lang in languages" :key="lang.value" :value="lang.value">
                {{ lang.key }}
              </option>
            </select>
          </div>
          <div class="hamburger" @click="isActive = !isActive">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>
      <div class="mobile-menu">
        <Accordion>
          <AccordionItem>
            <template v-slot:accordion-trigger>
              <a @click="$router.push({ name: 'About' })" class="acc-menu-item"
                >ABOUT US <span><img src="@/assets/icons/blk-arrow.svg" alt="" /></span
              ></a>
            </template>
            <template v-slot:accordion-content>
              <ul class="acc-drop-menu" @click="isActive = false">
                <li>
                  <a @click="$router.push({ name: 'About' })">{{
                    $t(`HEADER.aboutUs.options.buildingOutline`)
                  }}</a>
                </li>
                <li>
                  <a @click="$router.push({ name: 'Gallery' })">{{
                    $t(`HEADER.aboutUs.options.Gallery`)
                  }}</a>
                </li>
                <li>
                  <a @click="$router.push({ name: 'Location' })">{{
                    $t(`HEADER.aboutUs.options.WayCome`)
                  }}</a>
                </li>
                <li>
                  <a @click="$router.push({ name: 'Parking' })">{{
                    $t(`HEADER.aboutUs.options.ParkingInformation`)
                  }}</a>
                </li>
                <!-- <li>
                  <a @click="$router.push({ name: 'Amenities' })">{{
                    $t(`HEADER.aboutUs.options.TenantExclusiveAmenities`)
                  }}</a>
                </li> -->
                <li>
                  <a @click="$router.push({ name: 'ExecutiveLoungeReservation' })">{{
                    $t(`HEADER.aboutUs.options.OtherServices`)
                  }}</a>
                </li>
              </ul>
            </template>
          </AccordionItem>
          <AccordionItem>
            <template v-slot:accordion-trigger>
              <a @click="$router.push({ name: 'RetailMall' })" class="acc-menu-item"
                >TENANTS <span><img src="@/assets/icons/blk-arrow.svg" alt="" /></span
              ></a>
            </template>
            <template v-slot:accordion-content>
              <ul class="acc-drop-menu" @click="isActive = false">
                <li>
                  <a @click="$router.push({ name: 'LeaseInquiry' })">{{
                    $t(`HEADER.Tenants.options.LeaseInquiry`)
                  }}</a>
                </li>
                <li>
                  <a @click="$router.push({ name: 'RetailMall' })">{{
                    $t(`HEADER.Tenants.options.RetailTenants`)
                  }}</a>
                </li>
              </ul>
            </template>
          </AccordionItem>

          <AccordionItem>
            <template v-slot:accordion-trigger>
              <a @click="$router.push({ name: 'VisitorReservationMain' })" class="acc-menu-item"
                >VISITOR <span><img src="@/assets/icons/blk-arrow.svg" alt="" /></span
              ></a>
            </template>
            <template v-slot:accordion-content>
              <ul class="acc-drop-menu" @click="isActive = false">
                <li>
                  <a
                    @click="
                      $router.push({
                        name: 'VisitorReservationApplicaton',
                        params: { visit_id: 0 }
                      })
                    "
                    >{{ $t(`HEADER.VISITOR.options.VisitorReservationApplication`) }}</a
                  >
                </li>
                <li>
                  <a @click="$router.push({ name: 'VisitorReservationInquiryResult' })">{{
                    $t(`HEADER.VISITOR.options.VisitorReservationRequestQuery`)
                  }}</a>
                </li>
                <li>
                  <a
                    @click="
                      $router.push({
                        name: 'VisitorReservationApplicaton',
                        params: { visit_id: 0 }
                      })
                    "
                    >{{ $t(`HEADER.VISITOR.options.VisitorGroupReservationApplication`) }}</a
                  >
                </li>
              </ul>
            </template>
          </AccordionItem>
          <AccordionItem>
            <template v-slot:accordion-trigger>
              <a @click="$router.push({ name: 'TenantServiceHome' })" class="acc-menu-item"
                >TENANT SERVICE <span><img src="@/assets/icons/blk-arrow.svg" alt="" /></span
              ></a>
            </template>
            <template v-slot:accordion-content>
              <ul class="acc-drop-menu" @click="isActive = false">
                <li>
                  <a
                    @click="
                      $router.push({
                        name: isLoggedin ? 'AmenitiesHome' : 'Login'
                      })
                    "
                    >{{ $t(`HEADER.TENANTSERVICE.options.Amenity`) }}</a
                  >
                </li>
                <li>
                  <a @click="$router.push({ name: isLoggedin ? 'VocHome' : 'Login' })">{{
                    $t(`HEADER.TENANTSERVICE.options.VOC`)
                  }}</a>
                </li>
                <li>
                  <a @click="$router.push({ name: 'Event' })">{{
                    $t(`HEADER.TENANTSERVICE.options.Event`)
                  }}</a>
                </li>
              </ul>
            </template>
          </AccordionItem>
          <AccordionItem>
            <template v-slot:accordion-trigger>
              <a @click="$router.push({ name: 'NumberInformation' })" class="acc-menu-item"
                >COMMUNITY <span><img src="@/assets/icons/blk-arrow.svg" alt="" /></span
              ></a>
            </template>
            <template v-slot:accordion-content>
              <ul class="acc-drop-menu" @click="isActive = false">
                <li>
                  <a @click="$router.push({ name: 'Notice' })">{{
                    $t(`HEADER.community.options.Announcement`)
                  }}</a>
                </li>
                <li>
                  <a @click="$router.push({ name: 'Advertisement' })">{{
                    $t(`HEADER.community.options.Advertisement`)
                  }}</a>
                </li>

                <li>
                  <a @click="$router.push({ name: 'Community' })">{{
                    $t(`HEADER.community.options.Community`)
                  }}</a>
                </li>
                <li>
                  <a @click="$router.push({ name: 'CustomerComplaints' })">{{
                    $t(`HEADER.community.options.CustomerServiceCenter`)
                  }}</a>
                </li>
              </ul>
            </template>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  </header>
</template>

<script>
import Accordion from '@/components/Accordion.vue'
import AccordionItem from '@/components/AccordionItem.vue'
import { useLanguageStore } from '@/store/languageStore'
import moment from 'moment'
import 'moment/dist/locale/ko'
export default {
  name: 'Header',
  components: {
    Accordion,
    AccordionItem
  },
  watch: {
    lang(val) {
      const languageStore = useLanguageStore()
      languageStore.setLangId(val)
    }
  },
  created() {
    const languageStore = useLanguageStore()
    this.lang = languageStore.currentLang
  },
  data() {
    return {
      lang: 'ko',
      isShow: false,
      languages: [
        {
          name: 'Korean',
          key: 'KOR',
          value: 'ko'
        },
        {
          name: 'English',
          key: 'ENG',
          value: 'en'
        }
      ],
      active: false,
      active2: false,
      isActive: false,
      isLoggedin: localStorage.getItem('access_token'),
      name: localStorage.getItem('name'),
      menuData: [
        {
          label: 'aboutUs',
          access_type: 'read',
          status: false
        },
        {
          label: 'Tenants',
          access_type: 'read',
          status: false
        },
        {
          label: 'VISITOR',
          access_type: 'read',
          status: false
        },
        {
          label: 'TENANTSERVICE',
          access_type: 'read',
          status: false
        },
        {
          label: 'community',
          access_type: 'read',
          status: false
        }
      ]
    }
  },
  methods: {
    toggleElement() {
      this.active2 = !this.active2
      if (this.active2) {
        document.addEventListener('scroll', this.onOutsideClick)
      } else {
        document.removeEventListener('scroll', this.onOutsideClick)
      }
    },
    onOutsideClick(event) {
      if (!this.$refs.elementToHide.contains(event.target)) {
        this.active2 = false
        document.removeEventListener('scroll', this.onOutsideClick)
      }
    },
    navigateDashboard() {
      try {
        this.$router.push({ name: 'MyPage' })
        this.active2 = false
      } catch (err) {
        console.log(err)
      }
    },
    openMemberQR() {
      try {
        this.$router.push({ name: 'MemberQR' })
        this.active2 = false
      } catch (err) {
        console.log(err)
      }
    },
    setLangId(value) {
      const languageStore = useLanguageStore()
      languageStore.setLangId(value || 'ko')
    },
    toggleNavClass() {
      if (this.active == false) {
        return 'nav'
      } else {
        return 'sticky-nav'
      }
    },
    logout() {
      try {
        localStorage.removeItem('access_token')
        localStorage.removeItem('user_id')
        localStorage.removeItem('username')
        localStorage.removeItem('name')
        localStorage.removeItem('gender')
        localStorage.removeItem('account_type')
        localStorage.removeItem('user_type')
        localStorage.removeItem('mobile')
        localStorage.removeItem('email')
        localStorage.removeItem('company_id')
        localStorage.removeItem('company_name')
        localStorage.removeItem('company_name_en')
        localStorage.removeItem('company_name_ko')
        localStorage.removeItem('sleeping_block_status')
        localStorage.removeItem('sleeping_block_date_time')
        localStorage.removeItem('push_alarm')

        localStorage.setItem('lastRoute', this.$router.currentRoute.value.fullPath)
        window.location = '/'
        window.gtag('event', 'Logout_btn_click', {
          event_category: 'button click',
          event_label: 'Logout button click'
        })
      } catch (err) {
        console.log(err)
      }
    }
  },
  mounted() {
    window.document.onscroll = () => {
      let navBar = document.getElementById('nav')
      if (window.scrollY > navBar.offsetTop + 100) {
        this.active = true
      } else {
        this.active = false
      }
    }
  }
}
</script>

<style scoped>
.li1:hover {
  background-color: #ac9573;
}

.li1:hover ~ .li2 {
  background-color: white;
}

.li2:hover {
  background-color: #ac9573;
}

.li2:hover ~ .li1 {
  background-color: white;
}

.white-qr {
  filter: brightness(0) invert(1);
}

.black-qr {
  filter: brightness(0);
}

.desktop-hide {
  display: none;
}

@media (max-width: 768px) {
  .desktop-hide {
    display: block;
  }
}
</style>
