<template>
  <div
    class="tooltip-wrapper"
    @mouseenter="showTooltip"
    @mouseleave="hideTooltip"
    @focusin="showTooltip"
    @focusout="hideTooltip"
    tabindex="0"
  >
    <slot name="trigger"></slot>

    <div v-if="isVisible" class="tooltip-content" :style="tooltipStyle">
      <slot name="content">
        <p>기본 툴팁 메시지입니다.</p>
      </slot>
      <div class="tooltip-arrow" :style="arrowStyle"></div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TooltipComponent',
  props: {
    position: {
      type: String,
      default: 'top', // 'top', 'bottom', 'left', 'right'
      validator: function (value) {
        return ['top', 'bottom', 'left', 'right'].includes(value)
      }
    },
    tooltipText: {
      // 간단한 텍스트 툴팁을 위한 prop (슬롯을 사용하지 않을 경우)
      type: String,
      default: ''
    },
    offsetX: {
      // 가로 위치 미세 조정
      type: Number,
      default: 0
    },
    offsetY: {
      // 세로 위치 미세 조정
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      isVisible: false,
      tooltipStyle: {},
      arrowStyle: {}
    }
  },
  methods: {
    showTooltip(event) {
      this.isVisible = true
      this.$nextTick(() => {
        // DOM 업데이트 후 위치 계산
        this.calculatePosition(event.currentTarget)
      })
    },
    hideTooltip() {
      this.isVisible = false
    },
    calculatePosition(triggerElement) {
      if (!this.$el) return // 컴포넌트가 마운트되지 않았으면 중단

      const tooltipElement = this.$el.querySelector('.tooltip-content')
      if (!tooltipElement) return

      const triggerRect = triggerElement.getBoundingClientRect()
      const tooltipRect = tooltipElement.getBoundingClientRect()
      const arrowSize = 8 // 화살표 크기 (아래 CSS와 일치)

      let top, left

      switch (this.position) {
        case 'bottom':
          top = triggerRect.height + arrowSize + this.offsetY
          left = triggerRect.width / 2 - tooltipRect.width / 2 + this.offsetX
          this.arrowStyle = {
            bottom: '100%',
            left: '50%',
            transform: 'translateX(-50%) rotate(180deg)',
            borderTopColor: 'var(--tooltip-bg-color, #fff)'
          }
          break
        case 'left':
          top = triggerRect.height / 2 - tooltipRect.height / 2 + this.offsetY
          left = -tooltipRect.width - arrowSize + this.offsetX
          this.arrowStyle = {
            top: '50%',
            left: '100%',
            transform: 'translateY(-50%) rotate(-90deg)',
            borderTopColor: 'var(--tooltip-bg-color, #fff)'
          }
          break
        case 'right':
          top = triggerRect.height / 2 - tooltipRect.height / 2 + this.offsetY
          left = triggerRect.width + arrowSize + this.offsetX
          this.arrowStyle = {
            top: '50%',
            right: '100%',
            transform: 'translateY(-50%) rotate(90deg)',
            borderTopColor: 'var(--tooltip-bg-color, #fff)'
          }
          break
        case 'top':
        default:
          top = -tooltipRect.height - arrowSize + this.offsetY
          left = triggerRect.width / 2 - tooltipRect.width / 2 + this.offsetX
          this.arrowStyle = {
            top: '100%', // 화살표를 툴팁 아래에 위치
            left: '50%',
            transform: 'translateX(-50%)',
            borderTopColor: 'var(--tooltip-bg-color, #fff)' // CSS 변수 사용
          }
          break
      }
      this.tooltipStyle = { top: `${top}px`, left: `${left}px` }
    }
  },
  mounted() {
    // 슬롯 내용이 prop보다 우선
    if (this.tooltipText && !this.$slots.content) {
      // props.tooltipText를 기본 슬롯 내용으로 사용하기 위한 처리
      // Vue 3에서는 이 방식보다 computed property나 render function이 더 적합할 수 있음
      // 여기서는 간단하게, 부모에서 슬롯을 채우는 것을 권장
    }
  }
}
</script>

<style scoped>
.tooltip-wrapper {
  position: relative; /* 툴팁 위치의 기준점 */
  display: inline-block; /* 다른 요소들과 자연스럽게 배치 */
  outline: none; /* focus 시 기본 outline 제거 (커스텀 포커스 스타일 적용 가능) */
}

.tooltip-content {
  position: absolute;
  z-index: 1000; /* 다른 요소들 위에 표시 */
  background-color: var(--tooltip-bg-color, #fff); /* CSS 변수를 사용하거나 직접 색상 지정 */
  color: var(--tooltip-text-color, #fff);
  padding: 8px 12px;
  border-radius: 4px;
  font-size: 1rem;
  white-space: nowrap; /* 툴팁 내용이 길 경우 줄바꿈 방지 (필요에 따라 수정) */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  /* 기본 위치는 calculatePosition에서 동적으로 설정됨 */
}

.tooltip-arrow {
  position: absolute;
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-top-width: 8px; /* 화살표 크기 */
  border-top-style: solid;
  /* border-top-color는 JavaScript에서 동적으로 설정 (위치에 따라) */
}

/* 간단한 트랜지션 효과 (선택 사항) */
.tooltip-content {
  opacity: 0;
  visibility: hidden;
  transition:
    opacity 0.2s ease-in-out,
    visibility 0.2s ease-in-out;
}

.tooltip-wrapper:hover .tooltip-content,
.tooltip-wrapper:focus-within .tooltip-content {
  opacity: 1;
  visibility: visible;
}
</style>
