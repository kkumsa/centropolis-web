<template>
  <div class="amenities-title text-center">
    <h2>Personal Trainer</h2>
  </div>
  <div class="wellness-wellness-container">
    <!-- <div class="wellness-item" data-aos="fade-up">
      <div class="wellness-image-wrapper">
        <div class="wellness-box">
          <figure>
            <img src="@/assets/images/temp/sample_pt_01.png" alt="Refresh Lounge" />
          </figure>
        </div>
      </div>
      <div class="wellness-content-wrapper">
        <div class="wellness-box">
          <div class="wellness-content">
            <div class="program-section">
              <span class="program-en">Personal Trainer</span>
              <h2 class="program-title">홍길동</h2>
              <div class="program-desc">
                <ul>
                  <li>CES-PTC 퍼스널 트레이너과정 수료</li>
                  <li>CES 기능해부학 수료</li>
                  <li>퍼스널 트레이너 자격증</li>
                  <li>독일 블랙롤 트레이너 국제 자격증</li>
                  <li>Heart Rate Trainer 수료</li>
                  <li>트루디 아카데미 상지, 하지 교정과정 수료</li>
                  <li>트루디 체형 및 움직임 평가과정 수료</li>
                  <li>바디웍 스트레치 패시브 스트레칭 근막이완 전신과정 수료</li>
                  <li>바디웍 스트레치 골반 교정 평가와 해결방법</li>
                  <li>케틀벨 운동 맟 소도구 활용 운동 및 접근방법과정 수료</li>
                </ul>
                <ul style="margin-top: 20px">
                  <li>2025 WNGP 경기 클래식 보디빌딩 2위</li>
                  <li>2024 WNGP 안산 클래식 보디빌딩 1위</li>
                  <li>2023 WNGP 안산 클래식 피지크 2위</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div> -->
    <!-- <div class="wellness-item" data-aos="fade-up">
      <div class="wellness-content-wrapper">
        <div class="wellness-box">
          <div class="wellness-content">
            <div class="program-section">
              <span class="program-en">Personal Trainer</span>
              <h2 class="program-title">홍길동</h2>
              <div class="program-desc">
                <ul>
                  <li>CES-PTC 퍼스널 트레이너과정 수료</li>
                  <li>CES 기능해부학 수료</li>
                  <li>퍼스널 트레이너 자격증</li>
                  <li>독일 블랙롤 트레이너 국제 자격증</li>
                  <li>Heart Rate Trainer 수료</li>
                  <li>트루디 아카데미 상지, 하지 교정과정 수료</li>
                  <li>트루디 체형 및 움직임 평가과정 수료</li>
                  <li>바디웍 스트레치 패시브 스트레칭 근막이완 전신과정 수료</li>
                  <li>바디웍 스트레치 골반 교정 평가와 해결방법</li>
                  <li>케틀벨 운동 맟 소도구 활용 운동 및 접근방법과정 수료</li>
                </ul>
                <ul style="margin-top: 20px">
                  <li>2025 WNGP 경기 클래식 보디빌딩 2위</li>
                  <li>2024 WNGP 안산 클래식 보디빌딩 1위</li>
                  <li>2023 WNGP 안산 클래식 피지크 2위</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="wellness-image-wrapper">
        <div class="wellness-box">
          <figure>
            <img src="@/assets/images/temp/sample_pt_01.png" alt="Nap Room" />
          </figure>
        </div>
      </div>
    </div> -->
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
              <span class="program-en">Personal Trainer</span>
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
import jinyeongsu from '@/assets/images/instructors/jinyeongsu.jpg'
import hwangseongsu from '@/assets/images/instructors/hwangseongsu.jpg'
import chaesangwoo from '@/assets/images/instructors/chaesangwoo.jpg'
import songgukyong from '@/assets/images/instructors/songgukyong.jpg'
import hwanghyegyeong from '@/assets/images/instructors/hwanghyegyeong.jpg'

const termService = new TermService()

