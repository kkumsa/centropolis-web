<template>
  <div class="seat-selection-container">
    <h2>{{ $t('SLEEPING_ROOM.pleaseSelectTime') }} ({{ $t('SLEEPING_ROOM.MensRoom') }})</h2>

    <div class="seat-layout-wrapper">
      <div class="section-label left-label">
        <button @click="freeGalleryOpen = true">
          {{ $t('SLEEPING_ROOM.previewFreeSleepingRoom') }}
        </button>
        <span class="total-seats">(16)</span>
      </div>
      <div class="section-label right-label">
        <span class="total-seats">(4)</span>
        <button @click="paidGalleryOpen = true">
          {{ $t('SLEEPING_ROOM.previewPaidSleepingRoom') }}
        </button>
      </div>
      <div class="seat-layout">
        <div class="seat-row free-section-top">
          <button
            v-for="seat in freeSeatsTop"
            :key="seat.id"
            :class="getSeatClass(seat)"
            :disabled="!seat.status"
            @click="selectSeat(seat)"
            type="button"
            class="seat"
          >
            {{ seat.number }}
            <div class="seat-base"></div>
          </button>
        </div>
        <div class="seat-row free-section-bottom">
          <button
            v-for="seat in freeSeatsBottom"
            :key="seat.id"
            :class="getSeatClass(seat)"
            :disabled="!seat.status"
            @click="selectSeat(seat)"
            type="button"
            class="seat"
          >
            {{ seat.number }}
            <div class="seat-base"></div>
          </button>
        </div>
        <div class="seat-row paid-section-top">
          <template v-for="seat in paidSeatsTop" :key="seat.id" class="seat-wrapper">
            <Tooltip position="top" :offset-y="-5">
              <template #trigger>
                <button
                  :class="getSeatClass(seat)"
                  :disabled="!seat.status"
                  @click="selectSeat(seat)"
                  type="button"
                  class="seat"
                >
                  {{ seat.number }}
                  <div class="seat-base"></div>
                </button>
              </template>
              <template #content>
                <div v-if="props.paidCredits == 0" class="tooltip-content-wrapper wide">
                  <h5 class="tooltip-title with-border">
                    {{ $t('SLEEPING_ROOM.tooltipPaidSleepingRoom') }}
                  </h5>
                  <p class="tooltip-description">
                    유료 수면실은 수면실 회원권을 구매하신 후<br />사용하실 수 있습니다.
                  </p>
                </div>
                <div v-else class="tooltip-content-wrapper narrow">
                  <h5 class="tooltip-title">유료 수면실</h5>
                </div>
              </template>
            </Tooltip>
          </template>
        </div>
        <div class="seat-row paid-section-bottom">
          <div v-for="seat in paidSeatsBottom" :key="seat.id" class="seat-wrapper">
            <Tooltip position="top" :offset-y="-5">
              <template #trigger>
                <button
                  :class="getSeatClass(seat)"
                  :disabled="!seat.status"
                  @click="selectSeat(seat)"
                  type="button"
                  class="seat"
                >
                  {{ seat.number }}
                  <div class="seat-base"></div>
                </button>
              </template>
              <template #content>
                <div v-if="props.paidCredits == 0" class="tooltip-content-wrapper wide">
                  <h5 class="tooltip-title with-border">
                    {{ $t('SLEEPING_ROOM.tooltipPaidSleepingRoom') }}
                  </h5>
                  <p class="tooltip-description">
                    유료 수면실은 수면실 회원권을 구매하신 후<br />사용하실 수 있습니다.
                  </p>
                </div>
                <div v-else class="tooltip-content-wrapper narrow">
                  <h5 class="tooltip-title">유료 수면실</h5>
                </div>
              </template>
            </Tooltip>
          </div>
        </div>
        <div class="seat-base-paid"></div>
        <div class="seat-base-main"></div>
      </div>
    </div>

    <div class="seat-legend">
      <div class="legend-item">
        <span class="legend-box selected"></span> {{ $t('SLEEPING_ROOM.selected') }}
      </div>
      <div class="legend-item">
        <span class="legend-box available"></span> {{ $t('SLEEPING_ROOM.available') }}
      </div>
      <div class="legend-item">
        <span class="legend-box unavailable"></span> {{ $t('SLEEPING_ROOM.unavailable') }}
      </div>
    </div>
  </div>
  <Gallery
    v-model="freeGalleryOpen"
    :title="$t('SLEEPING_ROOM.free') + ' ' + $t('SLEEPING_ROOM.MensRoom')"
    :imageList="customImagesFree"
    :startIndex="1"
    @closed="handleGalleryClose"
  />
  <Gallery
    v-model="paidGalleryOpen"
    :title="$t('SLEEPING_ROOM.paid') + ' ' + $t('SLEEPING_ROOM.MensRoom')"
    :imageList="customImagesPaid"
    :startIndex="1"
    @closed="handleGalleryClose"
  />
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import Gallery from '@/components/Gallery.vue'
import Tooltip from '@/components/amenities/Tooltip.vue'
// 이미지들을 import 합니다.
import sleepingRoomImg1 from '@/assets/images/amenities/map_sleeping_room_01.png'
import sleepingRoomImg2 from '@/assets/images/amenities/map_sleeping_room_02.png'
import sleepingRoomImg3 from '@/assets/images/amenities/map_sleeping_room_03.png'

