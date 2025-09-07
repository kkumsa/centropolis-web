<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" v-show="!$route.meta.hideHeader" />

  <div class="cmn-main-gap">
    <div class="small-container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('CONFERENCE_ROOM.title') }}</h2>
        <h4>{{ $t('CONFERENCE_ROOM.subTitle') }}</h4>
      </div>

      <div class="amenities-info-container">
        <div class="amenity-item layout-full-image is-main-visual" data-aos="fade-up">
          <div class="amenity-image-wrapper">
            <div class="amenities-box">
              <figure>
                <picture>
                  <source
                    srcset="@/assets/images/amenities/map_conference_room_mobile.svg"
                    media="(max-width: 767px)"
                  />
                  <img
                    src="@/assets/images/amenities/map_conference_room.svg"
                    alt="Sleeping Room Map"
                  />
                </picture>
              </figure>
            </div>
          </div>
        </div>

        <div class="amenity-item layout-text-only" data-aos="fade-up">
          <div class="amenity-content-wrapper">
            <div class="amenities-box" style="height: auto">
              <div class="amenities-content">
                <div class="lounge-title-column">
                  <h5>{{ $t('CONFERENCE_ROOM.subTitle') }} 소개</h5>
                </div>
                <div class="lounge-content-column">
                  <p class="lounge-description">
                    비즈니스에 최적화된 공간으로, 다양한 규모의 미팅룸과 컨퍼런스 시설이 마련되어
                    있습니다. 소규모 회의부터 대규모 행사까지 다양한 비즈니스 회의 및 기업 이벤트가
                    가능합니다. 맞춤형 컨시어지와 프리미엄 케이터링 서비스로 품격있는 기업행사를
                    지원합니다.
                  </p>
                  <div class="lounge-info-block">
                    <div class="info-item operating-hours">
                      <h2>운영시간</h2>
                      <p>오전 9시 ~ 오후 6시(오후 6시 이후 및 주말은 사전 문의 시 대관 가능)</p>
                    </div>
                    <div class="info-item contact-info">
                      <h2>문의</h2>
                      <p>02-6370-5151 / 5152</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="amenity-item layout-text-left-image-right" data-aos="fade-up">
          <div class="amenity-content-wrapper"></div>
          <div class="amenity-image-wrapper">
            <div class="amenities-box">
              <figure>
                <img
                  src="@/assets/images/temp/conf1.jpg"
                  alt="Executive Lounge"
                />
              </figure>
            </div>
          </div>
        </div>

        <div class="amenity-item layout-image-left-text-right" data-aos="fade-up">
          <div class="amenity-image-wrapper">
            <div class="amenities-box">
              <figure>
                <img
                  src="@/assets/images/temp/conf2.jpg"
                  alt="Conference Room"
                />
              </figure>
            </div>
          </div>
          <div class="amenity-content-wrapper"></div>
        </div>

        <div class="amenity-item layout-full-image" data-aos="fade-up">
          <div class="amenity-image-wrapper">
            <div class="amenities-box">
              <figure>
                <img
                  src="@/assets/images/temp/conf3.jpg"
                  alt="Wellness Center"
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
      <div class="btn-group mt-60" v-if="!$route.meta.hideHeader">
        <button
          type="button"
          @click="amentiesGuard('AmenitiesHome')"
          class="btn outline outline-red"
        >
          목록으로
        </button>
        <button type="button" @click="amentiesGuard('')" class="btn">예약하기</button>
      </div>
    </div>
    <SimpleModal :isOpen="isOpen" :btnName="$t('MODAL.Check')" @close="isOpen = false">
      <h5>{{ $t('MODAL.AccessDeniedTitle') }}</h5>
      <p>{{ $t('MODAL.AccessDeniedDescription') }}</p>
    </SimpleModal>
  </div>
</template>

