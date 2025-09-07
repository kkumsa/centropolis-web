<template>
  <div class="program-container">
    <h2>{{ $t('GX.availableProgram') }}</h2>

    <div v-if="programs && programs.length > 0" class="program-list">
      <div
        v-for="program in programs"
        :key="program.classId"
        class="program-item"
        :class="{
          selected: program.classId === selectedProgramId,
          unavailable: program.status === 'unavailable'
        }"
        @click="selectProgram(program)"
      >
        <div class="time-column">
          <span>{{ program.time }}</span>
        </div>
        <div class="details-column">
          <h3>{{ program.className }}</h3>
          <div class="meta-info">
            <span>수강 인원 {{ program.capacity }}</span>
            <span class="applicants">신청 인원 {{ program.enrolledCount }}</span>
          </div>
          <button v-if="program.status == 'available'" class="reserve-button">
            예약하기 <span class="arrow">&gt;</span>
          </button>
          <button v-else-if="program.enrolled" class="reserve-button">이미예약</button>
          <button v-else-if="program.enrolledCount >= program.capacity" class="reserve-button">
            예약마감
          </button>
        </div>
      </div>
    </div>
    <div v-else class="empty-message">예약 가능한 프로그램이 없습니다</div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  classes: {
    type: Array,
    default: () => []
  },
  currentLang: {
    type: String,
    default: 'ko'
  }
})

// ✨ [수정] Emits 선언
const emit = defineEmits(['handleProgramSelection'])

// const originalClasses = ref([
//   {
//     capacity: 4,
//     classDate: '2025-06-13',
//     classId: 64176,
//     className: '힐링 요가',
//     classTime: '11:50:00',
//     duration: 50,
//     enrolled: false,
//     enrolledCount: 0
//   },
//   {
//     capacity: 6,
//     classDate: '2025-06-13',
//     classId: 64182,
//     className: '필라테스 매트',
//     classTime: '18:30:00',
//     duration: 60,
//     enrolled: false,
//     enrolledCount: 0
//   },
//   {
//     capacity: 8,
//     classDate: '2025-06-13',
//     classId: 64197,
//     className: 'k팝 댄스',
//     classTime: '19:30:00',
//     duration: 50,
//     enrolled: false,
//     enrolledCount: 8
//   }
// ])

// ✨ [수정] props.classes를 기반으로 데이터를 가공합니다.
const programs = computed(() => {
  return props.classes.map((cls) => {
    // '11:50:00' -> '11시 50분' 형식으로 변환
    const timeParts = cls.classTime.split(':')
    const formattedTime = `${timeParts[0]}시 ${timeParts[1]}분`

    // 종료 시간 계산
    const [hours, minutes, seconds] = timeParts.map(Number)
    // Date 객체를 사용해 시간을 쉽게 계산합니다.
    // 임의의 날짜에 시작 시간을 설정합니다.
    const startTime = new Date(2025, 5, 13, hours, minutes, seconds) // 년, 월(0부터 시작), 일은 계산에 영향 없음
    // cls.duration(분)을 더합니다.
    startTime.setMinutes(startTime.getMinutes() + cls.duration)

    // 계산된 종료 시간을 'HH시 mm분' 형식으로 포맷합니다.
    const endHours = String(startTime.getHours()).padStart(2, '0')
    const endMinutes = String(startTime.getMinutes()).padStart(2, '0')
    const formattedEndTime = `${endHours}시 ${endMinutes}분`

    return {
      classId: cls.classId,
      classTime: cls.classTime,
      className: cls.className,
      capacity: cls.capacity,
      enrolled: cls.enrolled,
      enrolledCount: cls.enrolledCount,
      date: cls.classDate,
      time: formattedTime,
      endTime: formattedEndTime,
      status: cls.enrolledCount >= cls.capacity || cls.enrolled ? 'unavailable' : 'available'
    }
  })
})

// // 템플릿에서 사용할 수 있도록 데이터를 가공합니다.
// const programs = computed(() => {
//   return originalClasses.value.map((cls) => {
//     // '11:50:00' -> '11시 50분' 형식으로 변환
//     const timeParts = cls.classTime.split(':')
//     const formattedTime = `${timeParts[0]}시 ${timeParts[1]}분`

//     return {
//       classId: cls.classId,
//       time: formattedTime,
//       className: cls.className,
//       capacity: cls.capacity,
//       enrolledCount: cls.enrolledCount,
//       // 신청 인원이 정원보다 많거나 같으면 'unavailable', 아니면 'available'
//       status: cls.enrolledCount >= cls.capacity ? 'unavailable' : 'available'
//     }
//   })
// })

