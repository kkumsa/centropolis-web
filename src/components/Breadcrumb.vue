<template>
  <div class="breadcrumb-menu">
    <div class="container">
      <ul>
        <li
          :class="link.navigate ? 'breadcrumbLink' : 'breadcrumbText'"
          v-for="link in links"
          @click="$router.push({ name: link.navigate })"
          :key="link.name"
        >
          {{ $t(`BREADCRUMB.${link.name}`) }}
        </li>
        <!-- <li><a href="#">Home</a></li>
        <li><a href="#">커뮤니티</a></li>
        <li>공지사항</li> -->
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Bread-crumb',
  props: ['links']
}
</script>