<script>
import InnerBanner from '@/components/InnerBanner.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import SimpleModal from '@/components/SimpleModal.vue'
import BannerImage from '@/assets/images/tenant-service-home-banner.jpg'
import { useLanguageStore } from '@/store/languageStore'
import Swal from 'sweetalert2'
import conferenceImg from '@/assets/images/temp/conference.png'

export default {
  name: 'TenantServiceHome',
  components: {
    InnerBanner,
    Breadcrumb,
    SimpleModal
  },
  data() {
    return {
      banner: BannerImage,
      isOpen: false,
      errorTitle: '',
      errorMsg: '',
      isLoggedin: localStorage.getItem('access_token'),
      account_type: localStorage.getItem('account_type'),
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
          navigate: 'AmenitiesHome',
          isChild: 'Tenant Service'
        }
      ]
    }
  },
  methods: {
    setLangId() {
      const languageStore = useLanguageStore()
      const langFromQuery = this.$route.query.lang
      languageStore.setLangId(langFromQuery || 'ko')
    },
    amentiesGuard(to) {
      if (to) {
        this.$router.push({
          name: to
        })
      } else {
        this.modalOpen()
      }
    },
    modalOpen() {
      Swal.fire({
        html: `<div class="text-center">Coming Soon</div><div class="text-center">리뉴얼 진행 중입니다.</div>`,
        confirmButtonColor: '#B9644C'
      })
    }
  },
  mounted() {
    this.setLangId()
  }
}
</script>

<style scoped lang="scss">
// ** 공통 Style
// ** WellnessCenter의 각 컴포넌트에 동일하게 추가
// ** 전역 파일(_amenities.scss)에 추가하면 적용이 안됨
.amenities-info-container {
  .amenity-item.layout-text-only {
    margin-top: -100px;
  }
  @media screen and (max-width: 767px) {
    // 모바일 사이즈
    .amenity-item.layout-text-only {
      margin-top: 0px;
      margin-bottom: 50px;
    }
    grid-template-columns: 1fr; // 1열 유지
    gap: 20px; // 모바일에서 간격 줄임
    .amenity-item {
      .amenity-content-wrapper {
        order: 2; // 모바일에서 텍스트 무조건 2번째
        .amenities-box {
          height: fit-content;
          figure {
            width: 100%;
            height: 100%;
            position: absolute; // .amenities-box를 기준으로 채움
            top: 0;
            left: 0;
            z-index: 1; // 내용(텍스트, 버튼)보다 뒤, 배경보다는 위

            img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              object-position: center;
            }
          }
        }
      }
      .amenity-image-wrapper {
        order: 1; // 모바일에서 이미지 무조건 1번째
        height: auto; // 모바일에서는 이미지 높이 자동 조정 또는 비율 유지
        .amenities-box {
          height: 60vw; // 예시: 이미지 높이를 화면 너비의 60%로 (조정 필요)
          figure {
            width: 100%;
            height: 100%;
            position: absolute; // .amenities-box를 기준으로 채움
            top: 0;
            left: 0;
            z-index: 1; // 내용(텍스트, 버튼)보다 뒤, 배경보다는 위

            img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              object-position: center;
            }
          }
        }
      }

      &.is-main-visual {
        height: 954px;
        display: flex;
        align-items: center;
        .amenity-image-wrapper {
          order: 1; // 모바일에서 이미지 다음
          height: 954px;
          .amenities-box {
            figure {
              border: 0px solid red;
              width: 343px; // 실제 이미지 사이즈
              height: 954px; // 실제 이미지 사이즈
              position: absolute;
              left: 50%;
              transform: translate(-50%);
              z-index: 1; // 내용(텍스트, 버튼)보다 뒤, 배경보다는 위

              img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                object-position: center;
              }
            }
          }
        }
      }
    }
  }
}
// ** 공통 Style 끝
.amenity-item.layout-text-left-image-right .amenity-content-wrapper,
.amenity-item.layout-image-left-text-right .amenity-content-wrapper {
  background-color: #fff;
}
.amenity-item.layout-image-left-text-right .amenity-image-wrapper {
  flex-basis: 80%;
}
</style>
