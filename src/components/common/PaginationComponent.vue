<template>
  <div class="pagination" v-if="totalPages > 0">
    <ul>
      <li :class="currentPage > 1 ? 'pagination-enable' : 'pagination-disable'">
        <a @click.prevent="changePage(1)" href="#">
          <img src="@/assets/icons/left-arrow.svg" alt="Previous" />
          <img src="@/assets/icons/left-arrow.svg" alt="Previous" />
          <!-- <img src="@/assets/icons/left-arrow-double.svg" alt="First" /> -->
        </a>
      </li>
      <li :class="currentPage > 1 ? 'pagination-enable' : 'pagination-disable'">
        <a @click.prevent="changePage(currentPage - 1)" href="#">
          <img src="@/assets/icons/left-arrow.svg" alt="Previous" />
        </a>
      </li>

      <li v-for="page in pages" :key="page" :class="{ active: page === currentPage }">
        <a @click.prevent="changePage(page)" href="#">{{ page }}</a>
      </li>

      <li :class="currentPage < totalPages ? 'pagination-enable' : 'pagination-disable'">
        <a @click.prevent="changePage(currentPage + 1)" href="#">
          <img src="@/assets/icons/right-arrow.svg" alt="Next" />
        </a>
      </li>
      <li :class="currentPage < totalPages ? 'pagination-enable' : 'pagination-disable'">
        <a @click.prevent="changePage(totalPages)" href="#">
          <!-- <img src="@/assets/icons/right-arrow-double.svg" alt="Last" /> -->
          <img src="@/assets/icons/right-arrow.svg" alt="Next" />
          <img src="@/assets/icons/right-arrow.svg" alt="Next" />
        </a>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, computed } from 'vue'

const props = defineProps({
  // 현재 페이지
  currentPage: {
    type: Number,
    required: true
  },
  // 전체 페이지 수
  totalPages: {
    type: Number,
    required: true
  },
  // 페이지네이션에 표시할 페이지 수
  pageRange: {
    type: Number,
    default: 5
  }
})

const emit = defineEmits(['page-changed'])

// 표시할 페이지 번호 배열을 계산
const pages = computed(() => {
  const start = Math.floor((props.currentPage - 1) / props.pageRange) * props.pageRange + 1
  const end = Math.min(start + props.pageRange - 1, props.totalPages)

  const pageArray = []
  for (let i = start; i <= end; i++) {
    pageArray.push(i)
  }
  return pageArray
})

const changePage = (page) => {
  // 유효한 페이지 번호이고 현재 페이지와 다를 때만 이벤트를 발생시킴
  if (page > 0 && page <= props.totalPages && page !== props.currentPage) {
    emit('page-changed', page)
  }
}
</script>
