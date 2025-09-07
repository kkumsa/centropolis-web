<template>
  <div class="amenities-title text-center">
    <h2>Center Info</h2>
  </div>
  <div class="amenities-info-container">
    <div class="amenity-item layout-full-image is-main-visual" data-aos="fade-up">
      <div class="amenity-image-wrapper">
        <div class="amenities-box">
          <figure>
            <picture>
              <source
                srcset="@/assets/images/amenities/map_wellness_center_mobile.svg"
                media="(max-width: 767px)"
              />
              <img
                src="@/assets/images/amenities/map_wellness_center.svg"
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
              <h5>{{ $t('WELLNESS_CENTER.subTitle') }} 소개</h5>
            </div>
            <div class="lounge-content-column">
              <p class="lounge-description">
                바쁜 일상 속에서 몸과 마음의 균형을 되찾고 재충전할 수 있는 공간입니다. 최신식
                유산소 및 웨이트 기구가 완비되어 있으며, 전문 트레이너가 제공하는 체계적인 운동
                프로그램을 통해 건강한 라이프스타일을 실현할 수 있습니다.
              </p>
              <div class="lounge-info-block">
                <div class="info-item operating-hours">
                  <h2>
                    <span @click="isGymTermOpen = true" style="cursor: pointer"
                      >GYM 이용안내 보기 >&nbsp;</span
                    >
                    <!-- &nbsp; &nbsp;
                    <span @click="isPtTermOpen = true" style="cursor: pointer"
                      >PT 이용안내 보기 >&nbsp;</span
                    > -->
                    &nbsp; &nbsp;
                    <span @click="isGxTermOpen = true" style="cursor: pointer"
                      >GX 이용안내 보기 >&nbsp;</span
                    >
                  </h2>
                </div>
                <div class="info-item operating-hours">
                  <h2>운영시간</h2>
                  <p>평일: 오전 6시 30분 ~ 오후 11시</p>
                  <p>토요일: 오전 10시 ~ 오후 6시</p>
                </div>
                <div class="info-item contact-info">
                  <h2>문의</h2>
                  <p>02-6370-5154</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="amenity-item layout-text-left-image-right" data-aos="fade-up">
      <div class="amenity-content-wrapper">
        <div class="amenities-box">
          <div class="amenities-content">
            <div class="program-section">
              <span class="program-en">PT Program</span>
              <h2 class="program-title">PT 프로그램</h2>
              <div class="program-desc">
                <p>
                  전문 트레이너가 체성분 분석을 기반으로 회원 개개인의 체력, 체형, 건강 목표에 맞춰
                  체계적이고 맞춤화된 트레이닝 프로그램을 제공합니다.<br />
                  체력 증진, 비만 관리, 근력 향상 등 다양한 목적에 맞는 차별화된 솔루션으로 품격
                  있는 웰니스 경험을 선사합니다.
                </p>
                <ul>
                  <li>개인 코칭을 통한 유료 프로그램(50분 수업)</li>
                  <li>기초 웨이트 프로그램 진행가능</li>
                  <li>GYM 내부 프라이빗 PT Room 구비</li>
                  <li>10회 880,000 (부가세 포함)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="amenity-image-wrapper">
        <div class="amenities-box">
          <figure>
            <img
              src="@/assets/images/amenities/map_wellness_center_01.png"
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
            <img src="@/assets/images/amenities/map_wellness_center_02.png" alt="Conference Room" />
          </figure>
        </div>
      </div>
      <div class="amenity-content-wrapper">
        <div class="amenities-box">
          <div class="amenities-content">
            <div class="program-section">
              <span class="program-en">Golf Program</span>
              <h2 class="program-title">골프 프로그램</h2>
              <div class="program-desc">
                <p>
                  입문자부터 숙련자까지.<br />
                  전문 트레이너가 개인의 실력과 목표에 맞춘 맞춤형 프로그램을 통해 보다 체계적이고
                  효율적인 성장을 지원해드립니다.
                </p>
                <ul>
                  <li>
                    개인 코칭을 통한 Golf 멤버십 회원 전용 유료 프로그램 (15분 또는 30분 수업)
                  </li>
                  <li>기초 골프 트레이닝 및 체력 보강 프로그램 진행가능</li>
                  <li>15분: 10회 250,000 (부가세 포함)</li>
                  <li>30분: 10회 500,000 (부가세 포함)</li>
                </ul>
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
            <img src="@/assets/images/amenities/map_wellness_center_03.png" alt="Wellness Center" />
          </figure>
        </div>
      </div>
    </div>
  </div>

  <div class="amenity-item" data-aos="fade-up">
    <div class="amenities-box">
      <div class="amenities-content">
        <div class="program-section">
          <span class="program-en">GX Program</span>
          <h2 class="program-title">GX 프로그램</h2>
          <div class="program-desc">
            <p>
              다양한 그룹 운동을 통해 즐거움과 활력을 동시에 제공하며, 건강한 몸을 가꿀 수 있는
              기회를 선사합니다. 전문 강사의 섬세한 지도 아래, 체계적인 수업을 통해 체력의 향상과
              더불어 스트레스 해소를 경험하실 수 있습니다.
            </p>
            <ul>
              <li>그룹 코칭을 통한 GYM+G.X 멤버십 가입회원 전용 프로그램</li>
              <li>
                기초 근력, 유산소, 유연성 강화에 특화된 프로그램을 통해 종합적인 신체 능력 향상
              </li>
              <li>최신 트렌드를 반영하여 지루함 없이 지속적으로 동기 부여와 재미를 제공</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- <TermsOfUseModal :isConfirm="isTermOpen" :confirmBtn="'동의'" @confirm="agreeTerms">
      <h4 v-html="'이용안내'"></h4>
      <p v-html="termsOfUse"></p>
    </TermsOfUseModal> -->

    <TermsOfUseModal
      :isConfirm="isGymTermOpen"
      :confirmBtn="'동의'"
      @confirm="agreeTerms"
      @close="isGymTermOpen = false"
    >
      <h4 v-html="'GYM 이용안내'" style="text-align: center"></h4>
      <p v-html="termsOfGymUse"></p>
    </TermsOfUseModal>
    <!-- <TermsOfUseModal
      :isConfirm="isPtTermOpen"
      :confirmBtn="'동의'"
      @confirm="agreeTerms"
      @close="isPtTermOpen = false"
    >
      <h4 v-html="'PT 이용안내'"></h4>
      <p v-html="termsOfPtUse"></p>
    </TermsOfUseModal> -->
    <TermsOfUseModal
      :isConfirm="isGxTermOpen"
      :confirmBtn="'동의'"
      @confirm="agreeTerms"
      @close="isGxTermOpen = false"
    >
      <h4 v-html="'GX 이용안내'" style="text-align: center"></h4>
      <p v-html="termsOfGxUse"></p>
    </TermsOfUseModal>
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import TermService from '@/services/API/TermService'
import TermsOfUseModal from '@/components/TermsOfUseModal.vue'

