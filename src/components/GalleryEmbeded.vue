<template>
  <!-- 
    [MODE: embedded] - 부모의 div 안에 갤러리를 직접 렌더링합니다.
  -->
  <div class="gallery-embedded-container">
    <div class="gallery-content">
      <button @click="prevImage" class="nav-arrow left-arrow" :disabled="!canGoPrev">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#333"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>
      <div class="slider">
        <div class="slide" v-if="currentImage">
          <!-- [수정] 캡션을 표시하는 div 추가 -->
          <div v-if="currentImage.caption" class="image-caption">
            {{ currentImage.caption }}
          </div>
          <img :src="currentImage.src" :alt="currentImage.alt || 'Gallery image'" />
          <div class="dots">
            <span
              v-for="(image, index) in imagesToDisplay"
              :key="index"
              class="dot"
              :class="{ active: index === internalIndex }"
              @click="goToImage(index)"
            ></span>
          </div>
        </div>
        <div v-else class="no-image-message">Please provide images.</div>
      </div>
      <button @click="nextImage" class="nav-arrow right-arrow" :disabled="!canGoNext">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#333"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import GALLERY_CONFIG from '@/config/gallery.js'

const props = defineProps({
  // 이미지 목록
  imageList: {
    type: Array,
    default: null
  },
  // v-model:currentIndex 지원 (embedded 모드용)
  currentIndex: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['update:currentIndex'])

// 내부 상태: 현재 이미지 인덱스
const internalIndex = ref(props.currentIndex)

// 외부에서 currentIndex(v-model:currentIndex)가 변경되면 internalIndex를 업데이트합니다.
watch(
  () => props.currentIndex,
  (newIndex) => {
    if (newIndex >= 0 && newIndex < imagesToDisplay.value.length) {
      internalIndex.value = newIndex
    }
  }
)

// 표시할 이미지 목록 결정 (props 또는 설정 파일)
const imagesToDisplay = computed(() => {
  if (props.imageList && props.imageList.length > 0) {
    return props.imageList
  }
  return GALLERY_CONFIG
})

// 이미지 목록이 변경될 때 인덱스를 안전하게 초기화합니다.
watch(
  imagesToDisplay,
  (newImageList) => {
    const initialIndex = props.currentIndex
    if (newImageList && newImageList.length > 0) {
      if (initialIndex >= 0 && initialIndex < newImageList.length) {
        internalIndex.value = initialIndex
      } else {
        internalIndex.value = 0
      }
    } else {
      internalIndex.value = 0
    }
  },
  { immediate: true }
)

// 현재 표시 중인 이미지 객체
const currentImage = computed(() => {
  if (imagesToDisplay.value && imagesToDisplay.value.length > 0) {
    return imagesToDisplay.value[internalIndex.value]
  }
  return null
})

// 이전/다음 버튼 활성화 조건
const canGoPrev = computed(() => imagesToDisplay.value.length > 1 && internalIndex.value > 0)
const canGoNext = computed(
  () => imagesToDisplay.value.length > 1 && internalIndex.value < imagesToDisplay.value.length - 1
)

// 인덱스를 업데이트하고 이벤트를 emit하는 중앙 함수
const updateIndex = (newIndex) => {
  internalIndex.value = newIndex
  emit('update:currentIndex', newIndex)
}

const prevImage = () => {
  if (canGoPrev.value) {
    updateIndex(internalIndex.value - 1)
  }
}

const nextImage = () => {
  if (canGoNext.value) {
    updateIndex(internalIndex.value + 1)
  }
}

const goToImage = (index) => {
  updateIndex(index)
}
</script>

<style scoped lang="scss">
/* --- Embedded Styles --- */
.gallery-embedded-container {
  width: 100%;
  height: 260px;
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #eee;
  margin-bottom: 30px;
}

.gallery-embedded-container .nav-arrow {
  background-color: rgba(255, 255, 255, 0.7);
  border-radius: 50%;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;
}
.gallery-embedded-container .nav-arrow:hover {
  background-color: rgba(255, 255, 255, 1);
}

.gallery-content {
  flex-grow: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  overflow: hidden;
  position: relative;
}

.nav-arrow {
  background: none;
  border: none;
  cursor: pointer;
  padding: 10px;
  z-index: 10;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}
.nav-arrow:disabled {
  opacity: 0.3;
  cursor: default;
  background-color: transparent !important;
}

.left-arrow {
  left: 15px;
}
.right-arrow {
  right: 15px;
}

.slider {
  flex-grow: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.slide {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
}

.slide img {
  max-width: 100%;
  max-height: 100%;
  object-fit: cover;
  display: block;
}

/* --- [수정] 캡션 스타일 추가 --- */
.image-caption {
  position: absolute;
  top: 15px;
  left: 15px;
  background-color: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 0.9em;
  z-index: 5; /* 화살표 버튼보다는 아래에 위치 */
}

.no-image-message {
  color: #777;
}

.dots {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  background-color: rgba(0, 0, 0, 0.3);
  padding: 8px 12px;
  border-radius: 16px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: #ccc;
  cursor: pointer;
  transition: background-color 0.3s;
}

.dot.active {
  background-color: #c58a7b;
}
</style>