// --- 설정값 ---
const seatAvailableColor = '#fff' //
const seatAvailableBorderColor = '#d0cbba' //
const seatAvailableDoorColor = '#d0cbba' //
const seatUnavailableColor = '#f0f0f0' //
const seatUnavailableBorderColor = '#d0cbba'
const seatUnavailableDoorColor = '#d0cbba'
const seatSelectedColor = '#a47569' //
const seatSelectedBorderColor = '#a47569' //
const seatSelectedDoorColor = '#d0cbba' //
const seatLayoutColor = 'transparent' //
const seatCurridoorColor = '#eeeeee' //
const seatSlotHeight = 110 // 슬롯 높이 (px)
const seatSlotWidth = 70 // 슬롯 너비 (px)
const seatSlotGapWidth = 2 // 슬롯 유료 무료 사이 Gap (px)
const seatLayoutWidthPc = seatSlotWidth * 11 + seatSlotGapWidth + 24 // Pc 레이아웃 너비
const seatLayoutWidthMobile = seatSlotHeight * 2 + seatSlotGapWidth + seatSlotWidth + 24 // Mobile 레이아웃 너비
const seatMainGapLeft = seatSlotWidth * 11 - (seatSlotWidth * 3 - 18) // Pc 메인 도어 좌측 Gap
const seatMainGapBottom = 6 // Pc 메인 도어 하단 Gap
const seatPaidGapLeft = seatSlotWidth * 11 - (seatSlotWidth * 2 - 7) // Pc 유료 도어 좌측 Gap
const seatPaidGapBottom = seatSlotHeight + 16 // Pc 유료 도어 하단 Gap
const seatMainGapLeftMobile = 8 // Mobile 메인 도어 좌측 Gap
const seatMainGapBottomMobile = seatSlotWidth * 11 - (seatSlotWidth * 9 - 45) // Mobile 메인 도어 하단 Gap
const seatPaidGapLeftMobile = seatSlotHeight + 18 // Mobile 유료 도어 좌측 Gap
const seatPaidGapBottomMobile = seatSlotWidth * 11 - (seatSlotWidth * 9 - 37) // Mobile 유료 도어 하단 Gap

// Props 정의 (상위 컴포넌트에서 좌석 데이터를 받아옴)
const props = defineProps({
  seats: Array, // 아래 sampleSeats 구조와 같은 배열을 prop으로 받습니다.
  seatSelected: Number || null, // 선택된 좌석 ID (상위 컴포넌트에서 전달)
  previewImages: Array,
  paidCredits: Number || null
  // 예시를 위해 prop 대신 내부 데이터 사용
})

// Emits 정의 (좌석 선택 시 상위 컴포넌트로 이벤트 전달)
const emit = defineEmits(['seat-selected'])

// 내부 샘플 데이터 (실제 사용 시 props.seats 사용)
const sampleSeats = ref(props.seats)

// 현재 선택된 좌석 ID
const selectedSeatId = ref(null)

// 좌석 데이터 필터링 (레이아웃 구성용)
const freeSeatsTop = computed(() =>
  sampleSeats.value.filter((s) => s.type === 'free' && parseInt(s.number) <= 9)
)
const freeSeatsBottom = computed(() =>
  sampleSeats.value.filter((s) => s.type === 'free' && parseInt(s.number) >= 10)
)
const paidSeatsTop = computed(() =>
  sampleSeats.value.filter((s) => s.type === 'paid' && parseInt(s.number) <= 18)
)
const paidSeatsBottom = computed(() =>
  sampleSeats.value.filter((s) => s.type === 'paid' && parseInt(s.number) >= 19)
)