const termService = new TermService()

// const isTermOpen = ref(false)
// const termsOfUse = ref('')
const isGymTermOpen = ref(false)
const termsOfGymUse = ref('')
const isPtTermOpen = ref(false)
const termsOfPtUse = ref('')
const isGxTermOpen = ref(false)
const termsOfGxUse = ref('')

const agreeTerms = () => {
  //   isTermOpen.value = false
  isGymTermOpen.value = false
  isPtTermOpen.value = false
  isGxTermOpen.value = false
}

onMounted(async () => {
  // 좌석 선택 시 초기화
  await fetchTerms()
})

const fetchTerms = async () => {
  try {
    await termService.getTerm('WELLNESS_GYM_GUIDE').then((res) => {
      termsOfGymUse.value = res.data.content
    })
  } catch (err) {
    console.log(err)
  }
  //   try {
  //     await termService.getTerm('WELLNESS_PT_GUIDE').then((res) => {
  //       termsOfPtUse.value = res.data.content
  //     })
  //   } catch (err) {
  //     console.log(err)
  //   }
  try {
    await termService.getTerm('WELLNESS_GX_GUIDE').then((res) => {
      termsOfGxUse.value = res.data.content
    })
  } catch (err) {
    console.log(err)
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

.program-en {
  display: block;
  color: #c96b4b;
  font-size: 16px;
  margin-bottom: 16px;
  font-weight: 400;
  letter-spacing: 0.01em;
}
.program-title {
  font-size: 26px;
  color: #666;
  margin-bottom: 24px;
}
.program-desc p {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 24px;
}
.program-desc ul {
  margin: 0;
  padding-left: 20px;
}
.program-desc li {
  color: #666;
  font-size: 14px;
  margin-bottom: 4px;
  list-style: disc;
}
@media (max-width: 767px) {
  .program-en {
    font-size: 14px;
    margin-bottom: 8px;
  }
  .program-title {
    font-size: 20px;
    margin-bottom: 12px;
  }
  .program-desc p {
    font-size: 12px;
    margin-bottom: 10px;
  }
  .program-desc li {
    font-size: 11px;
    margin-bottom: 6px;
  }
}
</style>
