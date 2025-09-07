<template>
  <div class="amenities-container">
    <SeatLiveGolf
      :key="seatCompKey"
      :seats="seatDataGolf"
      :seat-selected="selectedSeat"
      :current-lang="'ko'"
    />
  </div>
</template>

<script>
// import GolfReservationService from '@/services/API/GolfReservationService'
import SeatLiveGolf from '@/components/amenities/SeatLiveGolf.vue'
import { seatSlotsTemplateGolf } from '@/services/mockData/sleepingRoomBaseData'

export default {
  name: 'Golf',
  components: {
    SeatLiveGolf
  },
  data() {
    return {
      seatCompKey: 1,
      seatDataGolf: this.deepClone(seatSlotsTemplateGolf),
      selectedSeat: null
    }
  },
  created() {
    // this.golfReservationService = new GolfReservationService()
  },
  mounted() {
    this.seatCompKey++
  },
  methods: {
    deepClone(obj) {
      return JSON.parse(JSON.stringify(obj))
    }
  }
}
</script>

<!-- <style scoped>
.amenities-container {
  /* 원하는 너비로 고정합니다. */
  min-width: 1280px;

  /* 고정된 너비의 컨테이너를 화면 중앙에 오도록 정렬합니다. */
  margin: 0 auto;
}
</style> -->
