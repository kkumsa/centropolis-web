<template>
  <div class="amenities-title text-center">
    <h2>GX Program</h2>
  </div>
  <div class="amenities-sub-container">
    <table class="gx-table">
      <thead>
        <tr>
          <th>Time</th>
          <th v-for="day in days" :key="day">{{ day }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, rowIdx) in timetable" :key="rowIdx">
          <td>{{ row.time }}</td>
          <td v-for="(program, colIdx) in row.programs" :key="colIdx">{{ program }}</td>
        </tr>
      </tbody>
    </table>
    <p class="gx-notice">※ 본 프로그램 시간표는 센터 상황에 따라 변경될 수 있습니다.</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import GxReservationService from '@/services/API/GxReservationService'

// GxReservationService 인스턴스 생성
const gxReservationService = new GxReservationService()
/*
  weekDay (요일) 정보:
  - 1: 월요일 (Mon)
  - 2: 화요일 (Tue)
  - 3: 수요일 (Wed)
  - 4: 목요일 (Thu)
  - 5: 금요일 (Fri)
*/

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
// timetable을 빈 배열로 초기화하고, API 호출 후 채워 넣습니다.
const timetable = ref([])
const fetchCoreApiData = async () => {
  // 오늘 날짜를 'YYYY-MM-DD' 형식으로 API에 전달 (필요시)
  const today = new Date().toISOString().split('T')[0]
  const data = { date: today }

  try {
    const response = await gxReservationService.getGxList()
    console.log('#GX스케줄', response.data)

    const responseData = response.data.list // 서버로부터 받은 데이터 배열

    const classSchedule = responseData.map((item) => {
      return {
        classId: item.id,
        className: item.title,
        weekDay: String(item.day_schedule), // 숫자를 문자열로 변환
        startTime: item.start_time,
        endTime: item.end_time
      }
    })

    const scheduleMap = {}
    // 2. classSchedule 데이터를 순회하며 scheduleMap을 채웁니다.
    classSchedule.forEach((item) => {
      // startTime을 각 행(row)의 고유 키로 사용합니다.
      const timeKey = item.startTime

      // 'weekDay' 문자열을 0부터 시작하는 인덱스로 변환합니다. (월:0, 화:1, ...)
      const dayIndex = parseInt(item.weekDay, 10) - 1

      // 월~금(0~4) 사이의 유효한 요일인지 확인
      if (dayIndex >= 0 && dayIndex < 5) {
        // 3. scheduleMap에 해당 시간(timeKey) 행이 없으면 새로 생성합니다.
        if (!scheduleMap[timeKey]) {
          // 'HH:mm:ss' 형식을 'HH:mm'으로 자르고, 시간 범위를 만듭니다.
          const timeRange = `${item.startTime.slice(0, 5)} ~ ${item.endTime.slice(0, 5)}`
          // 'time' 키에 시간 범위를, 'programs' 키에 5칸짜리 빈 배열을 할당합니다.
          scheduleMap[timeKey] = { time: timeRange, programs: Array(5).fill(null) } // fill('') -> fill(null) or fill('')
        }

        // 4. 해당 시간과 요일에 맞는 칸에 프로그램 이름(className)을 삽입합니다.
        scheduleMap[timeKey].programs[dayIndex] = item.className
      }
    })

    // 5. 완성된 객체(Map)를 배열로 변환하고, 시간순으로 정렬합니다.
    const finalTimetable = Object.values(scheduleMap).sort((a, b) => a.time.localeCompare(b.time))

    // 6. 정렬된 최종 결과를 timetable ref에 할당하여 화면에 반영합니다.
    timetable.value = finalTimetable
  } catch (err) {
    console.error('GX 스케줄을 불러오는 중 오류가 발생했습니다:', err)
    // 에러 발생 시 타임테이블을 비워두거나, 사용자에게 알림을 표시할 수 있습니다.
    timetable.value = []
  }
}

// 컴포넌트가 마운트될 때 API 데이터를 가져옵니다.
onMounted(() => {
  fetchCoreApiData()
})
</script>

<style scoped lang="scss">
.gx-table {
  width: 100%;
  border-collapse: collapse; // 테이블 테두리 한 줄로 합치기
  margin: 24px 0;
  font-size: 15px;
  table-layout: fixed; // 테이블 너비를 고정하여 레이아웃 안정성 확보

  // thead와 tbody로 구조를 명확히 분리
  thead {
    th {
      background-color: #fafafa;
      font-weight: 600;
      padding: 12px 8px;
      border: 1px solid #e0e0e0;
      text-align: center;
      vertical-align: middle;
      font-size: 15px;
      // Time 헤더 (첫 번째 th)
      &:first-child {
        width: 15%;
      }
      @media only screen and (max-width: 991px) {
        font-size: 13px;
      }
      @media only screen and (max-width: 767px) {
        font-size: 11px;
      }
    }
  }

  tbody {
    td {
      padding: 12px 8px;
      border: 1px solid #e0e0e0;
      text-align: center;
      vertical-align: middle;
      font-size: 15px;
      // Time 데이터 셀 (각 행의 첫 번째 td)
      &:first-child {
        font-weight: 500;
        background-color: #fdfdfd; // 시간 열을 시각적으로 구분
      }
      @media only screen and (max-width: 991px) {
        font-size: 13px;
      }
      @media only screen and (max-width: 767px) {
        font-size: 11px;
      }
    }
  }
}

.gx-notice {
  margin-top: 12px;
  color: #888;
  font-size: 13px;
  text-align: right;
  @media only screen and (max-width: 767px) {
    font-size: 10px;
  }
}
</style>
