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

// --- Style & Layout Constants ---
const seatAvailableColor = '#fff'
const seatAvailableBorderColor = '#d0cbba'
const seatUnavailableColor = '#f0f0f0'
const seatUnavailableBorderColor = '#d0cbba'
const seatSelectedColor = '#a47569'
const seatSelectedBorderColor = '#a47569'
const defaultRadius = ref(2) // A default radius for buttons
const timeSlotWidth = 98
const timeSlotHeight = 50
const timeSlotGapWidth = 10
const timeLayoutWidthPc = timeSlotWidth * 6 + timeSlotGapWidth * 5 + 40
const timeLayoutWidthMobile = timeSlotWidth * 3 + timeSlotGapWidth * 2 + 40

// --- Props and Emits ---
const props = defineProps({
  timeSlots: { type: Array, default: () => [] },
  timeSelected: { type: Array, default: () => [] },
  currentLang: { type: String, default: 'ko' }
})
const emit = defineEmits(['time-selected'])

// --- Component State ---
const templateTimeSlots = ref(JSON.parse(JSON.stringify(props.timeSlots || [])))
const selectedTimeIds = ref([])

// --- Watcher to reset selection when external data changes ---
watch(
  () => props.timeSlots,
  (newSlots) => {
    templateTimeSlots.value = JSON.parse(JSON.stringify(newSlots || []))
    // selectedTimeIds.value = []
    emit('time-selected', [])
  },
  { deep: true }
)

watch(
  () => props.timeSelected,
  (newSelection) => {
    console.log('timeSelected prop changed. Syncing internal state.', newSelection)
    if (Array.isArray(newSelection) && newSelection.length > 0) {
      selectedTimeIds.value = newSelection.map((slot) => slot.id)
      console.log('####selectedTimeIds.value', selectedTimeIds.value)
    } else {
      //   selectedTimeIds.value = []
    }
  },
  { deep: true, immediate: true }
)

// --- Lifecycle Hook ---
onMounted(() => {
  //   if (props.timeSelected && props.timeSelected.length > 0) {
  //     selectedTimeIds.value = props.timeSelected.map((slot) => slot.id)
  //   }
})

// --- Computed Properties for Template Rendering ---
const amSlots = computed(() => templateTimeSlots.value.filter((slot) => slot.period === 'am'))
const pmSlots = computed(() => templateTimeSlots.value.filter((slot) => slot.period === 'pm'))

// --- Helper Functions ---
const parseTimeToMinutes = (timeStr) => {
  if (!timeStr || !timeStr.includes(':')) return NaN
  const [hours, minutes] = timeStr.split(':').map(Number)
  return hours * 60 + minutes
}

// NOTE: Assumes 60-minute intervals based on original code.
const areAdjacent = (id1, id2) => {
  if (!id1 || !id2) return false
  const minutes1 = parseTimeToMinutes(id1)
  const minutes2 = parseTimeToMinutes(id2)
  return Math.abs(minutes1 - minutes2) === 60
}

// --- Core Selection Logic ---
const selectTime = (clickedSlot) => {
  if (!clickedSlot.status) return

  const clickedId = clickedSlot.id
  const currentlySelected = [...selectedTimeIds.value]

  if (currentlySelected.includes(clickedId)) {
    // If a selected slot is clicked, start a new selection from that point.
    selectedTimeIds.value = [clickedId]
  } else {
    if (currentlySelected.length === 0) {
      // If nothing is selected, start a new selection.
      selectedTimeIds.value = [clickedId]
    } else {
      // If a range is already selected, check if the new click is adjacent.
      const sortedSelection = currentlySelected.sort(
        (a, b) => parseTimeToMinutes(a) - parseTimeToMinutes(b)
      )
      const firstSlotId = sortedSelection[0]
      const lastSlotId = sortedSelection[sortedSelection.length - 1]

      if (areAdjacent(clickedId, firstSlotId) || areAdjacent(clickedId, lastSlotId)) {
        // If adjacent, add to the selection.
        selectedTimeIds.value.push(clickedId)
      } else {
        // If not adjacent, start a new selection.
        selectedTimeIds.value = [clickedId]
      }
      console.log('Clicked Slot ID:', selectedTimeIds)
    }
  }

  // Emit the updated selection
  const selectedObjects = templateTimeSlots.value.filter((slot) =>
    selectedTimeIds.value.includes(slot.id)
  )
  emit('time-selected', selectedObjects)
  console.log('#time-selected', selectedObjects)
}

