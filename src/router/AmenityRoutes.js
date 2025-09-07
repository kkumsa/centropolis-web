const AmenityRoutes = {
  path: '/tenant-service/amenities',
  children: [
    {
      path: '',
      name: 'AmenitiesHome',
      meta: { requiresAuth: true },
      component: () => import('@/views/TenantService/AmenitiesHome.vue')
    },
    {
      path: 'conference-room',
      name: 'ConferenceRoomIntro',
      meta: { requiresAuth: true },
      component: () => import('@/views/TenantService/ConferenceRoom/ConferenceRoomIntro.vue')
    },
    {
      path: 'conference-room-mob',
      name: 'ConferenceRoomIntroMob',
      meta: { requiresAuth: false, hideHeader: true, hideFooter: true },
      component: () => import('@/views/TenantService/ConferenceRoom/ConferenceRoomIntro.vue')
    },
    {
      path: 'executive-lounge',
      name: 'ExecutiveLoungeIntro',
      meta: { requiresAuth: true },
      component: () => import('@/views/TenantService/ExecutiveLounge/ExecutiveLoungeIntro.vue')
    },
    {
      path: 'executive-lounge-mob',
      name: 'ExecutiveLoungeIntroMob',
      meta: { requiresAuth: false, hideHeader: true, hideFooter: true },
      component: () => import('@/views/TenantService/ExecutiveLounge/ExecutiveLoungeIntro.vue')
    },
    {
      path: 'refresh-lounge',
      name: 'RefreshLoungeIntro',
      meta: { requiresAuth: true },
      component: () => import('@/views/TenantService/RefreshLounge/RefreshLoungeIntro.vue')
    },
    {
      path: 'refresh-lounge-mob',
      name: 'RefreshLoungeIntroMob',
      meta: { requiresAuth: false, hideHeader: true, hideFooter: true },
      component: () => import('@/views/TenantService/RefreshLounge/RefreshLoungeIntro.vue')
    },
    {
      path: 'sleeping-room',
      name: 'SleepingRoomIntro',
      meta: { requiresAuth: true },
      component: () => import('@/views/TenantService/SleepingRoom/SleepingRoomIntro.vue')
    },
    {
      path: 'sleeping-room-mob',
      name: 'SleepingRoomIntroMob',
      meta: { requiresAuth: false, hideHeader: true, hideFooter: true },
      component: () => import('@/views/TenantService/SleepingRoom/SleepingRoomIntro.vue')
    },
    {
      path: 'sleeping-room/reservation',
      name: 'SleepingRoomReservation',
      meta: { requiresAuth: true },
      component: () => import('@/views/TenantService/SleepingRoom/SleepingRoomReservation.vue')
    },
    {
      path: 'sleeping-room/reservation/edit/:id',
      name: 'SleepingRoomReservationEdit',
      meta: { requiresAuth: true },
      component: () => import('@/views/TenantService/SleepingRoom/SleepingRoomReservation.vue')
    },
    {
      path: 'refresh-lounge/reservation',
      name: 'RefreshLoungeReservation',
      meta: { requiresAuth: true },
      component: () => import('@/views/TenantService/RefreshLounge/RefreshLoungeReservation.vue')
    },
    {
      path: 'refresh-lounge/reservation/edit/:id',
      name: 'RefreshLoungeReservationEdit',
      meta: { requiresAuth: true },
      component: () => import('@/views/TenantService/RefreshLounge/RefreshLoungeReservation.vue')
    },
    {
      path: 'conference-room/reservation',
      name: 'ConferenceRoomReservation',
      meta: { requiresAuth: true },
      component: () => import('@/views/TenantService/ConferenceRoom/ConferenceRoomReservation.vue')
    },
    {
      path: 'conference-room/reservation/edit/:id',
      name: 'ConferenceRoomReservationEdit',
      meta: { requiresAuth: true },
      component: () => import('@/views/TenantService/ConferenceRoom/ConferenceRoomReservation.vue')
    },
    {
      path: 'wellness-center',
      name: 'WellnessCenterIntro',
      meta: { requiresAuth: true },
      component: () => import('@/views/TenantService/WellnessCenter/WellnessCenterIntro.vue')
    },
    {
      path: 'wellness-center-mob',
      name: 'WellnessCenterIntroMob',
      meta: { requiresAuth: false, hideHeader: true, hideFooter: true },
      component: () => import('@/views/TenantService/WellnessCenter/WellnessCenterIntro.vue')
    },
    {
      path: 'wellness-center-golf/reservation',
      name: 'WellnessCenterGolfReservation',
      meta: { requiresAuth: true },
      component: () =>
        import('@/views/TenantService/WellnessCenter/WellnessCenterGolfReservation.vue')
    },
    {
      path: 'wellness-center-golf/reservation/edit/:id',
      name: 'WellnessCenterGolfReservationEdit',
      meta: { requiresAuth: true },
      component: () =>
        import('@/views/TenantService/WellnessCenter/WellnessCenterGolfReservation.vue')
    },
    {
      path: 'wellness-center-gx/reservation',
      name: 'WellnessCenterGxReservation',
      meta: { requiresAuth: true },
      component: () =>
        import('@/views/TenantService/WellnessCenter/WellnessCenterGxReservation.vue')
    }
  ]
}

export default AmenityRoutes
