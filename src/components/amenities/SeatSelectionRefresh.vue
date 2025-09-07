<template>
  <div class="seat-selection-container">
    <h2>{{ $t('REFRESH_LOUNGE.pleaseSelectSeat') }}</h2>

    <div class="seat-layout-wrapper">
      <div class="section-label right-01-label">
        <button @click="openGallery(0)">{{ $t('REFRESH_LOUNGE.preview') }}</button>
      </div>
      <div class="section-label right-02-label">
        <button @click="openGallery(1)">{{ $t('REFRESH_LOUNGE.preview') }}</button>
      </div>
      <div class="section-label right-03-label">
        <button @click="openGallery(2)">{{ $t('REFRESH_LOUNGE.preview') }}</button>
      </div>
      <div class="section-label right-04-label">
        <button @click="openGallery(3)">{{ $t('REFRESH_LOUNGE.preview') }}</button>
      </div>
      <div class="section-label right-05-label">
        <button @click="openGallery(4)">{{ $t('REFRESH_LOUNGE.preview') }}</button>
      </div>
      <div class="section-label right-06-label">
        <button @click="openGallery(5)">{{ $t('REFRESH_LOUNGE.preview') }}</button>
      </div>
      <div class="section-label right-07-label">
        <button @click="openGallery(6)">{{ $t('REFRESH_LOUNGE.preview') }}</button>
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
            <button
              :class="getSeatClass(seat)"
              :disabled="!seat.status"
              @click="selectSeat(seat)"
              type="button"
              class="seat seat-paid"
            >
              {{ seat.number }}
              <div class="seat-base" :class="{ 'seat-base-left': seat.number === '1' }"></div>
            </button>
          </template>
        </div>
        <div class="seat-row paid-section-bottom">
          <div v-for="seat in paidSeatsBottom" :key="seat.id" class="seat-wrapper">
            <button
              :class="getSeatClass(seat)"
              :disabled="!seat.status"
              @click="selectSeat(seat)"
              type="button"
              class="seat seat-paid"
            >
              {{ seat.number }}
              <div class="seat-base"></div>
            </button>
          </div>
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
    :title="'리프레시라운지'"
    :imageList="customImages"
    :startIndex="galleryStartIndex"
    @closed="handleGalleryClose"
  />
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import Gallery from '@/components/Gallery.vue'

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
const seatSlotHeight = 70 // 슬롯 높이 (px)
const seatSlotWidth = 70 // 슬롯 너비 (px)
const seatSlotGapWidth = 70 // 슬롯 유료 무료 사이 Gap (px)
const seatLayoutWidthPc = seatSlotWidth * 3 + seatSlotWidth * 1.5 * 2 + seatSlotGapWidth + 20 // Pc 레이아웃 너비
const seatLayoutWidthMobile = seatSlotWidth * 1.5 * 2 + seatSlotWidth + 24 // Mobile 레이아웃 너비
const seatMainGapLeft = seatSlotWidth * 6 - (seatSlotWidth * 3 - 18) // Pc 메인 도어 좌측 Gap
const seatMainGapBottom = 6 // Pc 메인 도어 하단 Gap
const seatPaidGapLeft = seatSlotWidth * 8 - (seatSlotWidth * 2 - 7) // Pc 유료 도어 좌측 Gap
const seatPaidGapBottom = seatSlotHeight + 16 // Pc 유료 도어 하단 Gap
const seatMainGapLeftMobile = 8 // Mobile 메인 도어 좌측 Gap
const seatMainGapBottomMobile = seatSlotWidth * 8 - (seatSlotWidth * 9 - 45) // Mobile 메인 도어 하단 Gap
const seatPaidGapLeftMobile = seatSlotHeight + 18 // Mobile 유료 도어 좌측 Gap
const seatPaidGapBottomMobile = seatSlotWidth * 8 - (seatSlotWidth * 9 - 37) // Mobile 유료 도어 하단 Gap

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
  // 💡 [수정] 3, 4, 5번 좌석만 상단 무료 섹션에 포함
  sampleSeats.value.filter((s) => s.type === 'free' && ['3', '4', '5'].includes(s.number))
)
const freeSeatsBottom = computed(() =>
  // 💡 [수정] 하단 무료 섹션은 현재 없으므로 빈 배열 반환
  sampleSeats.value.filter(() => false)
)
const paidSeatsTop = computed(() =>
  // 💡 [수정] 1, 2번 좌석을 상단 유료 섹션에 포함
  sampleSeats.value.filter((s) => s.type === 'paid' && ['1', '2'].includes(s.number))
)
const paidSeatsBottom = computed(() =>
  // 💡 [수정] 6, 7번 좌석을 하단 유료 섹션에 포함
  sampleSeats.value.filter((s) => s.type === 'paid' && ['6', '7'].includes(s.number))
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
    'seat-paid': seat.type === 'paid' // 유료 좌석일 경우 'seat-paid' 클래스 추가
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
  padding: 30px 10px 20px 10px;
  /* background-color: #fff; */
  font-family: sans-serif;
  max-width: v-bind(seatLayoutWidthPc + 'px');
  margin: 30px auto;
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
  padding: 70px 10px 10px 10px;
  position: relative;
  border-radius: 0px; /* 8px good */
}

.section-label {
  position: absolute;
  top: 10px;
  display: flex;
  align-items: center;
  font-size: 0.75rem;
  color: #fff;
  padding: 2px 6px 2px 6px;
  background-color: #444444;
  border-radius: 0px;
}

