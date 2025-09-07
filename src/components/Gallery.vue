<template>
  <div v-if="isOpen" class="gallery-modal-overlay">
    <div class="gallery-container">
      <div class="gallery-header">
        <button @click="closeGallery" class="close-button" aria-label="Close gallery">
          <img src="@/assets/icons/cross.svg" alt="Close" />
        </button>
      </div>
      <h2 class="title">{{ currentImage.caption }}</h2>
      <div class="gallery-content">
        <button @click="prevImage" class="nav-arrow left-arrow" :disabled="!canGoPrev">
          <img class="dsk-arrow" src="@/assets/icons/md-left-arrow.svg" alt="Previous" />
          <img class="mbl-arrow" src="@/assets/icons/left-arrow-mbl.svg" alt="Previous" />
        </button>

        <div class="slider">
          <div class="slide" v-if="currentImage">
            <img :src="currentImage.src" :alt="currentImage.alt || 'Gallery image'" />
            <div v-if="currentImage.caption" class="image-caption">
              {{ currentImage.caption }}
            </div>
          </div>
          <div v-else class="no-image-message">
            {{ $t('GALLERY.noImage') }}
          </div>
        </div>

        <button @click="nextImage" class="nav-arrow right-arrow" :disabled="!canGoNext">
          <img class="dsk-arrow" src="@/assets/icons/md-right-arrow.svg" alt="Next" />
          <img class="mbl-arrow" src="@/assets/icons/right-arrow-mbl.svg" alt="Next" />
        </button>
      </div>
      <div class="gallery-footer">
        <p v-if="imagesToDisplay.length > 0">
          {{ currentImageIndex + 1 }} / {{ imagesToDisplay.length }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import GALLERY_CONFIG from '@/config/gallery.js' // 설정 파일 경로 확인

const props = defineProps({
  // 외부에서 이미지 목록을 전달받기 위한 prop
  title: {
    type: String,
    default: 'Gallery' // 기본값은 null 또는 빈 배열
  },
  // 외부에서 이미지 목록을 전달받기 위한 prop
  imageList: {
    type: Array,
    default: null // 기본값은 null 또는 빈 배열
  },
  // 갤러리 표시 여부를 외부에서 제어하기 위한 v-model 또는 prop
  modelValue: {
    type: Boolean,
    default: true // 기본적으로 보이도록 설정 (필요시 false로 변경)
  },
  // 시작 이미지 인덱스 (0부터 시작)
  startIndex: {
    type: Number,
    default: 0
  }
})

const emit = defineEmits(['update:modelValue', 'closed'])

// 내부 갤러리 표시 상태 (v-model 지원)
const isOpen = ref(props.modelValue)
watch(
  () => props.modelValue,
  (newValue) => {
    isOpen.value = newValue
  }
)

const closeGallery = () => {
  isOpen.value = false
  emit('update:modelValue', false) // v-model 업데이트
  emit('closed') // 닫힘 이벤트 발생
}

// 표시할 이미지 목록 결정
const imagesToDisplay = computed(() => {
  if (props.imageList && props.imageList.length > 0) {
    return props.imageList
  }
  return GALLERY_CONFIG // props가 없으면 기본 설정 파일 사용
})

const currentImageIndex = ref(0)

// 현재 보여줄 이미지 객체
const currentImage = computed(() => {
  if (imagesToDisplay.value && imagesToDisplay.value.length > 0) {
    return imagesToDisplay.value[currentImageIndex.value]
  }
  return null
})

// 이전/다음 버튼 활성화 조건
const canGoPrev = computed(() => imagesToDisplay.value.length > 1 && currentImageIndex.value > 0)
const canGoNext = computed(
  () =>
    imagesToDisplay.value.length > 1 && currentImageIndex.value < imagesToDisplay.value.length - 1
)

const prevImage = () => {
  if (canGoPrev.value) {
    currentImageIndex.value--
  }
}

const nextImage = () => {
  if (canGoNext.value) {
    currentImageIndex.value++
  }
}

// 시작 인덱스 설정
onMounted(() => {
  console.log('props.startIndex', props.startIndex)
  if (props.startIndex >= 0 && props.startIndex < imagesToDisplay.value.length) {
    currentImageIndex.value = props.startIndex
  } else if (imagesToDisplay.value.length > 0) {
    currentImageIndex.value = 0 // 유효하지 않은 startIndex면 0으로 초기화
  }
})

// 외부에서 imageList가 변경될 때 currentImageIndex 초기화 (선택적)
watch(
  () => props.startIndex,
  (newImageList) => {
    if (newImageList && newImageList.length > 0) {
      if (props.startIndex >= 0 && props.startIndex < newImageList.length) {
        currentImageIndex.value = props.startIndex
      } else {
        currentImageIndex.value = 0
      }
    } else if (GALLERY_CONFIG.length > 0) {
      // props가 없어지면 기본값으로
      if (props.startIndex >= 0 && props.startIndex < GALLERY_CONFIG.length) {
        currentImageIndex.value = props.startIndex
      } else {
        currentImageIndex.value = 0
      }
    } else {
      currentImageIndex.value = 0 // 이미지가 아예 없을 경우
    }
  },
  { immediate: true }
) // immediate: true 로 초기 마운트 시에도 props.imageList 기반으로 설정
</script>

<style scoped lang="scss">
.gallery-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000; // 다른 요소들 위에 오도록
  padding: 20px;
  box-sizing: border-box;
}

