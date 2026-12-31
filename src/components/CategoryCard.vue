<script setup lang="ts">
import { computed } from 'vue'

import type { Category } from '../api/types'
import { useTilt } from '../composables/useTilt'
import { t } from '../i18n'
import { themeByIcon, themeVars } from '../theme'
import CategoryIcon from './CategoryIcon.vue'

const props = defineProps<{ category: Category }>()
const theme = computed(() => themeByIcon(props.category.icon))
const tilt = useTilt()
</script>

<template>
  <RouterLink
    :to="{ name: 'countdown', params: { slug: category.slug } }"
    class="tile group relative flex h-full min-h-48 flex-col overflow-hidden rounded-3xl p-6"
    :style="themeVars(theme)"
    @pointermove="tilt.move"
    @pointerleave="tilt.leave"
  >
    <CategoryIcon
      :theme="theme"
      class="bob absolute -right-6 -bottom-6 h-36 w-36 opacity-20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
    />
    <span class="grid h-12 w-12 place-items-center rounded-2xl bg-black/20">
      <CategoryIcon :theme="theme" class="h-7 w-7" />
    </span>
    <span class="mt-4 font-display text-2xl leading-tight font-bold">{{ category.name }}</span>
    <span class="mt-1 max-w-[85%] text-sm text-white/90">{{ category.description }}</span>
    <span class="mt-auto pt-4 font-semibold">
      {{ t.home.play }}
      <span class="inline-block transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
    </span>
  </RouterLink>
</template>
