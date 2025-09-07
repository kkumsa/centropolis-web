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
                'start-date': day.isStartDate,
                'end-date': day.isEndDate,
                'in-range': day.isInRange,
                disabled: !day.isOpen,
                today: day.isToday,
                'not-current-month': !day.isCurrentMonth
              }
            ]"
            @click="day.isOpen && selectDay(day.fullDate)"
          >
            <span class="day-number">{{ day.day }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'

// Props now accept start and end dates for initial selection
const props = defineProps({
  startDateSelected: { type: String, default: null },
  endDateSelected: { type: String, default: null },
  currentLang: { type: String, default: 'ko' }
})

const emit = defineEmits(['date-selected'])

// State for the currently displayed month
const currentDate = ref(new Date())

// --- State for Range Selection ---
const startDate = ref(null)
const endDate = ref(null)

// --- Helpers and Constants ---
const weekdaysKo = ['일', '월', '화', '수', '목', '금', '토']
const weekdaysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const todayFullDate = new Date().toLocaleDateString('en-CA') // 'YYYY-MM-DD' format

// --- Computed property to generate calendar days with range information ---
const calendarDays = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()
  const firstDayOfMonth = new Date(year, month, 1)
  const gridStartDate = new Date(firstDayOfMonth)
  gridStartDate.setDate(gridStartDate.getDate() - firstDayOfMonth.getDay())

  const days = []
  for (let i = 0; i < 42; i++) {
    const date = new Date(gridStartDate)
    date.setDate(gridStartDate.getDate() + i)
    const fullDate = date.toLocaleDateString('en-CA')
    const isOpen = fullDate >= todayFullDate

    // Determine if the date is part of the selected range
    const isStartDate = fullDate === startDate.value
    const isEndDate = fullDate === endDate.value
    const isInRange =
      startDate.value && endDate.value && fullDate > startDate.value && fullDate < endDate.value

    days.push({
      day: date.getDate(),
      fullDate: fullDate,
      isToday: fullDate === todayFullDate,
      isCurrentMonth: date.getMonth() === month,
      isOpen: isOpen,
      isStartDate,
      isEndDate,
      isInRange
    })
  }
  return days
})

// --- Computed property to group days into weeks ---
const calendarWeeks = computed(() => {
  const chunks = []
  for (let i = 0; i < calendarDays.value.length; i += 7) {
    chunks.push(calendarDays.value.slice(i, i + 7))
  }
  return chunks
})

// --- Computed property for the month/year title ---
const yearMonthLabel = computed(() => {
  return `${currentDate.value.getFullYear()}.${String(currentDate.value.getMonth() + 1).padStart(2, '0')}`
})

// --- Navigation methods ---
function goToPreviousMonth() {
  currentDate.value = new Date(currentDate.value.setMonth(currentDate.value.getMonth() - 1))
}
function goToNextMonth() {
  currentDate.value = new Date(currentDate.value.setMonth(currentDate.value.getMonth() + 1))
}

// --- Watcher to emit event when a full range is selected ---
watch([startDate, endDate], ([newStart, newEnd]) => {
  if (newStart && newEnd) {
    emit('date-selected', { startDate: newStart, endDate: newEnd })
    // console.log('#date-selected', newStart, newEnd)
  }
})

// --- onMounted hook to set the initial state ---
onMounted(() => {
  // Set initial dates from props if they are valid
  if (props.startDateSelected && props.startDateSelected >= todayFullDate) {
    startDate.value = props.startDateSelected
    if (props.endDateSelected && props.endDateSelected > props.startDateSelected) {
      endDate.value = props.endDateSelected
    }
    currentDate.value = new Date(startDate.value)
  } else {
    // Default to today if no valid start date is provided
    // startDate.value = todayFullDate
  }
  // Set the calendar view to the month of the start date
})

// --- Method to handle day selection for range ---
function selectDay(fullDate) {
  // Case 1: Start a new selection
  // If no start date is set, or if a full range is already selected
  if (!startDate.value || endDate.value) {
    startDate.value = fullDate
    endDate.value = null // Reset end date
    return
  }

  // Case 2: Complete the range
  // If a start date is set but no end date
  if (startDate.value && !endDate.value) {
    // If the selected date is before the start date, make it the new start date
    if (fullDate < startDate.value) {
      startDate.value = fullDate
    } else {
      // Otherwise, set it as the end date
      endDate.value = fullDate
    }
  }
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
  gap: 8px;
}
.calendar-week-row {
  display: flex;
  justify-content: space-around;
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
.calendar-weekday {
  width: 40px;
  height: 40px;
  line-height: 40px;
  text-align: center;
  flex-basis: 14%;
  font-weight: 500;
}

.calendar-day {
  color: black;
  width: 40px;
  height: 40px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 2px solid transparent;
  border-radius: 0; /* Default to square for range effect */
  transition: all 0.2s;
  cursor: pointer;
  box-sizing: border-box;
  position: relative;
}

.day-number {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.calendar-day.not-current-month .day-number {
  color: #ccc;
}

.calendar-day.disabled {
  opacity: 0.35;
  pointer-events: none;
  cursor: not-allowed;
  background-color: transparent !important;
  border-color: transparent !important;
}

.calendar-day.today .day-number {
  border: 2px solid #b57762;
}

/* --- Range Selection Styles --- */
.calendar-day.in-range .day-number,
.calendar-day.start-date .day-number,
.calendar-day.end-date .day-number {
  background-color: #b57762;
  color: #ffffff;
  border: 2px solid #b57762;
}

/* Handle single-day selection appearance */
.calendar-day.start-date.end-date {
  background: transparent;
}

/* --- Responsive styles for mobile (max-width: 767px) --- */
@media (max-width: 767px) {
  .date-selection-container {
    padding: 20px;
  }
  .title {
    font-size: 1.3rem;
  }
}
</style>
