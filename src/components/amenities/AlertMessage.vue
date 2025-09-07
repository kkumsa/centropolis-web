<template>
  <div v-if="visible" :class="alertClasses" class="alert-message">
    <span v-if="showIcon" class="alert-icon">{{ iconContent }}</span>
    <div class="alert-content">
      <slot>{{ message }}</slot>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  // 알림 타입 (필수)
  type: {
    type: String,
    required: true,
    validator: (value) => ['warning', 'danger', 'info', 'success'].includes(value)
  },
  // 표시될 메시지 (Slot을 사용하지 않을 경우)
  message: {
    type: String,
    default: ''
  },
  // 아이콘 표시 여부
  showIcon: {
    type: Boolean,
    default: true
  },
  // 아이콘 표시 여부
  defaultRadius: {
    type: Number,
    default: 0
  }
  // 컴포넌트 표시 여부 (v-model 등으로 제어 가능하도록)
  // modelValue: {
  //   type: Boolean,
  //   default: true
  // }
  // closable: { // 닫기 버튼 추가 시
  //   type: Boolean,
  //   default: false
  // }
})

// const emit = defineEmits(['update:modelValue', 'dismissed']); // v-model / 닫기 이벤트

// 내부 표시 상태 (v-model 사용하지 않을 경우)
const visible = ref(true) // 예시로 항상 보이도록 설정, 필요시 prop/v-model 사용

// 타입에 따른 CSS 클래스 계산
const alertClasses = computed(() => ({
  'alert-warning': props.type === 'warning',
  'alert-danger': props.type === 'danger',
  'alert-info': props.type === 'info',
  'alert-success': props.type === 'success',
  'alert-centropolis': props.type === 'centropolis'
}))

// 타입에 따른 아이콘 내용 계산 (이모지 사용 예시)
const iconContent = computed(() => {
  switch (props.type) {
    case 'warning':
      return '⚠️'
    case 'danger':
      return '🚫' // 또는 ❌
    case 'info':
      return 'ℹ️'
    case 'success':
      return '✅'
    case 'centropolis':
      return 'ℹ️'
    default:
      return ''
  }
})

// 닫기 함수 (닫기 버튼 추가 시)
// const dismiss = () => {
//   visible.value = false; // 내부 상태 변경
//   // emit('update:modelValue', false); // v-model 업데이트
//   // emit('dismissed'); // 닫힘 이벤트 발생
// }
</script>

<style scoped>
/* 기본 알림 메시지 스타일 */
.alert-message {
  padding: 12px 18px;
  border: 1px solid transparent;
  border-radius: v-bind(defaultRadius + 'px');
  margin-top: 20px;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  line-height: 1.4;
}

.alert-icon {
  margin: 2px 0 auto 0;
  margin-right: 10px;
  font-size: 1.2em; /* 아이콘 크기 */
  line-height: 1; /* 아이콘 정렬을 위해 */
}

.alert-content {
  flex-grow: 1; /* 메시지 내용이 남은 공간 차지 */
}

/* 타입별 스타일 정의 */
.alert-warning {
  background-color: #fffbeb; /* 연한 노랑 배경 */
  border-color: #ffe58f; /* 노랑 테두리 */
  color: #8a6d3b; /* 갈색 텍스트 */
}
.alert-warning .alert-icon {
  color: #c89c4b; /* 주황/갈색 아이콘 */
}

.alert-danger {
  background-color: #fdefec; /* 연한 빨강 배경 */
  border-color: #fcdfd9; /* 빨강 테두리 */
  color: #bd2c0f; /* 진한 빨강 텍스트 */
}
.alert-danger .alert-icon {
  color: #dc3545; /* 빨강 아이콘 */
}

.alert-info {
  background-color: #cce5ff; /* 연한 파랑 배경 */
  border-color: #b8daff; /* 파랑 테두리 */
  color: #004085; /* 진한 파랑 텍스트 */
}
.alert-info .alert-icon {
  color: #007bff; /* 파랑 아이콘 */
}

.alert-success {
  background-color: #d4edda; /* 연한 초록 배경 */
  border-color: #c3e6cb; /* 초록 테두리 */
  color: #155724; /* 진한 초록 텍스트 */
}
.alert-success .alert-icon {
  color: #28a745; /* 초록 아이콘 */
}

.alert-centropolis {
  background-color: #f6f3ea;
  border-color: #f6f3ea;
  color: #333;
}
.alert-centropolis .alert-icon {
  color: #a47569; /* 초록 아이콘 */
}

/* 닫기 버튼 스타일 (추가 시) */
/*
.alert-close-btn {
  margin-left: 15px;
  background: none;
  border: none;
  font-size: 1.4rem;
  font-weight: bold;
  line-height: 1;
  cursor: pointer;
  opacity: 0.5;
  padding: 0;
  color: inherit; / 부모 텍스트 색상 상속 /
}
.alert-close-btn:hover {
  opacity: 0.8;
}
*/
</style>
