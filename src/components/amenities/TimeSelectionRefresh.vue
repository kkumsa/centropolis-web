<template>
  <div class="time-selection-container">
    <h2>{{ $t('SLEEPING_ROOM.pleaseSelectTime') }}</h2>

    <div class="time-layout-wrapper">
      <div class="time-section">
        <h3>{{ $t('SLEEPING_ROOM.am') }}</h3>
        <div class="time-slot-row">
          <button
            v-for="slot in amSlots"
            :key="slot.id"
            type="button"
            class="time-slot"
            :class="getTimeSlotClass(slot)"
            :disabled="!slot.status"
            @click="selectTime(slot)"
          >
            {{ slot.time }}
          </button>
        </div>
      </div>

      <div class="time-section">
        <h3>{{ $t('SLEEPING_ROOM.pm') }}</h3>
        <div class="time-slot-row">
          <button
            v-for="slot in pmSlots"
            :key="slot.id"
            type="button"
            class="time-slot"
            :class="getTimeSlotClass(slot)"
            :disabled="!slot.status"
            @click="selectTime(slot)"
          >
            {{ slot.time }}
          </button>
        </div>
      </div>
      <div class="info-text">
        <div v-if="isMaxTimeSelected" class="max-selected">
          <AlertMessage type="warning" :show-icon="true" :default-radius="defaultRadius">
            {{ $t('SLEEPING_ROOM.reservationOnlyOneHour') }}</AlertMessage
          >
        </div>
        {{ $t('SLEEPING_ROOM.reservationOnlyOneHour') }}
      </div>
    </div>

    <div class="time-slot-legend">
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
</template>

<script setup>
import { onMounted, ref, computed, watch } from 'vue'
import AlertMessage from '@/components/amenities/AlertMessage.vue'

// --- 설정값 (색상) ---
const seatAvailableColor = '#fff'
const seatAvailableBorderColor = '#d0cbba'
const seatUnavailableColor = '#f0f0f0'
const seatUnavailableBorderColor = '#d0cbba' // Available과 동일
const seatSelectedColor = '#a47569'
const seatSelectedBorderColor = '#a47569' // Selected 배경과 동일
// --- Door/Curridoor/Size 관련 상수는 TimeSelection에 직접 사용되지 않음 ---
// --- 설정값 ---
const defaultRadius = ref(0)
const timeSlotWidth = 68
const timeSlotHeight = 30
const timeSlotGapWidth = 10
const timeLayoutWidthPc = timeSlotWidth * 6 + timeSlotGapWidth * 5 + 40 // Pc 레이아웃
const timeLayoutWidthMobile = timeSlotWidth * 3 + timeSlotGapWidth * 2 + 40 // Mobile 레이아웃

// Props 정의 (상위 컴포넌트에서 시간 슬롯 데이터를 받아옴)
const props = defineProps({
  timeSlots: Array, // 아래 templateTimeSlots 구조와 같은 배열을 prop으로 받습니다.
  currentDate: String,
  currentTime: String,
  gender: String,
  seatSelected: Number || null,
  timeSelected: Array || null
  // 예시를 위해 prop 대신 내부 데이터 사용
})

if (props.gender == 'Female' || props.gender == 'Male') {
  defaultRadius.value = 2 // 일단, 여성 수면실만 모서리 살짝 부드럽게 처리...
}

// Emits 정의 (시간 선택 시 상위 컴포넌트로 이벤트 전달)
const emit = defineEmits(['time-selected'])

// 내부 샘플 데이터 (실제 사용 시 props.timeSlots 사용)
const templateTimeSlots = ref(JSON.parse(JSON.stringify(props.timeSlots)))

// templateTimeSlots 를 loop 를 돌면서 templateTimeSlots.id 가 currentTime 보다 작으면 templateTimeSlots.status = false 처리한다.
console.log('currentTime', props.currentTime)
templateTimeSlots.value.forEach((slot) => {
  if (slot.id < props.currentTime) {
    slot.status = false
  }
})

// 현재 선택된 시간 슬롯 IDs (배열)
const selectedTimeIds = ref(null)

// 시간 선택의 초과 유무
const isMaxTimeSelected = ref(false)

// --- Watcher 추가: props.timeSlots가 변경될 때 selectedTimeIds 초기화 ---
watch(
  () => props.timeSlots,
  () => {
    console.log('좌선 선택이 변경되어 시간 선택을 초기화 합니다.')
    selectedTimeIds.value = [] // 선택 상태를 빈 배열로 초기화
    // 필요하다면 선택이 초기화되었다는 이벤트를 emit 할 수도 있습니다.
    console.log(templateTimeSlots.value)
    emit('time-selected', [])
  },
  {
    deep: true // 배열 내부 요소까지 감지해야 한다면 deep: true 추가 (보통은 필요 없음)
  }
)

onMounted(() => {
  // 좌석 선택 시 초기화
  if (props.timeSelected) {
    selectedTimeIds.value = props.timeSelected
    //console.log('선택된 시간:', selectedTimeIds.value)
  }
})

