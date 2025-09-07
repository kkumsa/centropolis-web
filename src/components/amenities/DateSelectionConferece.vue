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

// --- Props and Emits ---
const props = defineProps({
  startDateSelected: { type: String, default: null },
  endDateSelected: { type: String, default: null },
  currentLang: { type: String, default: 'ko' }
})
const emit = defineEmits(['date-selected'])

// --- Component State ---
const currentDate = ref(new Date())
const selectedDateIds = ref([]) // Use an array for multi-select, like in TimeSelection

// --- Helpers and Constants ---
const weekdaysKo = ['일', '월', '화', '수', '목', '금', '토']
const weekdaysEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const todayFullDate = new Date().toLocaleDateString('en-CA')

// --- Helper function to check if two dates are one day apart ---
const areAdjacent = (dateStr1, dateStr2) => {
  if (!dateStr1 || !dateStr2) return false
  const date1 = new Date(dateStr1).getTime()
  const date2 = new Date(dateStr2).getTime()
  const oneDay = 24 * 60 * 60 * 1000 // milliseconds in a day
  return Math.abs(date1 - date2) === oneDay
}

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

    const isSelected = selectedDateIds.value.includes(fullDate)
    let isStartDate = false
    let isEndDate = false
    let isInRange = false

    if (isSelected && selectedDateIds.value.length > 0) {
      const sortedSelection = [...selectedDateIds.value].sort()
      if (sortedSelection.length > 1) {
        isStartDate = fullDate === sortedSelection[0]
        isEndDate = fullDate === sortedSelection[sortedSelection.length - 1]
        isInRange = isSelected && !isStartDate && !isEndDate
      } else {
        // A single selected day is both the start and end
        isStartDate = true
        isEndDate = true
      }
    }

    days.push({
      day: date.getDate(),
      fullDate: fullDate,
      isToday: fullDate === todayFullDate,
      isCurrentMonth: date.getMonth() === month,
      isOpen: isOpen,
      isSelected,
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

// --- Watcher to emit event when selection changes ---
watch(
  selectedDateIds,
  (newSelection) => {
    if (newSelection && newSelection.length > 0) {
      const sorted = [...newSelection].sort()
      const start = sorted[0]
      const end = sorted[sorted.length - 1]
      // Emit an object to maintain compatibility with the parent component
      emit('date-selected', { startDate: start, endDate: end })
    } else {
      emit('date-selected', { startDate: null, endDate: null })
    }
  },
  { deep: true }
)

// --- onMounted hook to set the initial state ---
onMounted(() => {
  if (props.startDateSelected) {
    const start = new Date(props.startDateSelected)
    const end = props.endDateSelected ? new Date(props.endDateSelected) : new Date(start)

    let current = new Date(start)
    const dates = []
    while (current <= end) {
      dates.push(current.toLocaleDateString('en-CA'))
      current.setDate(current.getDate() + 1)
    }
    selectedDateIds.value = dates
    currentDate.value = new Date(props.startDateSelected)
  }
})

// --- Method to handle day selection (multi-select logic) ---
function selectDay(fullDate) {
  const currentlySelected = [...selectedDateIds.value]

  if (currentlySelected.includes(fullDate)) {
    // If a selected date is clicked, start a new selection from that point
    selectedDateIds.value = [fullDate]
  } else {
    if (currentlySelected.length === 0) {
      // If nothing is selected, start a new selection
      selectedDateIds.value = [fullDate]
    } else {
      // If a range is already selected, check for adjacency
      const sortedSelection = currentlySelected.sort()
      const firstDate = sortedSelection[0]
      const lastDate = sortedSelection[sortedSelection.length - 1]

      if (areAdjacent(fullDate, firstDate) || areAdjacent(fullDate, lastDate)) {
        // If adjacent, add to the selection
        selectedDateIds.value.push(fullDate)
      } else {
        // If not adjacent, start a new selection
        selectedDateIds.value = [fullDate]
      }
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
