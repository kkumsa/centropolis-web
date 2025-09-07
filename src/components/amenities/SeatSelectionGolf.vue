<template>
  <div class="seat-selection-container">
    <h2>{{ $t('GOLF_SEAT.pleaseSelectSeat') }}</h2>

    <div class="seat-layout-wrapper">
      <div class="section-label top-label">
        {{ $t('RESERVATION_COMMON.total') }} 4{{ $t('RESERVATION_COMMON.seats') }}
      </div>
      <div class="section-label left-label">
        <button @click="openGallery(3)">{{ $t('GOLF_SEAT.preview') }}</button>
      </div>
      <div class="section-label right-01-label">
        <button @click="openGallery(0)">{{ $t('GOLF_SEAT.preview') }}</button>
      </div>
      <div class="section-label right-02-label">
        <button @click="openGallery(1)">{{ $t('GOLF_SEAT.preview') }}</button>
      </div>
      <div class="section-label right-03-label">
        <button @click="openGallery(2)">{{ $t('GOLF_SEAT.preview') }}</button>
      </div>
      <div class="seat-layout">
        <div class="seat-row free-section-left">
          <button
            v-for="seat in freeSeatsLeft"
            :key="seat.id"
            :class="getSeatClass(seat)"
            :disabled="!seat.status"
            @click="selectSeat(seat)"
            type="button"
            class="seat"
          >
            <span>{{ seat.number }}</span>
          </button>
        </div>
        <div class="seat-row free-section-right">
          <button
            v-for="seat in freeSeatsRight"
            :key="seat.id"
            :class="getSeatClass(seat)"
            :disabled="!seat.status"
            @click="selectSeat(seat)"
            type="button"
            class="seat"
          >
            {{ seat.number }}
          </button>
        </div>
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
    v-model="isGalleryOpen"
    :title="'골프 타석'"
    :imageList="customImages"
    :startIndex="galleryStartIndex"
    @closed="handleGalleryClose"
  />
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import Gallery from '@/components/Gallery.vue'
import Tooltip from '@/components/amenities/Tooltip.vue'

const props = defineProps({
  seats: {
    type: Array,
    default: () => []
  },
  seatSelected: {
    type: String,
    default: null
  },
  previewImages: {
    type: Array,
    default: () => []
  },
  //   timeSelected: {
  //     type: String,
  //     default: null
  //   },
  currentLang: {
    type: String,
    default: () => 'ko'
  }
  // 예시를 위해 prop 대신 내부 데이터 사용
})
const emit = defineEmits(['handleSeatSelection'])

// --- 설정값 ---
const seatAvailableColor = '#fff' //
const seatAvailableBorderColor = '#d0cbba' //
const seatAvailableDoorColor = '#d0cbba' //
const seatUnavailableColor = '#E0E0E0' //
const seatUnavailableBorderColor = '#d0cbba'
const seatUnavailableDoorColor = '#d0cbba'
const seatSelectedColor = '#B57762' //
const seatSelectedBorderColor = '#d0cbba' //
const seatSelectedDoorColor = '#d0cbba' //
const seatLayoutColor = '#FBFAF6' //
const seatCurridoorColor = '#EDE9DE' //
const seatSlotHeight = 80 // 슬롯 높이 (px)
const seatSlotWidth = 160 // 슬롯 너비 (px)
const seatSlotGapWidth = 2 // 슬롯 유료 무료 사이 Gap (px)
const seatLayoutWidthPc = 280 // Pc 레이아웃 너비

// 내부 샘플 데이터 (실제 사용 시 props.seats 사용)
const sampleSeats = ref(props.seats)

// 현재 선택된 좌석 ID
const selectedSeatId = ref(null)

// 좌석 데이터 필터링 (레이아웃 구성용)
const freeSeatsLeft = computed(() =>
  sampleSeats.value.filter((s) => s.type === 'golfseat' && parseInt(s.number) >= 4)
)
const freeSeatsRight = computed(() =>
  sampleSeats.value.filter((s) => s.type === 'golfseat' && parseInt(s.number) < 4)
)

onMounted(() => {
  // 좌석 선택 시 초기화
  if (props.seatSelected) {
    selectedSeatId.value = props.seatSelected
  }
  console.log('props.seats', props.seats)
})

// 좌석 선택 함수
const selectSeat = (seat) => {
  if (seat.status === true) {
    // 이미 선택된 좌석을 다시 클릭하면 선택 해제 (선택사항)
    if (selectedSeatId.value === seat.id) {
      selectedSeatId.value = null
      emit('handleSeatSelection', null) // 선택 해제 이벤트
    } else {
      selectedSeatId.value = seat.id
      emit('handleSeatSelection', {
        id: selectedSeatId.value,
        display_id: seat.display_id
      })
    }
  }
}

// 좌석 상태에 따른 CSS 클래스 반환 함수
const getSeatClass = (seat) => {
  return {
    available: seat.status === true,
    unavailable: seat.status === false,
    selected: selectedSeatId.value === seat.id
  }
}

