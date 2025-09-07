<template>
  <div class="date-selection-container">
    <h2 class="title">{{ $t('GOLF_SEAT.pleaseSelectDate') }}</h2>
    <div class="calendar-box">
      <div class="calendar-title-container">
        <button @click="goToPreviousMonth" class="nav-arrow">‹</button>
        <div class="calendar-title">{{ yearMonthLabel }}</div>
        <button @click="goToNextMonth" class="nav-arrow">›</button>
      </div>

      <div class="calendar-grid">
        <div class="calendar-week-row">
          <div
            v-for="weekday in props.currentLang === 'ko' ? weekdaysKo : weekdaysEn"
            :key="weekday"
            class="calendar-weekday"
          >
            {{ weekday }}
          </div>
        </div>

        <div v-for="(week, weekIndex) in calendarWeeks" :key="weekIndex" class="calendar-week-row">
          <div
            v-for="day in week"
            :key="day.fullDate"
            :class="[
              'calendar-day',
              {
                selected: selectedDate === day.fullDate,
                disabled: !day.isOpen & !day.isToday,
                today: day.isToday,
                'not-current-month': !day.isCurrentMonth
              }
            ]"
            @click="day.isOpen && selectDay(day.fullDate)"
          >
            {{ day.day }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'

const props = defineProps({
  dateSlotData: { type: Array, default: () => [] },
  dateSelected: { type: String, default: null },
  currentLang: { type: String, default: 'ko' }
})

const emit = defineEmits(['handleDateSelection'])

// 현재 표시 중인 월 ---
const currentDate = ref(new Date())

// --- 기본 상태 및 헬퍼 함수 ---
const weekdaysKo = ['일', '월', '화', '수', '목', '금', '토']
const weekdaysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const todayFullDate = new Date().toLocaleDateString('en-CA') // 'YYYY-MM-DD' 형식

// --- 월 단위 달력 데이터 생성 (computed) ---
const calendarDays = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()

  // 1. 현재 월의 첫날과 마지막날 계산
  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)

  // 2. 달력 그리드의 시작 날짜(첫날 이전의 일요일) 계산
  const startDate = new Date(firstDayOfMonth)
  startDate.setDate(startDate.getDate() - firstDayOfMonth.getDay())

  // 3. 42개(6주)의 달력 셀 템플릿 생성
  const baseCalendar = []
  for (let i = 0; i < 42; i++) {
    const date = new Date(startDate)
    date.setDate(startDate.getDate() + i)
    const day = date.getDate()
    const fullDate = date.toLocaleDateString('en-CA')

    baseCalendar.push({
      day: day,
      fullDate: fullDate,
      isToday: fullDate === todayFullDate,
      isCurrentMonth: date.getMonth() === month, // 현재 월에 속하는지 여부
      isOpen: false, // 기본적으로 비활성화
      seats: []
    })
  }

  // 4. 예약 가능 날짜 배열을 Set으로 변환하여 조회 성능을 높입니다.
  const availableDateSet = new Set(props.dateSlotData)

  // 5. Set의 .has() 메소드를 사용하여 예약 가능한지 확인하고 병합합니다.
  return baseCalendar.map((dayScaffold) => {
    const isAvailable = availableDateSet.has(dayScaffold.fullDate)
    // isAvailable 값에 따라 isOpen 상태를 설정하여 반환합니다.
    return { ...dayScaffold, isOpen: isAvailable }
  })
})

// --- 템플릿 렌더링을 위한 주(week) 단위 데이터 ---
const calendarWeeks = computed(() => {
  const chunks = []
  for (let i = 0; i < calendarDays.value.length; i += 7) {
    chunks.push(calendarDays.value.slice(i, i + 7))
  }
  return chunks
})

// --- 반응형 상태 선언 ---
const selectedDate = ref(props.dateSelected)

// --- 네비게이션과 제목을 위한 computed ---
const yearMonthLabel = computed(() => {
  return `${currentDate.value.getFullYear()}.${String(currentDate.value.getMonth() + 1).padStart(2, '0')}`
})

// --- 네비게이션 메소드 ---
function goToPreviousMonth() {
  currentDate.value = new Date(currentDate.value.setMonth(currentDate.value.getMonth() - 1))
}
function goToNextMonth() {
  currentDate.value = new Date(currentDate.value.setMonth(currentDate.value.getMonth() + 1))
}

watch(selectedDate, (newDate) => {
  // selectedDate가 변경될 때마다 부모 컴포넌트로 이벤트를 보냅니다.
  if (newDate) {
    emit('handleDateSelection', { selectedDate: newDate })
  }
})

