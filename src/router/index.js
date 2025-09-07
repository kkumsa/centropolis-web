import { createRouter, createWebHistory } from 'vue-router'
import AmenityRoutes from '@/router/AmenityRoutes.js'
import Home from '@/views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/:pathMatch(.*)*',
      component: () => import('@/views/Error.vue')
    },
    AmenityRoutes,
    {
      path: '/',
      name: 'Home',
      component: Home
    },
    {
      path: '/about',
      name: 'About',
      component: () => import('@/views/AboutUs/About.vue')
    },
    {
      path: '/gallery',
      name: 'Gallery',
      component: () => import('@/views/AboutUs/Gallery.vue')
    },
    {
      path: '/location',
      name: 'Location',
      component: () => import('@/views/AboutUs/Location.vue')
    },
    {
      path: '/parking',
      name: 'Parking',
      component: () => import('@/views/AboutUs/Parking.vue')
    },
    {
      path: '/amenities',
      name: 'Amenities',
      component: () => import('@/views/AboutUs/Amenities.vue')
    },
    {
      path: '/executive-lounge-reservation',
      name: 'ExecutiveLoungeReservation',
      component: () => import('@/views/AboutUs/ExecutiveLoungeReservation.vue')
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/LoginPages/Login.vue'),
      meta: {
        headercolor: 'wh-header'
      }
    },
    {
      path: '/signup',
      name: 'SignUp',
      component: () => import('@/views/LoginPages/SignUp.vue'),
      meta: {
        headercolor: 'wh-header'
      }
    },
    {
      path: '/findid/:tab',
      name: 'FindId',
      component: () => import('@/views/LoginPages/FindId.vue'),
      meta: {
        headercolor: 'wh-header'
      }
    },
    {
      path: '/lease-inquiry',
      name: 'LeaseInquiry',
      component: () => import('@/views/Tenants/LeaseInquiry.vue')
    },
    {
      path: '/retail-mall',
      name: 'RetailMall',
      component: () => import('@/views/Tenants/RetailMall.vue')
    },
    {
      path: '/retail-mall-mbl',
      name: 'RetailMallMobileView',
      component: () => import('@/views/Tenants/RetailMallMobileView.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/retail-mall-detail-menu-o/:id',
      name: 'RetailMallDetailMenuO',
      component: () => import('@/views/Tenants/RetailMallDetailMenuO.vue')
    },
    {
      path: '/retail-mall-detail-menu-o-mbl/:id',
      name: 'RetailMallDetailMenuOMobileView',
      component: () => import('@/views/Tenants/RetailMallDetailMenuOMobileView.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/notice-details/:id',
      name: 'NoticeDetails',
      component: () => import('@/views/infoManagement/NoticeDetails.vue')
    },
    {
      path: '/notice',
      name: 'Notice',
      component: () => import('@/views/infoManagement/Notice.vue')
    },
    {
      path: '/event',
      name: 'Event',
      component: () => import('@/views/TenantService/Event.vue')
    },
    {
      path: '/community',
      name: 'Community',
      component: () => import('@/views/infoManagement/Community.vue')
    },
    {
      path: '/community-detail/:id',
      name: 'CommunityDetail',
      component: () => import('@/views/infoManagement/CommunityDetail.vue')
    },
    {
      path: '/advertisement',
      name: 'Advertisement',
      component: () => import('@/views/infoManagement/Advertisement.vue')
    },
    {
      path: '/advertisement-detail/:id',
      name: 'AdvertisementDetail',
      component: () => import('@/views/infoManagement/AdvertisementDetail.vue')
    },

    {
      path: '/number-information',
      name: 'NumberInformation',
      component: () => import('@/views/infoManagement/NumberInformation.vue')
    },
    {
      path: '/visitor-reservation-main/',
      name: 'VisitorReservationMain',
      component: () => import('@/views/Visitor/VisitorReservationMain.vue')
    },
    {
      path: '/visitor-reservation-application/:visit_id',
      name: 'VisitorReservationApplicaton',
      component: () => import('@/views/Visitor/VisitorReservationApplicaton.vue')
    },
    // {
    //   path: "/visitor-reservation-inquiry",
    //   name: "VisitorReservationInquiry",
    //   component: () => import("@/views/Visitor/VisitorReservationInquiry.vue"),
    // },
    {
      path: '/visitor-reservation-inquiry-result',
      name: 'VisitorReservationInquiryResult',
      component: () => import('@/views/Visitor/VisitorReservationInquiryResult.vue')
    },
    {
      path: '/tenant-service-home',
      name: 'TenantServiceHome',
      component: () => import('@/views/TenantService/AmenitiesHome.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/amenities-executive-lounge-reservation/:id',
      name: 'AmentiesExecutiveLoungeReservation',
      component: () =>
        import('@/views/TenantService/AmenitiesReservation/AmentiesExecutiveLoungeReservation.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/confirm-executive-lounge-reservation',
      name: 'ConfirmExecutiveLoungeReservation',
      component: () =>
        import('@/views/TenantService/AmenitiesReservation/ConfirmExecutiveLoungeReservation.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/conference-room-reservation/:id',
      name: 'ConferenceRoomReservationOLD',
      component: () =>
        import('@/views/TenantService/AmenitiesReservation/ConferenceRoomReservation.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/fitness-reservation/:category/:id',
      name: 'FitnessReservation',
      component: () => import('@/views/TenantService/AmenitiesReservation/FitnessReservation.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/voc-home',
      name: 'VocHome',
      component: () => import('@/views/TenantService/VOC/VocHome.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/customer-complaints/:id',
      name: 'CustomerComplaints',
      component: () => import('@/views/TenantService/VOC/CustomerComplaints.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/request-for-light-out',
      name: 'RequestForLightOut',
      component: () => import('@/views/TenantService/VOC/RequestForLightOut.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/request-for-heating-and-cooling',
      name: 'RequestForHeatingAndCooling',
      component: () => import('@/views/TenantService/VOC/RequestForHeatingAndCooling.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/member-qr',
      name: 'MemberQR',
      component: () => import('@/views/MyPage/Common/MemberQR.vue'),
      meta: {
        headercolor: 'wh-header'
      }
    },
    {
      path: '/my-page',
      name: 'MyPage',
      component: () => import('@/views/MyPage/Common/MyPage.vue'),
      meta: {
        headercolor: 'wh-header'
      }
    },
    {
      path: '/my-page/edit-info',
      name: 'EditInfo',
      component: () => import('@/views/MyPage/Common/EditInfo.vue'),
      meta: {
        headercolor: 'wh-header'
      }
    },
    {
      path: '/tenant-manager/employee-management',
      name: 'EmployeeManagement',
      component: () => import('@/views/MyPage/TenantManager/EmployeeManagement.vue'),
      meta: {
        headercolor: 'wh-header'
      }
    },
    {
      path: '/tenant-manager/employee-registration',
      name: 'EmployeeRegistration',
      component: () => import('@/views/MyPage/TenantManager/EmployeeRegistration.vue'),
      meta: {
        headercolor: 'wh-header'
      }
    },
    {
      path: '/tenant-manager/:id/employee-details',
      name: 'EmployeeDetails',
      component: () => import('@/views/MyPage/TenantManager/EmployeeDetails.vue'),
      meta: {
        headercolor: 'wh-header'
      }
    },
    {
      path: '/my-page/voc-application-details',
      name: 'VocApplicationDetails',
      component: () => import('@/views/MyPage/Common/VocApplicationDetails.vue'),
      meta: {
        headercolor: 'wh-header'
      }
    },
    {
      path: '/my-page/wellness-reservation-history',
      name: 'WellnessReservationHistory',
      component: () => import('@/views/MyPage/Common/WellnessReservationHistory.vue'),
      props: (route) => ({ initialLogicalTab: route.query.tab }), // 쿼리 파라미터를 prop으로 전달
      meta: {
        headercolor: 'wh-header'
      }
    },
    {
      path: '/my-page/amenity-reservation-history',
      name: 'AmenityReservationHistory',
      component: () => import('@/views/MyPage/Common/AmenityReservationHistory.vue'),
      props: (route) => ({ initialLogicalTab: route.query.tab }), // 쿼리 파라미터를 prop으로 전달
      meta: {
        headercolor: 'wh-header'
      }
    },
    {
      path: '/terms-of-use',
      name: 'TermsOfUse',
      component: () => import('@/views/TermsOfUse.vue'),

      meta: {
        headercolor: 'wh-header'
      }
    },
    {
      path: '/QRCodeScanner/visitor/:code',
      name: 'QRCodeVisitor',
      component: () => import('@/views/OutsideViews/QRCode.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/termsofuse/en',
      name: 'TermsUseEn',
      component: () => import('@/views/OutsideViews/TermsUseEn.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/termsofuse/kr',
      name: 'TermsUseKr',
      component: () => import('@/views/OutsideViews/TermsUseKr.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/privacypolicy/en',
      name: 'PrivacyPolicyEn',
      component: () => import('@/views/OutsideViews/PrivacyPolicyEn.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/privacypolicy/kr',
      name: 'PrivacyPolicyKr',
      component: () => import('@/views/OutsideViews/PrivacyPolicyKr.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },

    {
      path: '/termsofuseExecutive/en',
      name: 'termsofuseExecutive_en',
      component: () => import('@/views/OutsideViews/TermsUseContent/LoungeEn.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/termsofuseExecutive/kr',
      name: 'termsofuseExecutive_kr',
      component: () => import('@/views/OutsideViews/TermsUseContent/LoungeKr.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/termsofuseConference/en',
      name: 'termsofuseConference_en',
      component: () => import('@/views/OutsideViews/TermsUseContent/ConferenceEn.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/termsofuseConference/kr',
      name: 'termsofuseConference_kr',
      component: () => import('@/views/OutsideViews/TermsUseContent/ConferenceKr.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/termsofuseGX/en',
      name: 'termsofuseGX_en',
      component: () => import('@/views/OutsideViews/TermsUseContent/GXEn.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/termsofuseGX/kr',
      name: 'termsofuseGX_kr',
      component: () => import('@/views/OutsideViews/TermsUseContent/GXKr.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/termsofPaidLocker/en',
      name: 'termsofPaidLocker_en',
      component: () => import('@/views/OutsideViews/TermsUseContent/PaidLockerEn.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/termsofPaidLocker/kr',
      name: 'termsofPaidLocker_kr',
      component: () => import('@/views/OutsideViews/TermsUseContent/PaidLockerKr.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/termsofusePT/en',
      name: 'termsofusePT_en',
      component: () => import('@/views/OutsideViews/TermsUseContent/PTEn.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/termsofusePT/kr',
      name: 'termsofusePT_kr',
      component: () => import('@/views/OutsideViews/TermsUseContent/PTKr.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/dashboard/nrm',
      name: 'DashboardNapRoomMen',
      component: () => import('@/views/Dashboard/NapRoomMen.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/dashboard/nrw',
      name: 'DashboardNapRoomWomen',
      component: () => import('@/views/Dashboard/NapRoomWomen.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    },
    {
      path: '/dashboard/golf',
      name: 'DashboardGolf',
      component: () => import('@/views/Dashboard/Golf.vue'),
      meta: {
        hideHeader: true, // Add this meta field for routes where you want to hide the header
        hideFooter: true // Add this meta field for routes where you want to hide the footer
      }
    }
  ],

  // Scroll to particular div through route
  scrollBehavior(to, from, savedPosition) {
    setTimeout(() => {
      window.scrollTo(0, 0)
    }, 0)
    if (to.hash) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const targetElement = document.querySelector(to.hash)
          if (targetElement) {
            const offsetTop = targetElement.offsetTop - Number(100)
            window.scrollTo({
              top: offsetTop,
              behavior: 'smooth'
            })
          }
          resolve()
        }, 200) // Adjust the delay as needed
      })
    } else {
      return savedPosition || { x: 0, y: 0 }
    }
  }
})

// Implement the AuthGuard
router.beforeEach((to, from, next) => {
  if (to.matched.some((route) => route.meta.requiresAuth)) {
    if (!localStorage.getItem('access_token')) {
      // Redirect the user to the login page if they're not logged in
      next('/login')
    } else {
      // The user is logged in, so continue to the requested route
      next()
    }
  } else {
    // The route doesn't require authentication, so continue
    next()
  }
})

export default router
