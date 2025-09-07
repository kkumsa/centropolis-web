<template>
  <InnerBanner :BannerImage="banner" BannerTitle="Tenant Service" />
  <Breadcrumb :links="breadcrumbData" v-show="!$route.meta.hideHeader" />

  <div class="cmn-main-gap">
    <div class="small-container">
      <div class="cmn-hdr text-center">
        <h2>{{ $t('EXECUTIVE_LOUNGE.title') }}</h2>
        <h4>{{ $t('EXECUTIVE_LOUNGE.subTitle') }}</h4>
      </div>

      <div class="amenities-info-container">
        <div class="amenity-item layout-full-image is-main-visual" data-aos="fade-up">
          <div class="amenity-image-wrapper">
            <div class="amenities-box">
              <figure>
                <picture>
                  <source
                    srcset="@/assets/images/amenities/map_executive_lounge_mobile.svg"
                    media="(max-width: 767px)"
                  />
                  <img
                    src="@/assets/images/amenities/map_executive_lounge.svg"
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
                  <h5>{{ $t('EXECUTIVE_LOUNGE.subTitle') }} 소개</h5>
                </div>
                <div class="lounge-content-column">
                  <p class="lounge-description">
                    비즈니스와 휴식이 자연스럽게 연결되는 공간으로, 현대적인 미니멀리즘과 전통적인
                    감각이 조화를 이루는 인테리어가 돋보입니다. 캐주얼한 미팅이나 간단한 업무가
                    가능하며, 전문 바리스타가 제공하는 스페셜티 커피와 음료를 즐기실 수 있습니다.
                  </p>
                  <div class="lounge-info-block">
                    <div class="info-item operating-hours">
                      <h2>운영시간</h2>
                      <p>오전 9시 ~ 오후 6시(오후 6시 이후 및 주말은 사전 문의 시 대관 가능)</p>
                    </div>
                    <div class="info-item contact-info">
                      <h2>문의</h2>
                      <p>02-6370-5153</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="amenity-item layout-full-image" data-aos="fade-up">
          <div class="amenity-image-wrapper">
            <div class="amenities-box">
              <figure>
                <img
                  src="@/assets/images/amenities/map_executive_lounge_03.png"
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
        html: `<div class="text-center" style="font-size: 20pt; font-weigt: bold; margin: 20px;">Coming Soon</div><div class="text-center">리뉴얼 진행 중입니다.</div>`,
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
        height: 764px;
        display: flex;
        align-items: center;
        .amenity-image-wrapper {
          order: 1; // 모바일에서 이미지 다음
          height: 764px;
          .amenities-box {
            figure {
              border: 0px solid red;
              width: 100%; // 100%로 변경하여 컨테이너에 맞춤
              max-width: 343px; // 최대 너비 제한
              height: 764px; // 실제 이미지 사이즈
              position: absolute;
              left: 50%;
              transform: translate(-50%);
              z-index: 1; // 내용(텍스트, 버튼)보다 뒤, 배경보다는 위

              img {
                width: 100%;
                height: 100%;
                object-fit: contain; // cover에서 contain으로 변경하여 이미지가 잘리지 않도록
                object-position: center;
              }
            }
          }
        }
      }
      
      // iPhone SE 및 작은 화면을 위한 추가 스타일
      @media screen and (max-width: 375px) {
        &.is-main-visual {
          .amenity-image-wrapper {
            .amenities-box {
              figure {
                width: 100%;
                max-width: 320px; // iPhone SE에 맞게 조정
                height: auto; // 높이 자동 조정
                max-height: 764px;
                
                img {
                  object-fit: contain;
                  object-position: center;
                }
              }
            }
          }
        }
      }
    }
  }
}
// ** 공통 Style 끝
</style>
