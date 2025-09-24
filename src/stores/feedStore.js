import { defineStore } from 'pinia'
import axios from 'axios'

export const useFeedStore = defineStore('feed', {
  state: () => ({
    feeds: [],       // all feed items
    offset: 0,       // where to start fetching
    limit: 10,       // how many per fetch
    hasMore: true,   // stop when no more
    loading: false
  }),
  actions: {
    async fetchFeeds() {
      if (this.loading || !this.hasMore)
        return this.loading = true
      try {
        const url = `https://api.popules.com/api/feed?offset=${this.offset}&limit=${this.limit}`
        const res = await axios.get(url)

        console.log('API raw data:', res.data)

        // the array is inside res.data.data
        const items = res.data?.data ?? []

        if (items.length > 0) {
          this.feeds.push(...items)
          this.offset += this.limit
        } else {
          this.hasMore = false
        }
      } catch (err) {
        console.error('Error fetching feed:', err)
        this.hasMore = false
      } finally {
        this.loading = false
      }
    }
  }
})
