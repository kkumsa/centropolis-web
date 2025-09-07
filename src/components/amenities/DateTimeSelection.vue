<template>
  <div class="date-selection-container">
    <h2 class="title">{{ $t('GOLF_SEAT.pleaseSelectDate') }}</h2>
    <div class="calendar-box">
      <div class="calendar-title">{{ yearMonthLabel }}</div>
      <div class="calendar-grid">
        <div class="calendar-week-row">
          <div v-for="day in week1" :key="day.fullDate + '-weekday'" class="calendar-weekday">
            {{ day.weekday }}
          </div>
        </div>
        <div class="calendar-week-row">
          <div
            v-for="day in week1"
            :key="day.fullDate"
            :class="[
              'calendar-day',
              { today: day.isToday, selected: selectedDate === day.fullDate, disabled: !day.isOpen }
            ]"
            @click="day.isOpen && selectDay(day.fullDate)"
          >
            {{ day.day }}
          </div>
        </div>

        <div class="calendar-week-row" style="margin-top: 16px">
          <div v-for="day in week2" :key="day.fullDate + '-weekday'" class="calendar-weekday">
            {{ day.weekday }}
          </div>
        </div>
        <div class="calendar-week-row">
          <div
            v-for="day in week2"
            :key="day.fullDate"
            :class="[
              'calendar-day',
              { today: day.isToday, selected: selectedDate === day.fullDate, disabled: !day.isOpen }
            ]"
            @click="day.isOpen && selectDay(day.fullDate)"
          >
            {{ day.day }}
          </div>
        </div>
      </div>
    </div>
    <!-- <h2 class="title" style="margin-top: 48px">{{ $t('SLEEPING_ROOM.pleaseSelectTime') }}</h2> -->
    <h2 class="title" style="margin-top: 48px">{{ $t('GOLF_SEAT.pleaseSelectTime') }}</h2>
    <div class="time-select-row">
      <select v-model="startTime" class="time-select">
        <option value="" disabled>{{ $t('GOLF_SEAT.startTime') }}</option>
        <option
          v-for="timeOption in availableTimes"
          :key="timeOption.value"
          :value="timeOption.value"
          :disabled="timeOption.disabled"
        >
          {{ timeOption.display }} {{ timeOption.disabled ? '(마감)' : '' }}
        </option>
      </select>
      <span class="tilde">~</span>
      <select v-model="endTime" class="time-select" :disabled="!startTime">
        <option value="" disabled>{{ $t('GOLF_SEAT.endTime') }}</option>
        <option v-if="endTime" :value="endTime">{{ endTimeDisplay }}</option>
      </select>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'

// Props 정의 (상위 컴포넌트에서 시간 슬롯 데이터를 받아옴)
const props = defineProps({
  datetimeSlots: {
    type: Array,
    default: () => []
  },
  dateSelected: {
    type: String,
    default: null
  },
  timeSelected: {
    type: String,
    default: null
  },
  currentLang: {
    type: String,
    default: () => 'ko'
  },
  seatSelected: {
    type: String,
    default: null
  }
  // 예시를 위해 prop 대신 내부 데이터 사용
})
const emit = defineEmits(['handleDateTimeSelection'])

// --- 달력 상태 (State) ---
// --- 기본 상태 및 헬퍼 함수 (기존과 동일) ---
const weekdaysKo = ['일', '월', '화', '수', '목', '금', '토']
const weekdaysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const todayForCheck = new Date()
const todayFullDate = `${todayForCheck.getFullYear()}-${String(todayForCheck.getMonth() + 1).padStart(2, '0')}-${String(todayForCheck.getDate()).padStart(2, '0')}`

// --- ✨ 핵심 로직: 달력 데이터 생성 (computed로 변경) ---
const calendarDays = computed(() => {
  // 1. 이번 주의 '일요일'을 계산합니다. (핵심 변경 사항)
  const today = new Date()
  // 오늘 날짜에서 요일 숫자(일=0, 월=1...)만큼 이전으로 이동하여 이번 주 일요일을 찾습니다.
  const startDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() - today.getDay()
  )
  // 1. 오늘부터 14일간의 기본 달력 '템플릿'을 생성합니다.
  const baseCalendar = []

  for (let i = 0; i < 14; i++) {
    const date = new Date(startDate)
    date.setDate(startDate.getDate() + i)
    const day = date.getDate()
    const fullDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`

    baseCalendar.push({
      day: day,
      weekday: props.currentLang === 'ko' ? weekdaysKo[date.getDay()] : weekdaysEn[date.getDay()],
      fullDate: fullDate,
      isToday: i === today.getDay(),
      isOpen: false, // 템플릿은 기본적으로 비활성화 (disabled)
      seats: []
    })
  }

  // 2. Props로 받은 예약 가능 데이터를 Map으로 변환하여 검색 성능을 높입니다.
  const availableDataMap = new Map(props.datetimeSlots.map((item) => [item.date, item]))

  // 3. 14일짜리 템플릿에 예약 가능 데이터를 '병합'합니다.
  const mergedCalendar = baseCalendar.map((dayScaffold) => {
    const apiData = availableDataMap.get(dayScaffold.fullDate)

    // 해당 날짜에 대한 API 데이터가 있으면, 템플릿에 덮어씌웁니다.
    if (apiData) {
      return {
        ...dayScaffold, // isToday, day 등 기본 정보 유지
        isOpen: apiData.open, // API의 open 상태로 변경
        weekday: props.currentLang === 'ko' ? apiData.wodKor : apiData.wodEng, // API의 요일 정보 사용
        seats: apiData.seats // 실제 좌석 데이터 주입
      }
    }

    // API 데이터가 없으면, 기본 템플릿(isOpen: false)을 그대로 반환합니다.
    return dayScaffold
  })

  return mergedCalendar
})

// --- 달력을 2주로 나누기 위한 computed 속성 ---
const week1 = computed(() => calendarDays.value.slice(0, 7))
const week2 = computed(() => calendarDays.value.slice(7, 14))

// 반응형 상태 선언
// props.selectedDate가 있으면 그 값을, 없으면 오늘 날짜를 기본값으로 사용
const selectedDate = ref(props.dateSelected || todayFullDate)
const startTime = ref('') // 시작 시간
const endTime = ref('') // 종료 시간

const selectedSeat = ref(props.seatSelected || null)

const yearMonthLabel = computed(() => {
  const date = new Date(calendarDays.value[0]?.fullDate || Date.now())
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}`
})