.section-label.right-01-label {
  left: 291px;
  top: 70px;
}
.section-label.right-02-label {
  left: 443px;
  top: 70px;
}
.section-label.right-03-label {
  left: 24px;
  top: 42px;
}
.section-label.right-04-label {
  left: 94px;
  top: 42px;
}
.section-label.right-05-label {
  left: 163px;
  top: 42px;
}
.section-label.right-06-label {
  left: 60px;
  top: 160px;
}
.section-label.right-07-label {
  left: 164px;
  top: 160px;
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
  border-color: v-bind(seatAvailableBorderColor); /* --seat-border-selected */
  background-color: v-bind(seatCurridoorColor);
  /* 변수 값 직접 입력 */
  /* grid-template-columns: repeat(9, 70px)) minmax(5px, 0) repeat(2, 70px); */
  grid-template-columns:
    repeat(3, v-bind(seatSlotWidth + 'px')) minmax(v-bind(seatSlotGapWidth + 'px'), 0)
    repeat(2, v-bind(seatSlotWidth * 1.5 + 'px'));
  grid-template-rows: auto v-bind(seatSlotHeight / (3/2) + 'px') auto; /* 행 간격 - 슬롯 너비로 입력 */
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
  /* 좌석 3, 4, 5 */
  grid-column: 1 / 4; /* 💡 3칸 차지 */
  grid-row: 1;
}
.free-section-bottom {
  /* 현재 사용 안 함 */
  display: none;
}
.paid-section-top {
  /* 좌석 1, 2 */
  grid-column: 5 / 7; /* 💡 오른쪽 2칸 차지 */
  grid-row: 1;
  margin-top: v-bind(seatSlotHeight * -1 + 'px');
}
.paid-section-bottom {
  /* 좌석 6, 7 */
  grid-column: 1 / 4; /* 💡 왼쪽 2칸 차지 */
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

.seat.seat-paid {
  width: v-bind(seatSlotWidth * 1.5 + 'px');
  height: v-bind(seatSlotHeight + 'px');
  font-size: 1rem;
}

.seat .seat-base {
  position: absolute;
  /* --- 기본 위치 (상단 행): 버튼 아래 --- */
  bottom: -5px;
  top: auto; /* 기본값 명시 */
  /* --- 좌우 위치 및 크기 --- */
  right: -1px;
  height: 10px;
  width: v-bind((seatSlotWidth - 10) + 'px');
  background-color: v-bind(seatAvailableDoorColor);
  border-radius: 0px; /* 2px good */
}
.seat .seat-base.seat-base-left {
  position: absolute;
  /* --- 기본 위치 (상단 행): 버튼 아래 --- */
  bottom: -5px;
  top: auto; /* 기본값 명시 */
  /* --- 좌우 위치 및 크기 --- */
  left: -1px;
  height: 10px;
  width: v-bind((seatSlotWidth - 10) + 'px');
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
  gap: 10px;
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
    padding-left: 0px; /* 모바일에서는 padding-right 제거 */
    margin-left: -50px;
  }

  /* --- 모바일 레이블 스타일 및 순서 --- */
  .section-label {
    top: 0px;
    padding: 2px 6px 2px 6px;
    margin-right: -50px;
  }
  .section-label.right-01-label {
    left: 201px;
    top: 351px;
  }
  .section-label.right-02-label {
    left: 201px;
    top: 456px;
  }
  .section-label.right-03-label {
    left: 257px;
    top: 71px;
  }
  .section-label.right-04-label {
    left: 257px;
    top: 141px;
  }
  .section-label.right-05-label {
    left: 257px;
    top: 212px;
  }
  .section-label.right-06-label {
    left: 47px;
    top: 45px;
  }
  .section-label.right-07-label {
    left: 47px;
    top: 280px;
  }

  .section-label .total-seats {
    margin-left: 10px;
  }

  /* --- 모바일 좌석 레이아웃 그리드 --- */
  .seat-layout {
    border: 1px solid;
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

  /* 💡 [수정] 모바일 그리드 영역 배치 */
  .free-section-top {
    /* 좌석 3, 4, 5 */
    grid-column: 3 / 4; /* 왼쪽 열 */
    grid-row: 1 / 2; /* 첫번째 행 */
  }
  .paid-section-top {
    /* 좌석 1, 2 */
    grid-column: 3 / 4; /* 오른쪽 열 */
    grid-row: 3 / 4; /* 첫번째 행 */
    margin-right: v-bind(seatSlotHeight * -2 + 'px');
  }
  .paid-section-bottom {
    /* 좌석 6, 7 */
    grid-column: 1 / 2; /* 왼쪽 열 */
    grid-row: 1 / 2; /* 두번째 행 */
  }
  .free-section-bottom {
    /* 현재 사용 안 함 */
    display: none;
  }

  /* --- 모바일 좌석 크기 (데스크탑과 동일하게 유지) --- */
  .seat {
    width: v-bind(seatSlotHeight + 'px');
    height: v-bind(seatSlotWidth + 'px');
    font-size: 1rem; /* 데스크탑 폰트 크기 유지 */
    /* 기타 필요한 .seat 기본 스타일은 상속받거나 여기에 명시 */
  }

  .seat.seat-paid {
    width: v-bind(seatSlotHeight + 'px');
    height: v-bind(seatSlotWidth * 1.5 + 'px');
    font-size: 1rem;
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