onMounted(() => {
  // 좌석 선택 시 초기화
  if (props.seatSelected) {
    selectedSeatId.value = props.seatSelected
  }
})

// 좌석 선택 함수
const selectSeat = (seat) => {
  if (seat.status === true) {
    // 이미 선택된 좌석을 다시 클릭하면 선택 해제 (선택사항)
    if (selectedSeatId.value === seat.id) {
      selectedSeatId.value = null
      emit('seat-selected', null) // 선택 해제 이벤트
    } else {
      selectedSeatId.value = seat.id
      emit('seat-selected', seat) // 선택된 좌석 정보 전달
    }
  }
}

// 좌석 상태에 따른 CSS 클래스 반환 함수
const getSeatClass = (seat) => {
  return {
    available: seat.status === true,
    unavailable: seat.status === false,
    selected: selectedSeatId.value === seat.id,
    'paid-seat': seat.type === 'paid' // 유료 좌석일 경우 'paid-seat' 클래스 추가
  }
}

const freeGalleryOpen = ref(false)
const paidGalleryOpen = ref(false)

// '무료 수면실' 이미지만 필터링하는 computed 속성
const customImagesFree = computed(() => {
  // props.previewImages가 배열이 아니거나 비어있으면 빈 배열을 반환하여 에러 방지
  if (!Array.isArray(props.previewImages)) {
    return []
  }
  // caption이 '무료 수면실'로 시작하는 항목만 필터링합니다.
  return props.previewImages.filter((image) => image.caption && image.caption.startsWith('무료'))
})

// '유료 수면실' 이미지만 필터링하는 computed 속성
const customImagesPaid = computed(() => {
  if (!Array.isArray(props.previewImages)) {
    return []
  }
  // caption이 '유료 수면실'로 시작하는 항목만 필터링합니다.
  return props.previewImages.filter((image) => image.caption && image.caption.startsWith('유료'))
})

const handleGalleryClose = () => {
  console.log('갤러리가 닫혔습니다.')
}
</script>

<style scoped>
/* --- 기본 컨테이너 및 제목 --- */
.seat-selection-container {
  padding: 30px 10px 20px 10px;
  /* background-color: #fff; */
  font-family: sans-serif;
  max-width: v-bind(seatLayoutWidthPc + 'px');
  margin: 0 auto;
}

.seat-selection-container h2 {
  text-align: center;
  margin-bottom: 30px;
  font-size: 1.5rem;
  font-weight: normal;
  color: #333;
}

/* --- 레이아웃 래퍼 및 라벨 --- */
.seat-layout-wrapper {
  background-color: v-bind(seatLayoutColor);
  width: v-bind(seatLayoutWidthPc + 'px');
  padding: 40px 10px 10px 10px;
  position: relative;
  border-radius: 0px; /* 8px good */
}

.section-label {
  position: absolute;
  top: 10px;
  display: flex;
  align-items: center;
  font-size: 0.85rem;
  color: #fff;
  padding: 2px 10px 2px 10px;
  background-color: #444444;
  border-radius: 0px;
}

.section-label.left-label {
  left: 10px;
}

.section-label.right-label {
  right: 10px;
  top: 8px;
}

.section-label .total-seats {
  margin-left: 5px;
  margin-right: 5px;
  font-weight: 400;
}

/* --- 좌석 레이아웃 그리드 --- */
.seat-layout {
  display: grid;
  border: 1px solid;
  border-left: 2px solid;
  border-right: 4px solid;
  border-color: v-bind(seatAvailableBorderColor); /* --seat-border-selected */
  background-color: v-bind(seatCurridoorColor);
  /* 변수 값 직접 입력 */
  /* grid-template-columns: repeat(9, 70px)) minmax(5px, 0) repeat(2, 70px); */
  grid-template-columns:
    repeat(9, v-bind(seatSlotWidth + 'px')) minmax(v-bind(seatSlotGapWidth + 'px'), 0)
    repeat(2, v-bind(seatSlotWidth + 'px'));
  grid-template-rows: auto v-bind(seatSlotWidth + 'px') auto; /* 행 간격 - 슬롯 너비로 입력 */
  gap: 0px; /* 좌석 간격 */
  justify-content: center;
  align-items: start;
}