// 시간 데이터 필터링 (오전/오후)
const amSlots = computed(() => templateTimeSlots.value.filter((slot) => slot.period === 'am'))
const pmSlots = computed(() => templateTimeSlots.value.filter((slot) => slot.period === 'pm'))

const titleText = computed(() => {
  const defaultTitle = '시간을 선택해 주세요' // 기본 제목
  // 1. templateTimeSlots.value가 유효한 배열인지, 그리고 비어있지 않은지 확인
  //     빈 배열이거나 배열이 아니면 바로 "가능한 시간 없음" 처리 (또는 기본 제목)
  if (!props.seatSelected) {
    // return defaultTitle; // 또는 아래처럼 처리
    return '위 좌석을 선택해 주세요'
  }
  // 2. 배열의 모든 요소(slot)가 slot.status === false 조건을 만족하는지 검사
  //     Array.prototype.every() 사용: 모든 요소가 조건을 만족하면 true 반환
  const allUnavailable = templateTimeSlots.value.every((slot) => slot.status === false)

  // 3. 조건에 따라 텍스트 반환
  if (allUnavailable) {
    return '다른 좌석을 선택해 주세요' // 모든 슬롯이 사용 불가능할 때
  } else {
    return defaultTitle // 사용 가능한 슬롯이 하나라도 있을 때
  }
})

// --- 헬퍼 함수: 시간 문자열을 분으로 변환 ---
const parseTimeToMinutes = (timeStr) => {
  if (!timeStr || !timeStr.includes(':')) return NaN
  try {
    const [hours, minutes] = timeStr.split(':').map(Number)
    return hours * 60 + minutes
  } catch (e) {
    return NaN
  }
}

// --- 헬퍼 함수: 두 시간 슬롯 ID가 연속적인지 확인 (30분 차이) ---
const areAdjacent = (id1, id2) => {
  const minutes1 = parseTimeToMinutes(id1)
  const minutes2 = parseTimeToMinutes(id2)
  // 유효하지 않은 시간이거나 시간 차이가 정확히 30분이 아니면 false
  if (isNaN(minutes1) || isNaN(minutes2) || Math.abs(minutes1 - minutes2) !== 30) {
    return false
  }
  return true
}

// --- 시간 선택 로직 (수정됨) ---
const selectTime = (clickedSlot) => {
  if (!clickedSlot.status) return // 사용 불가 슬롯은 무시

  const clickedId = clickedSlot.id

  const currentIds = Array.isArray(selectedTimeIds.value) ? selectedTimeIds.value : []
  const currentlySelected = [...currentIds] // 안전하게 배열 복사
  // 클릭시 무조건 일단, false
  isMaxTimeSelected.value = false // 1시간 예약 상태로 변경

  if (currentlySelected.includes(clickedId)) {
    // --- Case 1: 이미 선택된 슬롯을 클릭 -> 해당 슬롯 선택 해제 ---
    selectedTimeIds.value = currentlySelected.filter((id) => id !== clickedId)
  } else {
    // --- Case 2: 선택되지 않은 사용 가능한 슬롯을 클릭 ---
    if (currentlySelected.length === 0) {
      // --- Subcase 2a: 아무것도 선택되지 않았을 때 -> 클릭한 슬롯 선택 ---
      selectedTimeIds.value = [clickedId]
    } else if (currentlySelected.length === 1) {
      // --- Subcase 2b: 1개만 선택되어 있을 때 ---
      const firstSelectedId = currentlySelected[0]
      if (areAdjacent(firstSelectedId, clickedId)) {
        // -> 연속된 시간이면 두 번째 슬롯으로 추가 (1시간 예약) ---
        const times = [firstSelectedId, clickedId].sort(
          (a, b) => parseTimeToMinutes(a) - parseTimeToMinutes(b)
        )
        selectedTimeIds.value = times
      } else {
        // -> 연속된 시간이 아니면 기존 선택 해제 후 새 슬롯 선택 ---
        selectedTimeIds.value = [clickedId]
      }
    } else {
      // --- Subcase 2c: 이미 2개(1시간)가 선택되어 있을 때 (isMaxTimeSelected is true) ---
      // clickedId는 currentlySelected에 없는 새로운 슬롯임 (Case 1에서 걸러짐)
      // 현재 선택된 두 슬롯은 currentlySelected[0]과 currentlySelected[1] (정렬되어 있음)

      // 클릭된 슬롯이 현재 선택된 1시간 블록의 양쪽 끝 중 하나와 연속되는지 확인
      const isAdjacentToBlockStart = areAdjacent(currentlySelected[0], clickedId)
      const isAdjacentToBlockEnd = areAdjacent(currentlySelected[1], clickedId)

      if (isAdjacentToBlockStart || isAdjacentToBlockEnd) {
        // -> 이어지는 시간(1.5시간째)을 선택하려고 함 -> 선택하지 않음 (기존 1시간 선택 유지)
        // isMaxTimeSelected가 true인 상태이며, 여기서 선택을 막습니다.
        isMaxTimeSelected.value = true // 1시간 예약 상태로 변경
        return // 아무것도 변경하지 않음
      } else {
        // -> 이어지는 시간이 아니면 기존 선택(2개) 모두 해제 후 새 슬롯(1개) 선택 ---
        selectedTimeIds.value = [clickedId]
      }
    }
  }

  // Emit 전에도 selectedTimeIds.value가 배열인지 확인
  const finalSelectedIds = Array.isArray(selectedTimeIds.value) ? selectedTimeIds.value : []
  // 변경된 선택 정보(선택된 슬롯 객체 배열)를 부모로 emit
  const selectedObjects = templateTimeSlots.value.filter((slot) =>
    finalSelectedIds.includes(slot.id)
  )
  emit('time-selected', selectedObjects)
}

