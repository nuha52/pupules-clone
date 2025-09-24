<template>
  <article class="card">
    <!-- image -->
    <div class="media" v-if="imageUrl">
      <img :src="imageUrl" :alt="title || 'post image'" />
    </div>

    <div class="card-body">
      <h3 class="title">{{ title || 'Untitled' }}</h3>
      <p class="meta">
        <span class="author">{{ authorName }}</span>
        <span v-if="time" class="dot">•</span>
        <span v-if="time" class="time">{{ time }}</span>
      </p>
      <p class="desc" v-if="description">{{ description }}</p>
    </div>

    <div class="card-footer">
      <button class="btn">Like</button>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'

// accept item prop
const props = defineProps({
  item: { type: Object, required: true }
})

// use computed so values update if props.item changes
const title = computed(() =>
  props.item.title ||
  props.item.caption ||
  props.item.body ||
  props.item.text ||
  ''
)

const description = computed(() =>
  props.item.description ||
  props.item.excerpt ||
  props.item.summary ||
  ''
)

const imageUrl = computed(() =>
  props.item.thumbnail ||
  props.item.image ||
  props.item.media ||
  props.item.cover ||
  ''
)

const authorName = computed(() =>
  (props.item.user && (props.item.user.name || props.item.user.username)) ||
  props.item.author ||
  'Unknown'
)

const time = computed(() =>
  props.item.publishedAt ||
  props.item.created_at ||
  props.item.time ||
  ''
)
</script>

<style>
.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 200px;
  margin-bottom: 16px;
}

.media img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  display: block;
}

.card-body {
  padding: 12px;
  flex: 1;
}

.title {
  font-size: 16px;
  font-weight: 700;
  margin: 0 0 6px;
}

.meta {
  font-size: 12px;
  color: #666;
  margin-bottom: 6px;
}

.desc {
  color: #333;
  font-size: 14px;
}

.card-footer {
  padding: 8px 12px;
  border-top: 1px solid #f0f0f0;
  display: flex;
  gap: 8px;
}

.btn {
  padding: 6px 10px;
  border-radius: 6px;
  border: none;
  background: #f3f3f3;
  cursor: pointer;
}

.card {
  display: flex;
  flex-direction: column;
  height: 100%;
}
</style>
