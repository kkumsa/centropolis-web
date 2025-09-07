<template>
  <div class="amenities-title text-center">
    <h2>Golf Pro</h2>
  </div>
  <div class="wellness-wellness-container">
    <div v-for="(item, index) in instructors" class="wellness-item" data-aos="fade-up">
      <div v-if="index % 2 === 0" class="wellness-image-wrapper">
        <div class="wellness-box">
          <figure>
            <img :src="item.photo" :alt="item.name" />
          </figure>
        </div>
      </div>
      <div class="wellness-content-wrapper">
        <div class="wellness-box">
          <div class="wellness-content">
            <div class="program-section">
              <span class="program-en">Golf Pro</span>
              <h2 class="program-title">{{ item.name }}</h2>
              <div class="program-desc">
                <ul v-if="item.description">
                  <li v-for="(line, lineIndex) in item.description.split('\n')" :key="lineIndex">
                    {{ line }}&nbsp;
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div v-if="index % 2 !== 0" class="wellness-image-wrapper">
        <div class="wellness-box">
          <figure>
            <img :src="item.photo" :alt="item.name" />
          </figure>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import TermService from '@/services/API/TermService'
import ohgyeongwon from '@/assets/images/instructors/ohgyeongwon.jpg'
import chounwon from '@/assets/images/instructors/chounwon.jpg'

const termService = new TermService()

const instructors = ref([
  {
    id: 4,
    name: '오경원 프로',
    photo: ohgyeongwon,
    description: `USGTF 골프지도사 자격증

현) 센트로폴리스 웰니스센터, 골프 프로
전) 메이드 골프 아카데미, 골프 프로
전) 프렌즈 골프 스쿨, 골프 프로
전) 프렌즈 골프 아카데미, 골프 프로
전) GDR 아카데미, 골프 프로
`,
    type: 'golfpro',
    type_name: 'Golf Pro',
    status: 'active',
    created_date: '2025-06-07 18:45:00'
  },
  {
    id: 5,
    name: '조준원 프로',
    photo: chounwon,
    description: `KPGA TOUR PRO

현) 센트로폴리스 웰니스센터, 골프 프로
전) 현대 더 링스, 골프 프로
전) SG 스크린, 헤드 프로
전) 파앤슈어, 골프 프로
전) 히든랩 골프 스튜디오, 골프 프로
전) KPGA 2부 리그 투어 프로
`,
    type: 'golfpro',
    type_name: 'Golf Pro',
    status: 'inactive',
    created_date: '2025-06-07 18:45:00'
  }
])

onMounted(async () => {
  await fetchInstructors()
})

const fetchInstructors = async () => {
  const data = {
    search_type: 'golfpro',
    page: 1,
    limit: 100
  }
  try {
    await termService.getInstructorList(data).then((res) => {
      const apiList = res.data.list

      if(!apiList || apiList.length === 0) {
        return
      } else {
        while (instructors.value.length > 0) {
          instructors.value.pop()
        }
        apiList.forEach((apiItem) => {

          // // 1. 로컬 데이터에서 동일한 id를 가진 강사를 찾습니다.
          // const localInstructor = instructors.value.find(
          //   (item) => item.name?.trim() === apiItem.name?.trim()
          // )
          //
          // if (localInstructor) {
          //   // 2. [업데이트] 동일 id가 있으면 기존 데이터를 업데이트합니다.
          //   Object.keys(apiItem).forEach((key) => {
          //     // API에서 받은 값이 유효한 경우(null, undefined, 빈 문자열이 아님)에만 업데이트합니다.
          //     if (apiItem[key] !== null && apiItem[key] !== undefined && apiItem[key] !== '') {
          //       localInstructor[key] = apiItem[key]
          //     }
          //   })
          // } else {
          //   // 3. [추가] 동일 id가 없으면 신규 강사이므로 배열에 추가(push)합니다.
          instructors.value.push(apiItem)
          // }
        });
      }
      console.log('#골프프로 리스트', instructors.value)
    })
  } catch (err) {
    console.log(err)
  }
}
</script>

<style scoped lang="scss">
.program-en {
  display: block;
  color: #c96b4b;
  font-size: 16px;
  margin-bottom: 16px;
  font-weight: 400;
  letter-spacing: 0.01em;
}
.program-title {
  font-size: 26px;
  color: #666;
  margin-bottom: 24px;
}
.program-desc p {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 24px;
}
.program-desc ul {
  margin: 0;
  padding-left: 0px;
}
.program-desc li {
  color: #666;
  font-size: 14px;
  margin-bottom: 4px;
  list-style: none;
}
@media (max-width: 767px) {
  .program-en {
    font-size: 14px;
    margin-bottom: 8px;
  }
  .program-title {
    font-size: 20px;
    margin-bottom: 12px;
  }
  .program-desc p {
    font-size: 12px;
    margin-bottom: 10px;
  }
  .program-desc li {
    font-size: 11px;
    margin-bottom: 6px;
  }
}
</style>