// --- CSS 클래스 반환 함수 (변경: includes 확인) ---
const getTimeSlotClass = (timeSlot) => {
  // selectedTimeIds.value가 배열인지 먼저 확인
  const isSelected = Array.isArray(selectedTimeIds.value)
    ? selectedTimeIds.value.includes(timeSlot.id) // 배열이면 includes 실행
    : false // 배열이 아니면(null 등) false 반환

  return {
    available: timeSlot.status === true,
    unavailable: timeSlot.status === false,
    selected: isSelected // 확인된 isSelected 값 사용
  }
}
</script>

<style scoped>
/* CSS 변수 정의 블록은 제거되었습니다 */

.time-selection-container {
  padding: 0px 10px 20px 10px;
  font-family: sans-serif;
  border: 0px solid red;
  width: 100%;
  max-width: v-bind(timeLayoutWidthPc + 'px');
  margin: 30px auto;
}

.time-selection-container h2 {
  text-align: center;
  margin-bottom: 10px;
  font-size: 1.5rem;
  font-weight: normal;
  color: #333;
}

.time-layout-wrapper {
  /* background-color: #f7f5f0;*/ /* --layout-bg-color */
  padding: 20px 10px 10px 10px;
  border-radius: 0px; /* 8px good */
}

.time-section {
  margin-bottom: 25px;
}

.time-section:last-of-type {
  margin-bottom: 0;
}

.time-section h3 {
  font-size: 1.1rem;
  font-weight: normal;
  color: #444;
  margin-bottom: 15px;
  padding-bottom: 5px;
  border-bottom: 1px solid #eee;
}

.time-slot-row {
  display: flex;
  flex-wrap: wrap;
  gap: v-bind(timeSlotGapWidth + 'px');
}

/* --- 시간 슬롯 스타일 (v-bind 적용) --- */
.time-slot {
  background-color: v-bind(seatAvailableColor);
  border: 1px solid v-bind(seatAvailableBorderColor);
  color: #333; /* 텍스트 색상은 기본 유지 */
  /*padding: 10px 15px;*/
  min-width: v-bind(timeSlotWidth + 'px');
  min-height: v-bind(timeSlotHeight + 'px');
  text-align: center;
  border-radius: v-bind(defaultRadius + 'px');
  font-size: 0.8rem;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.time-slot.unavailable {
  background-color: v-bind(seatUnavailableColor);
  border-color: v-bind(seatUnavailableBorderColor);
  color: #b0b0b0; /* 비활성 텍스트 색상 유지 */
  cursor: not-allowed;
  opacity: 0.7;
}

.time-slot.selected {
  background-color: v-bind(seatSelectedColor);
  border-color: v-bind(seatSelectedBorderColor);
  color: v-bind(seatAvailableColor); /* 선택 시 텍스트 흰색 */
}

.time-slot:not(.unavailable):not(.selected):hover {
  border-color: #b0b0b0;
  background-color: #f8f8f8;
}

.time-slot:disabled {
  opacity: 0.7;
}

.info-text {
  position: relative;
  text-align: center;
  padding: 2px 15px 14px 15px;
  margin-top: 17px;
  font-size: 0.9rem;
  color: #666;
}

.info-text .max-selected {
  white-space: nowrap;
  position: absolute;
  top: 20%;
  left: 50%;
  transform: translate(-50%, -50%);
}

/* --- 범례 스타일 (v-bind 적용) --- */
.time-slot-legend {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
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
  border: 1px solid v-bind(seatAvailableBorderColor);
  margin-right: 8px;
  display: inline-block;
  border-radius: v-bind(defaultRadius + 'px'); /* 3px good */
}

.legend-box.selected {
  background-color: v-bind(seatSelectedColor);
  border-color: v-bind(seatSelectedBorderColor);
}

.legend-box.available {
  background-color: v-bind(seatAvailableColor);
  border-color: v-bind(seatAvailableBorderColor);
}

.legend-box.unavailable {
  background-color: v-bind(seatUnavailableColor);
  border-color: v-bind(seatUnavailableBorderColor);
}

/* --- 모바일 반응형 스타일 (767px 이하) --- */
@media (max-width: 767px) {
  .time-selection-container {
    padding: 30px 10px 20px 10px;
    font-family: sans-serif;
    width: 100%;
    max-width: v-bind(timeLayoutWidthMobile + 'px');
    margin: 30px auto;
  }
}
</style>