const instructors = ref([
  {
    id: 3,
    name: '진영수 트레이너',
    photo: jinyeongsu,
    description: `NSCA-CSCS 국제공인 선수체력관리사 자격증
2급 생활스포츠지도사 농구 자격증
대한예방운동협회 컨디셔닝케어 전문가

현) 센트로폴리스 웰니스센터, 트레이너
전) 신한은행 여자프로농구단, 체력코치
전) 중국 상해여자프로농구단, 체력코치
전) 우리은행 여자프로농구단, 체력코치
전) 대진고등학교 농구선구
전) 동국대학고 농구선구
`,
    type: 'trainer',
    type_name: 'Trainer',
    status: 'active',
    created_date: '2025-06-07 18:45:00'
  },
  {
    id: 2,
    name: '황성수 트레이너',
    photo: hwangseongsu,
    description: `미국체력관리학회 국제트레이너 자격증
2급 생활스포츠지도사 보디빌딩 자격증
2급 생활스포츠지도사 농구 자격증
스포츠 테이핑 자격증
스포츠 마사지 자격증
기능적 움직임 검사 FMS 교육 수료

2019 대구보디빌딩협회 180cm클래식 보디빌딩 1위
2018 피트니스스타 스포츠모델 M 1위

현) 센트로폴리스 웰니스센터, 트레이너
전) 101 Fitness, Melbourne Australia, 트레이너
전) 제드 Fitness, 트레이너
전) 클락해치 트레이닝센터, 팀장
`,
    type: 'trainer',
    type_name: 'Trainer',
    status: 'inactive',
    created_date: '2025-06-07 18:45:00'
  },
  {
    id: 1,
    name: '채상우 매니저',
    photo: chaesangwoo,
    description: `Golf TPI Level 1 자격증
Crossfit Level 2 자격증
2급 생활스포츠지도사 보디빌딩 자격증

현) 센트로폴리스 웰니스센터, 매니저
전) 피트니스온 서울시청점, 매니저
전) Crossfit 106, 헤드 코치
`,
    type: 'trainer',
    type_name: 'Trainer',
    status: 'active',
    created_date: '2025-06-07 18:45:00'
  },
  {
    id: 4,
    name: '송국용 트레이너',
    photo: songgukyong,
    description: `2급 생활스포츠지도사 보디빌딩 자격증
스포츠 마사지 이수
운동처방사 교육 이수
MET 교육 이수
카이로프랙틱 고급과정 교육 이수
재활, 디스크 및 통증완화 체형교정 테크닉

2019 피트니스스타 네셔널리그 3위
2018 S.S.A 스포츠모델 3위
피지크 2위
2018 머슬매니아 피지크 3위
2017 전국생활체육보디빌딩대회 뷰티바디 2위

현) 센트로폴리스 웰니스센터, 트레이너
전) 브라이튼N40, 트레이너
전) 클럽자이 피트니스, 트레이너
전) 팀앤써피티샵, 트레이너
전) MVM 피트니스, 트레이너
전) 365MC 피트니스, 트레이너
전) 자마이카 피트니스, 트레이너
`,
    type: 'trainer',
    type_name: 'Trainer',
    status: 'active',
    created_date: '2025-06-07 18:45:00'
  },
  {
    id: 5,
    name: '황혜경 트레이너',
    photo: hwanghyegyeong,
    description: `스포츠 마사지 1급 자격증
1급 유도 자격증
2급 생활스포츠지도사 보디빌딩 자격증

현) 센트로폴리스 웰니스센터, 트레이너
전) 로얄헬릭스, 트레이너
전) 짐퍼스트 휘트니스, 트레이너
전) 헬스보이짐, 트레이너
전) 넥슨코리아 사내 피트니스, 트레이너
`,
    type: 'trainer',
    type_name: 'Trainer',
    status: 'active',
    created_date: '2025-06-07 18:45:00'
  }
])

onMounted(async () => {
  await fetchInstructors()
})

const fetchInstructors = async () => {
  const data = {
    search_type: 'trainer',
    page: 1,
    limit: 100
  }
  try {
    await termService.getInstructorList(data).then((res) => {
      const apiList = res.data.list

      if(!apiList || apiList.length === 0) {
        return
      } else {
        while(instructors.value.length > 0) {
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
      console.log('#트레이너 리스트', instructors.value)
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