onMounted(() => {
  let initialDate

  // 1. props로 전달된 선택된 날짜가 있으면 최우선으로 사용합니다.
  if (props.dateSelected) {
    initialDate = props.dateSelected
  }
  // 2. 전달된 날짜가 없고, 예약 가능한 날짜가 있으면 그 중 첫 번째 날짜를 사용합니다.
  else if (props.dateSlotData && props.dateSlotData.length > 0) {
    initialDate = props.dateSlotData[0]
  }
  // 3. 전달된 날짜도 없고, 예약 가능한 날짜도 없으면 '오늘' 날짜를 사용합니다.
  else {
    initialDate = todayFullDate
  }

  // 결정된 초기 날짜를 selectedDate에 할당합니다.
  selectedDate.value = initialDate

  // 달력의 현재 보이는 월도 초기 날짜에 맞춰줍니다.
  currentDate.value = new Date(initialDate)
})

function selectDay(fullDate) {
  selectedDate.value = fullDate
}
</script>

<style scoped>
.calendar-title-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.calendar-title {
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 0;
  text-align: center;
}
.nav-arrow {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 24px;
  color: #333;
  padding: 0 16px;
}
.calendar-grid {
  display: flex;
  flex-direction: column;
  gap: 8px; /* 주(week) 사이의 간격 */
}
.calendar-week-row {
  display: flex;
  justify-content: space-around;
}

/* 현재 월에 속하지 않는 날짜 스타일 */
.calendar-day.not-current-month {
  color: #ccc;
}
.calendar-day.disabled {
  /* color 보다는 opacity로 비활성화를 표현하는 것이 일관적입니다. */
  opacity: 0.35;
  pointer-events: none;
  cursor: not-allowed;
  background-color: transparent !important; /* 선택된 스타일 등 덮어쓰기 */
  border-color: transparent !important;
}

.date-selection-container {
  background: #faf9f5;
  padding: 30px 40px 40px 40px;
  max-width: 500px;
  width: 100%;
  margin: 0 auto;
}
.title {
  text-align: center;
  font-size: 1.5rem;
  font-weight: normal;
  margin-bottom: 32px;
}
.calendar-box {
  background: #fff;
  padding: 32px 24px 24px 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  margin-bottom: 32px;
}
.calendar-title {
  font-size: 20px;
  font-weight: 500;
  margin-bottom: 20px;
  text-align: left;
}
.calendar-grid {
  display: flex;
  flex-direction: column; /* 주(week)를 세로로 쌓음 */
}
.calendar-week-row {
  display: flex;
  justify-content: space-around; /* space-between 대신 around로 약간의 여백 확보 */
}
/* 요일(일, 월) 글자 색상 */
.calendar-week-row .calendar-weekday:first-child,
.calendar-week-row .calendar-weekday:nth-child(7) {
}
/* 날짜(숫자) 글자 색상 */
.calendar-week-row .calendar-day:first-child,
.calendar-week-row .calendar-day:nth-child(7) {
}
.calendar-week-row .calendar-day:first-child.selected,
.calendar-week-row .calendar-day:nth-child(7).selected {
  color: #ffffff; /* .selected 상태의 글자 색상으로 덮는다. */
  font-weight: 400;
}
.calendar-weekday {
  width: 40px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  flex-basis: 14%; /* 7개 아이템이므로 1/7 너비 */
  text-align: center;
}
.calendar-weekdays {
  color: black;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 0 32px;
  font-size: 20px;
  margin-bottom: 8px;
}
.calendar-day {
  color: black;
  width: 40px;
  height: 40px;
  /* line-height와 text-align을 삭제하고 아래 Flexbox 속성으로 대체합니다. */
  display: flex;
  justify-content: center; /* 가로 중앙 정렬 */
  align-items: center; /* 세로 중앙 정렬 */
  border: 2px solid white;
  border-radius: 50%;
  transition: all 0.2s;
  cursor: pointer;
  box-sizing: border-box;
}

.calendar-day.today {
  border: 2px solid #b57762;
  font-weight: 400;
}

.calendar-day.selected {
  border: 2px solid #d0cbba;
  color: #ffffff;
  font-weight: 400;
  background: #b57762;
}

.calendar-day.disabled {
  opacity: 0.3;
  pointer-events: none;
  cursor: not-allowed;
}

.calendar-day.today.disabled {
  border-color: #b57762; /* 'today'의 테두리 색상을 유지 */
  color: #000; /* 글자색만 비활성화 */
}

/* --- 모바일 반응형 스타일 (767px 이하) --- */
@media (max-width: 767px) {
  .date-selection-container {
    padding: 20px 20px 20px 20px;
    max-width: 500px;
    width: 100%;
    margin: 0 auto;
  }
  .title {
    font-size: 1.3rem;
  }
}
</style>
