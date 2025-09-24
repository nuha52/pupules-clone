<template>
  <div class="app-container">
    <Sidebar />
    <Feed />
  </div>
</template>

<script setup>
import Sidebar from './components/Sidebar.vue'
import Feed from './components/Feed.vue'
</script>

<style>
.app-container {
  display: flex;
}

</style>
