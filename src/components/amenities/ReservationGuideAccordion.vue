<template>
  <div class="guide-accordion">
    <div class="accordion-header" @click="toggleAccordion">
      <span class="title">{{ title }}</span>
      <button type="button" class="toggle-button">
        {{
          isOpen
            ? $t('SLEEPING_ROOM.reservationInformationClose') + ' |<'
            : '' + $t('SLEEPING_ROOM.reservationInformationOpen') + ' >|'
        }}
      </button>
    </div>
    <div class="accordion-content" :class="{ 'is-open': isOpen }">
      <div class="tab-header" v-if="props.paidContent.length > 0">
        <button
          type="button"
          :class="{ active: activeTab === 'free' }"
          @click="setActiveTab('free')"
        >
          {{ $t('SLEEPING_ROOM.free') }}
        </button>
        <button
          type="button"
          :class="{ active: activeTab === 'paid' }"
          @click="setActiveTab('paid')"
        >
          {{ $t('SLEEPING_ROOM.paid') }}
        </button>
      </div>
      <div class="tab-content">
        <div v-if="activeTab === 'free'" class="content-section">
          <ol>
            <li
              v-for="(item, index) in props.freeContent"
              :key="'free-' + index"
              v-html="item"
            ></li>
          </ol>
        </div>
        <div v-else-if="activeTab === 'paid'" class="content-section">
          <ol>
            <li
              v-for="(item, index) in props.paidContent"
              :key="'paid-' + index"
              v-html="item"
            ></li>
          </ol>
        </div>
        <!-- <p class="service-contact">서비스 이용문의 : 02-6370-5151, 5154</p> -->
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: '수면실 예약 안내' // 기본 제목
  },
  // 내용을 배열로 받는 것이 리스트 렌더링에 용이합니다.
  freeContent: {
    type: Array,
    default: () => []
  },
  paidContent: {
    type: Array,
    default: () => []
  },
  initiallyOpen: {
    type: Boolean,
    default: false
  }
})
const isOpen = ref(props.initiallyOpen)
const activeTab = ref('free') // 기본 활성 탭
const toggleAccordion = () => {
  isOpen.value = !isOpen.value
}
const setActiveTab = (tabName) => {
  activeTab.value = tabName
}
</script>

<style scoped>
.guide-accordion {
  border: 1px solid #e0e0e0;
  background-color: #fafafa; /* 배경색 */
  margin-bottom: 20px; /* 다른 요소와의 간격 */
}

.accordion-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 15px;
  cursor: pointer;
  background-color: #fdfdfd; /* 헤더 배경색 */
}

.accordion-header .title {
  font-weight: 600; /* 제목 굵게 */
  color: #604941; /* 제목 색상 */
  font-size: 1rem;
}

.toggle-button {
  background-color: #fff;
  border: 1px solid #ccc;
  color: #555;
  padding: 1px 15px 1px 10px; /* 패딩 조정 */
  border-radius: 1px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 500;
  position: relative; /* 화살표 위치 기준 */
}

.accordion-content {
  overflow: hidden; /* 내용이 넘칠 경우 숨김 */
  transition:
    max-height 0.4s ease-out,
    padding 0.4s ease-out; /* 부드러운 트랜지션 */
  max-height: 0; /* 닫힌 상태: 높이 0 */
  padding: 20px 30px; /* 닫힌 상태: 상단 패딩 0 */
  background-color: #fff;
  box-sizing: border-box; /* 패딩/보더 포함 크기 계산 */
}

/* 'is-open' 클래스가 있을 때 (열린 상태) */
.accordion-content.is-open {
  max-height: 1000px; /* 내용이 들어갈 충분한 최대 높이 (실제 높이보다 커야 함) */
}

.tab-header {
  display: flex;
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.tab-header button {
  margin-top: 5px;
  padding: 4px 15px;
  border: none;
  background-color: transparent;
  cursor: pointer;
  font-size: 0.95rem;
  color: #888;
  border-bottom: 2px solid transparent; /* 비활성 탭 아래 테두리 투명 */
  margin-bottom: -1px; /* 아래 구분선과 겹치도록 */
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.tab-header button.active {
  color: #fff; /* 활성 탭 색상 */
  font-weight: 600;
  /* border-color: #a47569; */ /* 활성 탭 아래 테두리 색상 */
  background-color: #a47569;
}

.tab-content .content-section {
  font-size: 0.9rem;
  line-height: 1.6;
  color: #555;
}

.content-section ol {
  padding-left: 0px; /* 목록 들여쓰기 */
  margin: 0;
}

.content-section ol li {
  margin-bottom: 8px; /* 목록 항목 간 간격 */
}

/* v-html 내부 스타일 적용 예시 (필요시) */
.content-section :deep(span[style*='color: red;']) {
  font-weight: 500; /* 빨간색 텍스트 약간 굵게 */
}

.service-contact {
  margin-top: 15px;
  padding-bottom: 15px;
  font-size: 0.85rem;
  color: #777;
}

/* Transition 효과 (선택 사항) */
.accordion-content {
  overflow: hidden;
  transition:
    max-height 0.3s ease-out,
    padding 0.3s ease-out;
  max-height: 0; /* 닫힌 상태 */
  padding-top: 0;
  padding-bottom: 0;
  box-sizing: border-box;
}
.accordion-content[style*='display: block'] {
  /* v-show 사용 시 */
  /* max-height를 충분히 크게 설정하여 내용이 다 보이도록 */
  max-height: 1000px; /* 내용 높이에 따라 조절 */
  padding: 20px; /* 원래 패딩 복원 */
}
/* v-if 사용 시 transition 적용 방법은 다름 */
</style>