const galleryStartIndex = ref(0) // 갤러리 시작 인덱스를 저장할 변수
const isGalleryOpen = ref(false)
const openGallery = (index) => {
  galleryStartIndex.value = index // 클릭된 버튼에 맞는 인덱스로 설정
  isGalleryOpen.value = true // 갤러리 열기
}

// 외부에서 전달할 이미지 목록 (선택 사항)
const customImages = ref(props.previewImages)

const handleGalleryClose = () => {
  console.log('갤러리가 닫혔습니다.')
}
</script>

<style scoped>
/* --- 기본 컨테이너 및 제목 --- */
.seat-selection-container {
  background: #faf9f5;
  border-radius: 2px;
  padding: 48px 32px 32px 32px;
  width: 100%;
  box-sizing: border-box;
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
  /* background-color: v-bind(seatLayoutColor); */
  width: v-bind(seatLayoutWidthPc + 'px');
  padding: 60px 10px 10px 10px;
  border-radius: 0px; /* 8px good */
  position: relative;
  margin-bottom: 32px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto;
}

.section-label {
  position: absolute;
  top: 79px;
  display: flex;
  align-items: center;
  font-size: 0.85rem;
  color: #fff;
  padding: 2px 10px 2px 13px;
  background-color: #676767;
  border-radius: 2px;
}

.section-label.top-label {
  left: 0px;
  top: 27px;
  color: black;
  padding: 2px 10px 2px 13px;
  background-color: #faf9f5;
}
.section-label.left-label {
  left: -75px;
  top: 141px;
}
.section-label.right-01-label {
  right: -75px;
  top: 61px;
}
.section-label.right-02-label {
  right: -75px;
  top: 141px;
}
.section-label.right-03-label {
  right: -75px;
  top: 221px;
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
  border-left: 1px solid;
  border-right: 1px solid;
  border-color: v-bind(seatAvailableBorderColor); /* --seat-border-selected */
  background-color: v-bind(seatCurridoorColor);
  grid-template-columns:
    repeat(1, v-bind(seatSlotHeight + 'px')) minmax(v-bind(seatSlotGapWidth + 'px'), 0)
    repeat(2, v-bind(seatSlotWidth + 20 + 'px'));
  grid-template-rows: auto v-bind(seatSlotHeight + 'px') auto; /* 행 간격 - 슬롯 너비로 입력 */
  gap: 41px; /* 좌석 간격 */
  height: 241px;
  justify-content: center;
  align-items: center;
  width: v-bind(seatLayoutWidthPc + 1 + 'px');
}

/* --- 좌석 행 (Flex 컨테이너) --- */
.seat-row {
  display: flex;
  flex-direction: column; /* 좌석 세로 쌓기 */
  flex-wrap: nowrap;
  gap: 0px; /* 좌석 간격 직접 입력 */
  align-items: center;
  margin-left: 222px;
}

/* 그리드 영역 배치 */
.free-section-left {
  grid-column: 1 / 2;
  grid-row: 1 / 1;
  transform: rotate(90deg);
  transform-origin: top left; /* 회전 기준을 왼쪽 상단으로 변경 */
  margin-top: 160px;
}
.free-section-left .seat span {
  display: block; /* transform 속성이 안정적으로 적용되도록 block 요소로 변경 */
  transform: rotate(-90deg); /* 안에 숫자만 역회전 */
}
.free-section-right {
  grid-column: 2 / 2;
  grid-row: 1 / 1;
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

.seat.unavailable {
  background-color: v-bind(seatUnavailableColor); /* --seat-bg-selected */
  border-color: v-bind(seatUnavailableBorderColor); /* --seat-border-selected */
  color: #b0b0b0; /* --seat-text-unavailable */
  cursor: not-allowed;
}

.seat.selected {
  background-color: v-bind(seatSelectedColor); /* --seat-bg-selected */
  border-color: v-bind(seatSelectedBorderColor); /* --seat-border-selected */
  color: #fff; /* --seat-text-selected */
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
  .seat-layout-wrapper {
    width: v-bind(seatLayoutWidthPc + 'px');
    padding: 40px 10px 10px 10px;
  }
  /* --- 전체 컨테이너 조정 --- */
  .seat-selection-container {
    padding: 40px 10px;
  }
  .seat-selection-container h2 {
    font-size: 1.3rem;
    margin: 0 0 20px 0;
  }
  .section-label.top-label {
    left: 0px;
    top: 10px;
  }
  .section-label.left-label {
    left: 0px;
    top: 286px;
  }
  .section-label.right-01-label {
    right: 0px;
    top: 10px;
  }
  .section-label.right-02-label {
    right: 120px;
    top: 195px;
    transform: rotate(270deg);
    transform-origin: top left; /* 회전 기준을 왼쪽 상단으로 변경 */
  }
  .section-label.right-03-label {
    right: 0px;
    top: 286px;
  }

  /* --- 모바일 범례 --- */
  .seat-legend {
    gap: 15px;
    margin-top: 50px;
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
