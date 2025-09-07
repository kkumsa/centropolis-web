<template>
  <component :is="svgComponent" ref="svgRoot" />
</template>

<script>
export default {
  props: {
    // 1. 렌더링할 SVG 컴포넌트 자체를 prop으로 받습니다.
    svgComponent: {
      type: Object,
      required: true
    },
    // 2. 활성화할 ID들의 배열을 prop으로 받습니다. (예: ['conf-1', 'conf-2'])
    activeRoomIds: {
      type: Array,
      required: true
    },
    // 3. SVG 내 모든 방의 ID를 prop으로 받습니다.
    allRoomIds: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      ACTIVE_COLOR: '#B57762',
      INACTIVE_COLOR: '#E0E0E0'
    }
  },

  // props의 변경을 감지하고 색상 변경 로직을 실행
  watch: {
    // 1. activeRoomIds 배열이 변경될 때마다 실행
    activeRoomIds: {
      handler() {
        // console.log('ASDFASDFASDFASD')
        this.updateRoomColors()
      },
      deep: true // 배열 내부의 변경 사항도 감지
    },
    // 2. svgComponent prop 자체가 변경되거나, 컴포넌트가 처음 렌더링될 때 실행
    svgComponent: {
      handler() {
        this.$nextTick(() => {
          this.updateRoomColors()
        })
      },
      immediate: true // 컴포넌트 초기 렌더링 시에도 즉시 실행
    }
  },
  methods: {
    updateRoomColors() {
      // SVG 루트 요소에 접근: this.$refs.svgRoot는 컴포넌트 인스턴스이므로,
      // $el 속성을 통해 실제 DOM 요소(<svg> 태그)에 접근해야 합니다.
      const svgRef = this.$refs.svgRoot
      const svgEl = svgRef?.$el // 옵셔널 체이닝을 사용해 안전하게 접근
      // 만약 SVG 요소가 아직 마운트되지 않았으면 함수 종료
      if (!svgEl) return
      this.allRoomIds.forEach((id) => {
        // ID를 이용해 SVG 내부의 특정 요소를 찾습니다.
        const roomElement = svgEl.querySelector(`.${id}`)
        // console.log('roomElement', id, roomElement)
        if (roomElement) {
          // 활성화된 ID 배열에 현재 ID가 포함되어 있는지 확인
          if (this.activeRoomIds.includes(id)) {
            roomElement.setAttribute('fill', this.ACTIVE_COLOR)
          } else {
            roomElement.setAttribute('fill', this.INACTIVE_COLOR)
          }
        }
      })
    }
  }
}
</script>
