<template>
  <main class="feed">
    <div class="feed-grid">
      <!--Loop through feeds from Pinia store-->
      <FeedItem 
        v-for="item in feedStore.feeds" 
        :key="item.id" 
        :item="item" 
      />
    </div>

    <!--Show loading state-->
    <p v-if="feedStore.loading" class="loading">Loading...</p>
    <p v-if="!feedStore.hasMore && !feedStore.loading" class="end">No more posts</p>
  </main>
</template>

<script setup>
import { onMounted } from 'vue'
import { useFeedStore } from '../stores/feedStore'
import FeedItem from './FeedItem.vue'

const feedStore = useFeedStore()

// fetch initial data when page loads
onMounted(() => {
  feedStore.fetchFeeds()
})

// infinite scroll
const onScroll = () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
    feedStore.fetchFeeds()
  }
}
window.addEventListener('scroll', onScroll)
</script>

<style>
.feed {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}

.feed-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 16px;
}

.loading, .end {
  text-align: center;
  margin: 20px 0;
  color: silver;
}
</style>
