<template>
  <teleport to="body">
    <div class="modal-overlay" v-if="isConfirm">
      <div class="modal" :class="class">
        <button type="button" class="modal-close-btn" @click="$emit('close')">
          <img class="desktop-icon" src="@/assets/icons/cross-icon.svg" alt="Close" />
          <img class="mobile-icon" src="@/assets/icons/cross-icon-mbl.svg" alt="Close" />
        </button>
        <div class="modal-content">
          <slot></slot>
        </div>
        <div class="btn-group modalButton">
          <button class="btn modal-close" @click="$emit('confirm')">
            {{ confirmBtn }}
          </button>
        </div>
      </div>
    </div>
  </teleport>
</template>

<script>
export default {
  name: 'ConfirmationModal',
  props: ['isConfirm', 'cancelBtn', 'confirmBtn', 'class']
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
}

.modal {
  position: relative;
  background-color: #fff;
  width: 90vw;
  max-width: 600px;
  /* 수정된 부분: 모달의 최대 높이를 화면 높이의 60%로 제한합니다.
    (100vh - 상단 여백 20vh - 하단 여백 20vh = 60vh)
    flexbox 중앙 정렬에 의해 자연스럽게 위/아래 20vh의 여백이 생깁니다.
  */
  max-height: 60vh;
  border-radius: 2px; /* radius는 2px에서 12px로 좀 더 부드럽게 수정 (디자인에 맞게 조정) */
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.modal-content {
  text-align: left;
  padding: 16px 12px 8px 12px;
  overflow-y: auto; /* 내용이 max-height를 초과하면 스크롤바 생성 */
  flex: 1 1 auto; /* 남는 공간을 모두 채우도록 설정 */
}

.modal-close-btn {
  position: absolute; /* .modal 기준으로 위치 지정 */
  top: 8px; /* 위에서 16px 떨어짐 */
  right: 8px; /* 오른쪽에서 16px 떨어짐 */

  /* 버튼 기본 스타일 초기화 */
  background: transparent;
  border: none;
  padding: 8px; /* 클릭 영역 확보 */
  cursor: pointer;

  /* 아이콘 크기 조절 */
  width: 40px; /* 버튼 전체 크기 */
  height: 40px; /* 버튼 전체 크기 */

  /* 아이콘을 버튼 중앙에 위치시키기 위함 */
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 50%; /* 원형 버튼 모양 */
  transition: background-color 0.2s ease;
}

.modal-close-btn:hover {
  background-color: rgba(0, 0, 0, 0.05); /* 마우스 올렸을 때 배경색 */
}

.modal-close-btn img {
  width: 24px; /* 실제 아이콘 크기 */
  height: 24px; /* 실제 아이콘 크기 */
}

/* 데스크톱/모바일 아이콘 보이기/숨기기 */
.modal-close-btn .mobile-icon {
  display: none;
}
.modal-close-btn .desktop-icon {
  display: block;
}

/* 모바일 화면에서는 데스크톱 아이콘을 숨기고 모바일용 아이콘을 보여줌 */
@media only screen and (max-width: 767px) {
  .modal-close-btn .mobile-icon {
    display: block;
  }
  .modal-close-btn .desktop-icon {
    display: none;
  }
  .modal-close-btn {
    top: 4px;
    right: 4px;
  }
}

/* 모달 콘텐츠의 패딩 조절 (닫기 버튼과 겹치지 않도록) */
.modal-content {
  text-align: left;
  /* 위쪽 패딩을 충분히 주어 닫기 버튼 공간 확보 */
  padding: 12px 12px 12px 12px;
  overflow-y: auto;
  flex: 1 1 auto;
}

.btn-group.modalButton {
  display: flex;
  justify-content: center;
  padding: 0px 12px 0px 12px;
  background: #fff;
  flex-shrink: 0;
  gap: 12px;
}
</style>