.seat-layout .seat-base-paid {
  position: absolute;
  /* --- 기본 위치 (상단 행): 버튼 아래 --- */
  width: 10px;
  height: v-bind((seatSlotWidth - 10) + 'px');
  left: v-bind(seatPaidGapLeft + 'px');
  bottom: v-bind(seatPaidGapBottom + 'px');
  background-color: v-bind(seatAvailableBorderColor); /* --seat-border-selected */
  border-radius: 0px; /* 2px good */
  /* 기본 상태 색상 등 */
}

.seat-layout .seat-base-main {
  position: absolute;
  /* --- 기본 위치 (상단 행): 버튼 아래 --- */
  width: v-bind((seatSlotWidth - 10) + 'px');
  height: 10px;
  left: v-bind(seatMainGapLeft + 'px');
  bottom: v-bind(seatMainGapBottom + 'px');
  background-color: v-bind(seatAvailableBorderColor);
  border-radius: 0px; /* 2px good */
  /* 기본 상태 색상 등 */
}

/* --- 좌석 행 (Flex 컨테이너) --- */
.seat-row {
  display: flex;
  flex-wrap: wrap;
  gap: 0px; /* 좌석 간격 직접 입력 */
  align-items: center;
}

/* Tooltip 관련 */
.seat-wrapper {
  display: inline-block;
}
.tooltip-content-wrapper {
  padding: 8px 12px;
  text-align: left;
}
.tooltip-content-wrapper.wide {
  min-width: 280px;
}
.tooltip-content-wrapper.narrow {
  min-width: 100px;
}
.tooltip-title {
  margin-top: 0;
  font-size: 1em;
  color: var(--tooltip-title-color, #333);
}
.tooltip-title.with-border {
  margin-bottom: 8px;
  border-bottom: 1px solid #ccc;
  padding-bottom: 8px;
}
.tooltip-description {
  margin: 0;
  font-size: 0.9em;
  color: var(--tooltip-text-color, #555);
  line-height: 1.4;
}

/* 그리드 영역 배치 */
.free-section-top {
  grid-column: 1 / 10;
  grid-row: 1;
}
.free-section-bottom {
  grid-column: 1 / 8;
  grid-row: 3;
}
.paid-section-top {
  grid-column: 11 / 13;
  grid-row: 1;
}
.paid-section-bottom {
  grid-column: 11 / 13;
  grid-row: 3;
}

/* --- 개별 좌석 스타일 --- */
.seat {
  width: v-bind(seatSlotWidth + 'px');
  height: v-bind(seatSlotHeight + 'px');
  border: 1px solid;
  background-color: v-bind(seatAvailableColor); /* --seat-bg-selected */
  border-color: v-bind(seatAvailableBorderColor); /* --seat-border-selected */
  border-radius: 0px; /* 4px good */
  /* display: flex; 와 하위 정렬 관련 스타일은 유지 */
  display: flex;
  /* flex-direction: column; 제거 또는 주석 처리 (absolute 위치 사용하므로 불필요) */
  align-items: center; /* 수직 가운데 정렬 (텍스트 노드에 영향) */
  justify-content: center; /* 수평 가운데 정렬 (텍스트 노드에 영향) */
  font-size: 1rem;
  font-weight: bold;
  color: #333;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
  position: relative; /* .seat-base 위치 기준 */
  padding: 0;
  box-sizing: border-box; /* 테두리 두께 변경 시 크기 유지를 위해 중요 */
  overflow: visible; /* ::before/::after나 자식 요소가 밖으로 나가도 보이도록 */
}

/* --- 추가: 유료 좌석 구분 스타일 --- */
.seat.paid-seat {
  outline: 4px solid v-bind(seatAvailableBorderColor);
  outline-offset: -2px; /* 테두리 안쪽으로 살짝 (값 조절) */
}

.seat .seat-base {
  position: absolute;
  /* --- 기본 위치 (상단 행): 버튼 아래 --- */
  bottom: -5px;
  top: auto; /* 기본값 명시 */
  /* --- 좌우 위치 및 크기 --- */
  left: 5px;
  right: 5px;
  height: 10px;
  background-color: v-bind(seatAvailableDoorColor);
  border-radius: 0px; /* 2px good */
}

/* --- 하단 행(.free-section-bottom, .paid-section-bottom) 내부의 .seat-base 스타일 재정의 --- */
.free-section-bottom .seat .seat-base,
.paid-section-bottom .seat .seat-base {
  /* 위치를 버튼 위로 변경 */
  bottom: auto; /* 기존 bottom 제거 */
  top: -5px; /* 버튼 상단 기준으로 위쪽(-10px)에 배치 */
}

.seat.unavailable {
  background-color: v-bind(seatUnavailableColor); /* --seat-bg-selected */
  border-color: v-bind(seatUnavailableBorderColor); /* --seat-border-selected */
  color: #b0b0b0; /* --seat-text-unavailable */
  cursor: not-allowed;
}

.seat.unavailable .seat-base {
  background-color: v-bind(seatUnavailableDoorColor);
}

.seat.selected {
  background-color: v-bind(seatSelectedColor); /* --seat-bg-selected */
  border-color: v-bind(seatSelectedBorderColor); /* --seat-border-selected */
  color: #fff; /* --seat-text-selected */
}

.seat.selected .seat-base {
  background-color: v-bind(seatSelectedDoorColor);
}

.seat:not(.unavailable):not(.selected):hover {
  border-color: #c7c7c7; /* #e0e0e0 보다 약간 어둡게 */
  background-color: #f5f5f5; /* 흰색 배경에서 약간 어둡게 */
}

.seat:disabled {
  opacity: 0.7;
}

/* --- 범례 스타일 --- */
.seat-legend {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 30px;
  padding-top: 20px;
  border-top: 1px solid #eee;
}

.legend-item {
  display: flex;
  align-items: center;
  font-size: 0.85rem;
  color: #555;
}

.legend-box {
  width: 18px;
  height: 18px;
  border: 1px solid; /* --seat-border-available */
  border-color: v-bind(seatAvailableBorderColor);
  margin-right: 8px;
  display: inline-block;
  border-radius: 0px; /* 3px good */
}

.legend-box.selected {
  background-color: v-bind(seatSelectedColor); /* --seat-bg-selected */
  border-color: v-bind(seatSelectedBorderColor); /* --seat-border-selected */
}

.legend-box.available {
  background-color: v-bind(seatAvailableColor); /* --seat-bg-selected */
  border-color: v-bind(seatAvailableBorderColor); /* --seat-border-selected */
}

.legend-box.unavailable {
  background-color: v-bind(seatUnavailableColor); /* --seat-bg-selected */
  border-color: v-bind(seatUnavailableBorderColor); /* --seat-border-selected */
}

/* --- 모바일 반응형 스타일 (767px 이하) --- */
@media (max-width: 767px) {
  /* --- 전체 컨테이너 조정 --- */
  .seat-selection-container {
    padding: 30px 10px 20px 10px;
  }
  .seat-selection-container h2 {
    font-size: 1.2rem;
    margin: 0;
  }

  /* --- 레이아웃 래퍼 (Flex Column) --- */
  .seat-layout-wrapper {
    width: v-bind(seatLayoutWidthMobile + 'px');
    display: flex;
    flex-direction: column;
    margin: 0 auto;
  }

  /* --- 모바일 레이블 스타일 및 순서 --- */
  .section-label {
    position: static;
    text-align: center;
    margin: 0 0 0 0;
    justify-content: center;
    font-size: 0.85rem;
  }
  .section-label.left-label {
    order: -1;
    position: relative;
    top: -1px;
    left: 2px;
    width: 220px;
  }
  .section-label.right-label {
    order: 1;
    width: 220px;
    position: relative;
    top: 1px;
    right: 1px;
    margin-left: auto;
  }
  .section-label .total-seats {
    margin-left: 10px;
  }

  /* --- 모바일 좌석 레이아웃 그리드 --- */
  .seat-layout {
    border: 1px solid;
    border-top: 2px solid;
    border-bottom: 4px solid;
    border-color: v-bind(seatAvailableBorderColor); /* --seat-border-selected */
    background-color: v-bind(seatCurridoorColor);
    display: grid;
    grid-template-columns: auto v-bind(seatSlotWidth + 'px') auto; /* 좌 | 통로 | 우 */
    grid-template-rows: auto auto; /* 무료 | 유료 */
    gap: v-bind(seatSlotGapWidth + 'px') 0; /* 행 간격만(상하), 열(좌우) 간격은 grid-template-columns로 제어 */
    justify-content: center;
    align-items: start;
    width: auto;
    margin: 0 auto;
  }

  .seat-layout .seat-base-paid {
    position: absolute;
    /* --- 기본 위치 (상단 행): 버튼 아래 --- */
    width: v-bind((seatSlotWidth - 10) + 'px');
    height: 10px;
    left: v-bind(seatPaidGapLeftMobile + 'px');
    bottom: v-bind(seatPaidGapBottomMobile + 'px');
    background-color: v-bind(seatAvailableBorderColor);
    border-radius: 0px; /* 2px good */
    /* 기본 상태 색상 등 */
  }

  .seat-layout .seat-base-main {
    position: absolute;
    /* --- 기본 위치 (상단 행): 버튼 아래 --- */
    width: 10px;
    height: v-bind((seatSlotWidth - 10) + 'px');
    left: v-bind(seatMainGapLeftMobile + 'px');
    bottom: v-bind(seatMainGapBottomMobile + 'px');
    background-color: v-bind(seatAvailableBorderColor);
    border-radius: 0px; /* 2px good */
    /* 기본 상태 색상 등 */
  }

  /* --- 모바일 좌석 행 배치 및 내부 정렬 --- */
  .seat-row {
    display: flex;
    flex-direction: column; /* 좌석 세로 쌓기 */
    gap: 0px; /* 좌석 사이 세로 간격 */
    align-items: center;
    width: auto;
    flex-wrap: nowrap;
  }

  /* 모바일 그리드 배치 */
  .free-section-bottom {
    /* 좌석 10-16 -> 왼쪽 열, 첫번째 행 */
    grid-column: 1 / 2;
    grid-row: 1 / 2;
  }
  .free-section-top {
    /* 좌석 1-9 -> 오른쪽 열, 첫번째 행 */
    grid-column: 3 / 4;
    grid-row: 1 / 2;
  }
  .paid-section-bottom {
    /* 좌석 19-20 -> 왼쪽 열, 두번째 행 */
    grid-column: 1 / 2;
    grid-row: 2 / 3;
    /* margin-top: 25px; -> grid-gap으로 대체 */
  }
  .paid-section-top {
    /* 좌석 17-18 -> 오른쪽 열, 두번째 행 */
    grid-column: 3 / 4;
    grid-row: 2 / 3;
    /* margin-top: 25px; -> grid-gap으로 대체 */
  }

  /* --- 모바일 좌석 크기 (데스크탑과 동일하게 유지) --- */
  .seat {
    width: v-bind(seatSlotHeight + 'px');
    height: v-bind(seatSlotWidth + 'px');
    font-size: 1rem; /* 데스크탑 폰트 크기 유지 */
    /* 기타 필요한 .seat 기본 스타일은 상속받거나 여기에 명시 */
  }

  /* --- 모바일 Door (세로 막대) --- */
  .seat .seat-base {
    width: 10px; /* 세로 막대 너비 */
    height: v-bind((seatSlotWidth - 10) + 'px');
    bottom: auto; /* bottom 위치 해제 */
    left: auto; /* left/right 기본값 auto */
    right: auto;
    border-radius: 2px; /* 모서리 둥글기 */
  }

  /* 상단 행(.free-section-top, .paid-section-top) 내부 Door: 왼쪽에 배치 */
  .free-section-top .seat .seat-base,
  .paid-section-top .seat .seat-base {
    left: -5px; /* 버튼 왼쪽 바깥으로 5px 이동 (값 조절 가능) */
    right: auto;
  }

  /* 하단 행(.free-section-bottom, .paid-section-bottom) 내부 Door: 오른쪽에 배치 */
  .free-section-bottom .seat .seat-base,
  .paid-section-bottom .seat .seat-base {
    right: -5px; /* 버튼 오른쪽 바깥으로 5px 이동 (값 조절 가능) */
    left: auto;
    top: 5px;
  }

  /* --- 모바일 범례 --- */
  .seat-legend {
    gap: 15px;
    margin-top: 20px;
    padding-top: 15px;
    flex-wrap: wrap;
    justify-content: center;
  }
  .legend-item {
    font-size: 0.8rem;
  }
  .legend-box {
    width: 16px;
    height: 16px;
  }
}
</style>
