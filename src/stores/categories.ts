import { defineStore } from 'pinia'
import { ref } from 'vue'

import { getCategories } from '../api/endpoints'
import type { Category } from '../api/types'

export const useCategoriesStore = defineStore('categories', () => {
  const list = ref<Category[]>([])
  const failed = ref(false)

  async function load() {
    if (list.value.length) return
    failed.value = false
    try {
      list.value = await getCategories()
    } catch {
      failed.value = true
    }
  }

  const nameOf = (slug: string) => list.value.find((c) => c.slug === slug)?.name ?? slug

  return { list, failed, load, nameOf }
})
