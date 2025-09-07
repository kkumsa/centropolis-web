<template>
  <div class="tabs">
    <div class="tabs-otr">
      <ul class="tabs-header">
        <li
          v-for="title in tabTitles"
          :key="title"
          :class="{ active: internalActiveTab === title }"
          @click="selectedTab(title)"
        >
          {{ $t(`TABS.${title}`) }}
        </li>
      </ul>
    </div>
    <slot />
  </div>
</template>

<script>
// TabWrapper.vue
import { ref, provide, onMounted, watch } from 'vue' // onMounted, watch 추가

export default {
  name: 'TabWrapper',
  emits: ['selectedTab'],
  props: {
    loopTab: Boolean,
    activeTab: String, // 부모로부터 받는 초기 활성 탭의 '논리적 키'
    isMobile: Boolean // (이전 논의에서 추가된) 모바일 여부 판단 prop
  },
  setup(props, { slots, emit }) {
    const tabTitles = ref([]) // 자식 <Tabs> 컴포넌트들의 title (논리적 키)을 저장

    // 내부적으로 사용할 활성 탭 상태 (논리적 키)
    // props.activeTab으로 초기화하고, props.activeTab 변경 시 watch로 동기화
    const internalActiveTab = ref(props.activeTab)

    // props.activeTab prop이 외부에서 변경될 경우 internalActiveTab을 업데이트
    watch(
      () => props.activeTab,
      (newValue) => {
        // newValue가 유효한지, 그리고 현재 internalActiveTab 값과 다른지 확인 후 업데이트
        if (newValue && newValue !== internalActiveTab.value) {
          if (tabTitles.value.includes(newValue)) {
            internalActiveTab.value = newValue
          } else if (tabTitles.value.length > 0) {
            // 전달된 newValue가 현재 탭 목록에 없으면, 첫 번째 탭으로 설정 (또는 다른 기본값 처리)
            console.warn(
              `TabWrapper: props.activeTab으로 전달된 "${newValue}"가 유효한 탭이 아닙니다. 사용 가능한 첫 번째 탭으로 설정합니다.`
            )
            internalActiveTab.value = tabTitles.value[0]
          }
        }
      },
      { immediate: true }
    ) // immediate: true로 초기 props.activeTab 값을 internalActiveTab에 반영

    // 슬롯에서 자식 <Tabs> 컴포넌트들의 title(논리적 키)을 추출
    // 이 로직은 setup 함수 본문에서 onMounted보다 먼저 실행되어 tabTitles를 채웁니다.
    try {
      const defaultSlots = slots.default ? slots.default() : []
      if (props.loopTab) {
        // props.loopTab 관련 로직 (필요시 더 견고하게 수정)
        const children = defaultSlots.map((item) => item.children?.map((tab) => tab.props?.title))
        tabTitles.value = children[0]?.filter((title) => title != null) || []
      } else {
        tabTitles.value = defaultSlots
          .map((tab) => tab.props?.title)
          .filter((title) => title != null)
      }
    } catch (e) {
      console.error('TabWrapper: Error extracting tab titles from slots.', e)
      tabTitles.value = []
    }

    const selectedTab = (logicalKey) => {
      // console.log('TabWrapper selectedTab, logicalKey:', logicalKey);
      internalActiveTab.value = logicalKey
      emit('selectedTab', logicalKey) // 부모에게 선택된 '논리적 키'를 전달
    }

    // 자식 <Tabs> 컴포넌트들이 현재 활성화된 탭의 '논리적 키'를 주입(inject)받을 수 있도록 provide
    provide('selectedTitle', internalActiveTab)

    // 컴포넌트가 마운트된 후 실행
    onMounted(() => {
      let emitValue = internalActiveTab.value // watch immediate:true 로 이미 props.activeTab 값이 반영됨

      // internalActiveTab 값이 유효한지 (tabTitles에 포함되는지) 또는
      // 설정되지 않았을 경우를 대비한 방어 로직
      if ((!emitValue || !tabTitles.value.includes(emitValue)) && tabTitles.value.length > 0) {
        // 만약 초기 internalActiveTab (props.activeTab에서 온 값)이
        // 실제 렌더링된 탭 목록에 없거나, 아예 값이 없었다면,
        // 사용 가능한 첫 번째 탭을 기본값으로 사용합니다.
        console.warn(
          `TabWrapper onMounted: 초기 activeTab 값("${props.activeTab}")이 유효하지 않거나 없습니다. 사용 가능한 첫번째 탭("${tabTitles.value[0]}")으로 설정하고 emit합니다.`
        )
        emitValue = tabTitles.value[0]
        internalActiveTab.value = emitValue // 내부 상태도 동기화
      }

      if (emitValue) {
        console.log('TabWrapper onMounted: Emitting selectedTab with initial value:', emitValue)
        emit('selectedTab', emitValue)
      } else {
        console.warn(
          'TabWrapper onMounted: emit할 초기 탭 값이 없습니다 (props.activeTab이 없고, 자식 탭도 없음).'
        )
      }
    })

    return {
      tabTitles,
      selectedTab,
      internalActiveTab // 템플릿에서 :class 바인딩 등에 사용
      // isMobile은 props에서 직접 받으므로, 템플릿에서 props.isMobile 또는 isMobile (props를 그대로 반환 시)로 사용
    }
  }
}
</script>