// --- Dynamic CSS Class Logic ---
const getTimeSlotClass = (timeSlot) => {
  if (!timeSlot.status) {
    return { unavailable: true }
  }

  const currentlySelected = selectedTimeIds.value
  const isSelected = currentlySelected.includes(timeSlot.id)

  if (!isSelected) {
    return { available: true }
  }

  // Determine if it's the start, end, or middle of a multi-item range
  if (currentlySelected.length > 1) {
    const sortedSelection = [...currentlySelected].sort(
      (a, b) => parseTimeToMinutes(a) - parseTimeToMinutes(b)
    )
    const isStartTime = timeSlot.id === sortedSelection[0]
    const isEndTime = timeSlot.id === sortedSelection[sortedSelection.length - 1]
    return {
      selected: true,
      'start-time': isStartTime,
      'end-time': isEndTime,
      'in-range': !isStartTime && !isEndTime
    }
  }

  // Return 'selected' for single-item selections
  return { selected: true }
}
</script>

<style scoped>
.time-selection-container {
  padding: 30px 10px 20px 10px;
  font-family: sans-serif;
  width: 100%;
  max-width: v-bind(timeLayoutWidthPc + 'px');
  margin: 0px auto;
}

.time-selection-container h2 {
  text-align: center;
  margin-bottom: 20px;
  font-size: 1.5rem;
  font-weight: normal;
  color: #333;
}

.time-layout-wrapper {
  padding: 20px 10px 0px 10px;
}

.time-section {
  margin-bottom: 25px;
}

.time-section h3 {
  font-size: 1.2rem;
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

.time-slot {
  background-color: v-bind(seatAvailableColor);
  border: 1px solid v-bind(seatAvailableBorderColor);
  color: #333;
  min-width: v-bind(timeSlotWidth + 'px');
  height: v-bind(timeSlotHeight + 'px');
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: v-bind(defaultRadius + 'px');
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
}

.time-slot.unavailable {
  background-color: v-bind(seatUnavailableColor);
  border-color: v-bind(seatUnavailableBorderColor);
  color: #b0b0b0;
  cursor: not-allowed;
  opacity: 0.7;
}

.time-slot:not(.unavailable):hover {
  border-color: #a47569;
}

/* --- Range Selection Styles --- */
.time-slot.selected {
  background-color: v-bind(seatSelectedColor);
  border-color: v-bind(seatSelectedBorderColor);
  color: v-bind(seatAvailableColor);
  z-index: 2;
}

.time-slot.in-range {
  background-color: #a47569; /* Lighter color for the middle parts */
  border-color: #a47569;
  color: #fff;
}

/* --- Legend Styles --- */
.time-slot-legend {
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
  border: 1px solid v-bind(seatAvailableBorderColor);
  margin-right: 8px;
  display: inline-block;
  border-radius: v-bind(defaultRadius + 'px');
}

.legend-box.selected {
  background-color: v-bind(seatSelectedColor);
  border-color: v-bind(seatSelectedBorderColor);
}

.legend-box.available {
  background-color: v-bind(seatAvailableColor);
}

.legend-box.unavailable {
  background-color: v-bind(seatUnavailableColor);
}

/* --- Mobile Responsive --- */
@media (max-width: 767px) {
  .time-selection-container {
    max-width: v-bind(timeLayoutWidthMobile + 'px');
  }
}
</style>