//  선택된 날짜가 변경될 때마다 실행될 computed 속성
const availableTimes = computed(() => {
  if (!selectedDate.value) return []

  // 1. 선택된 날짜에 해당하는 데이터를 찾음
  const selectedDayData = props.datetimeSlots.find((day) => day.date === selectedDate.value)
  if (!selectedDayData || !selectedDayData.seats) return []
  // 2. 시간대별로 그룹화하여 예약 가능 여부 확인
  const timeGroups = selectedDayData.seats.reduce((acc, slot) => {
    if (!acc[slot.slot_start]) {
      acc[slot.slot_start] = { slots: [], slot_end: slot.slot_end }
    }
    acc[slot.slot_start].slots.push(slot)
    return acc
  }, {})

  // 3. 각 시간 옵션의 활성화/비활성화 상태를 계산하여 배열로 반환
  return Object.entries(timeGroups).map(([time, group]) => ({
    value: time, // 실제 데이터 값 (예: '14:00')
    display: convertTo12Hour(time), // 화면 표시 값 (예: '오후 2:00')
    slot_end: group.slot_end,
    disabled: !group.slots.some((slot) => slot.available)
  }))
})

onMounted(() => {
  if (props.timeSelected) {
    // 여기서 변경해야 watch 실행
    startTime.value = props.timeSelected
  }
})

// 4. endTime을 12시간제로 변환하여 보여줄 computed 속성 추가
const endTimeDisplay = computed(() => convertTo12Hour(endTime.value))

// 날짜가 바뀌면 선택된 시간을 초기화
watch(selectedDate, (newDate) => {
  //   startTime.value = '' // endTime은 startTime watcher가 알아서 처리
  const dateObj = new Date(newDate)
  // 선택된 날짜가 토요일(6) 일때만, 시작 시간과 종료 시간을 초기화 한다. (왜냐하면 토요일은 짧아)
  if (dateObj.getDay() == 6) {
    startTime.value = ''
    endTime.value = ''
  }
  emit('handleDateTimeSelection', {
    selectedDate: selectedDate.value,
    selectedStartTime: startTime.value, // 현재 선택된 시작 시간
    selectedEndTime: endTime.value // 방금 설정된 종료 시간
  })
  selectedSeat.value = null
})

// 시작 시간이 바뀌면 종료 시간을 자동으로 설정
watch(startTime, (newStartTime) => {
  if (newStartTime) {
    const selectedTimeOption = availableTimes.value.find((t) => t.value === newStartTime)
    if (selectedTimeOption) {
      endTime.value = selectedTimeOption.slot_end
      // 부모에게 'handleDateTimeSelection' 이벤트를 전달합니다.
      if (!selectedSeat.value) {
        // 맨 처음에 선택타석이 있는 경우는 제외하기 위함
        emit('handleDateTimeSelection', {
          selectedDate: selectedDate.value,
          selectedStartTime: newStartTime, // 현재 선택된 시작 시간
          selectedEndTime: endTime.value // 방금 설정된 종료 시간
        })
      } else {
        selectedSeat.value = null
      }
    }
  }
})

// --- 메소드 (Methods) ---
function selectDay(fullDate) {
  selectedDate.value = fullDate
}
function convertTo12Hour(time24) {
  if (!time24) return ''
  const [hour, minute] = time24.split(':')
  let h = parseInt(hour, 10)
  let period = ''
  if (props.currentLang == 'ko') {
    period = h >= 12 ? '오후' : '오전'
  } else {
    period = h >= 12 ? 'PM' : 'AM'
  }

  if (h > 12) {
    h -= 12
  } else if (h === 0) {
    h = 12
  }

  return `${period} ${h}:${minute}`
}
</script>

<style scoped>
.date-selection-container {
  background: #faf9f5;
  padding: 48px 40px 40px 40px;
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
  color: black;
}
/* 날짜(숫자) 글자 색상 */
.calendar-week-row .calendar-day:first-child,
.calendar-week-row .calendar-day:nth-child(7) {
  color: black;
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
  border: 2px solid #b57762;
  color: #ffffff;
  font-weight: 400;
  background: #b57762;
}

.calendar-day.disabled {
  opacity: 0.3;
  pointer-events: none;
  cursor: not-allowed;
}

.time-select-row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}
.time-select {
  width: 240px;
  height: 50px;
  border: 1px solid #e5e2da;
  font-size: 16px;
  padding: 0 16px;
  background: #fff;
  color: #222;
}
.tilde {
  font-size: 32px;
  color: #bfa293;
  margin: 0 8px;
}
.info-text {
  text-align: center;
  color: #bfa293;
  font-size: 16px;
  margin-top: 8px;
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