.gallery-container {
  background-color: transparent;
  border-radius: 8px;
  // box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1200px; // 갤러리 최대 너비
  height: 100%;
  max-height: 90vh; // 갤러리 최대 높이 (뷰포트 높이의 90%)

  @media (max-width: 767px) {
    max-width: 100%;
    max-height: 100%;
    border-radius: 0;
  }
}

.gallery-header {
  display: flex;
  justify-content: right;
  align-items: center;
  padding: 15px 20px;
  // border-bottom: 1px solid #eee;
}

h2.title {
  margin: 0;
  padding-bottom: 10px;
  font-size: 1.2em;
  text-align: center;
  width: 100%;
  color: #fff;
}

.close-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px; // 클릭 영역 확보
  img {
    width: 20px; // 아이콘 크기
    height: 20px;
    display: block;
  }
}

.gallery-content {
  flex-grow: 1; // 남은 공간을 모두 차지
  display: flex;
  align-items: center;
  justify-content: space-between; // 화살표 버튼 양쪽 배치
  padding: 10px;
  overflow: hidden; // 내부 슬라이더가 넘치지 않도록
  position: relative; // 슬라이더 절대 위치 기준점 (필요시)
}

.nav-arrow {
  background: none;
  border: none;
  cursor: pointer;
  padding: 30px;
  z-index: 10; // 이미지 위에 오도록

  img {
    width: 24px; // 데스크탑 화살표 크기
    height: 48px;
    display: block;

    @media (max-width: 767px) {
      // width: 18px; // 모바일 화살표 크기
      // height: 36px;
    }
  }
  // 모바일/데스크탑 화살표 이미지 display 제어
  .mbl-arrow {
    display: none;
  }
  @media (max-width: 767px) {
    .dsk-arrow {
      display: none;
    }
    .mbl-arrow {
      display: block;
    }
  }

  &:disabled {
    opacity: 0.3;
    cursor: default;
  }
}

.slider {
  flex-grow: 1; // 중앙 이미지 영역이 남은 공간 차지
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden; // 이미지가 넘치지 않도록
  width: 100%;
  height: 100%;
}

.slide {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  img {
    max-width: 100%;
    max-height: 100%; // 부모(.slide) 높이에 맞춤
    object-fit: contain; // 이미지가 잘리지 않고 비율 유지
    display: block;
    border-radius: 4px; // 이미지 모서리 (선택 사항)
  }
}

.image-caption {
  margin-top: 30px;
  font-size: 0.9em;
  color: #fff;
  text-align: center;
}

.no-image-message {
  color: #777;
}

.gallery-footer {
  padding: 10px 20px;
  text-align: center;
  font-size: 0.9em;
  color: #fff;
  // border-top: 1px solid #eee;
}
</style>