// // 현재 선택된 프로그램의 ID를 저장합니다. 첫 번째 프로그램 ID로 초기화합니다.
const selectedProgramId = ref(null)
// const selectedProgramId = ref(programs.value.length > 0 ? programs.value[0].classId : null)

// // 프로그램을 클릭했을 때 실행되는 함수
// const selectProgram = (program) => {
//   // 예약 불가능한 프로그램은 선택할 수 없습니다.
//   if (program.status === 'unavailable') {
//     return
//   }
//   selectedProgramId.value = program.classId
// }

// ✨ [수정] 프로그램을 클릭하면 부모에게 이벤트를 emit합니다.
const selectProgram = (program) => {
  // 예약 불가능한 프로그램은 선택할 수 없습니다.
  if (program.status === 'unavailable') {
    return
  }
  selectedProgramId.value = program.classId
  // 선택한 프로그램 정보를 emit
  emit('handleProgramSelection', program)
}
</script>

<style scoped>
/* Pretendard 폰트 적용 */
.program-container {
  background-color: #fcfaf6;
  padding: 30px 0px;
  max-width: 600px;
  margin: 0 auto;
}

h2 {
  text-align: center;
  font-weight: 500;
  font-size: 1.5rem;
  color: #222;
  margin-bottom: 60px;
}

.program-list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* 💡 [수정] 타임라인 선 스타일 */
.program-list::before {
  content: '';
  position: absolute;
  top: 10px;
  bottom: 10px;
  left: 100px;
  width: 1px;
  background-color: #e0e0e0;
  z-index: 2; /* 아이템 배경보다 위에 오도록 z-index 추가 */
}

.program-item {
  display: flex;
  align-items: center;
  position: relative;
  border: 2px solid transparent;
  border-radius: 2px;
  cursor: pointer;
  padding: 15px 0; /* 좌우 패딩을 없애고 컬럼에서 관리 */
  transition: background-color 0.3s ease;
  z-index: 1; /* 타임라인 선보다 뒤에 가도록 z-index 추가 */
}

/* 💡 [수정] 시간 표시 영역 */
.time-column {
  flex: 0 0 100px; /* 줄바꿈이 안 되도록 너비 확장 */
  text-align: right; /* 오른쪽 정렬로 라인과 간격 확보 */
  font-size: 0.9rem;
  color: #444;
  padding-right: 20px; /* 라인과의 여백 */
  box-sizing: border-box; /* 패딩이 너비에 포함되도록 설정 */
}

/* 프로그램 상세 정보 영역 */
.details-column {
  padding-left: 25px; /* 라인과의 여백 */
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex-grow: 1;
  padding-right: 15px; /* 우측 여백 추가 */
}

.details-column h3 {
  margin: 0;
  font-size: 1.2rem;
  font-weight: 500;
  color: #222;
}

.meta-info {
  display: flex;
  gap: 8px;
  font-size: 0.85rem;
}

.meta-info span {
  background-color: #eeeeee;
  padding: 4px 10px;
  border-radius: 4px;
  color: #222;
  border: 1px solid transparent;
}

.meta-info .applicants {
  background-color: #f9f0ec;
  color: #cc6047;
}

.reserve-button {
  background: none;
  border: none;
  padding: 0;
  margin-top: 8px;
  color: #333;
  font-size: 0.95rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
}

/* 선택된 프로그램 스타일 border: 2px solid #cc6047; */

.program-item.selected {
  border: 2px solid #cc6047;

  /* 옅은 핑크색 배경 background-color: #ffffff; */
}

/* 선택 시 '신청 인원' 태그만 스타일을 특별하게 변경 */
.program-item.selected .meta-info .applicants {
  background-color: transparent;
}

/* 예약 불가능한 프로그램 스타일 */
.program-item.unavailable {
  cursor: not-allowed;
}
.program-item.unavailable:hover {
  background-color: transparent;
}
.program-item.unavailable .details-column h3,
.program-item.unavailable .reserve-button,
.program-item.unavailable .time-column {
  color: #ccc;
}
.program-item.unavailable .meta-info span {
  background-color: #f5f5f5;
  color: #ccc;
  border-color: transparent;
}
.empty-message {
  text-align: center;
  padding: 80px 20px;
  color: #888;
  font-size: 1.2rem;
}
/* --- 모바일 반응형 스타일 (767px 이하) --- */
@media (max-width: 767px) {
  .program-container {
    width: 100%;
  }
}
</style>
