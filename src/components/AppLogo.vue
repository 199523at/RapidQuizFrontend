<script setup lang="ts">
import { t } from '../i18n'
</script>

<template>
  <RouterLink :to="{ name: 'home' }" class="inline-flex items-center gap-2 font-display text-xl font-bold">
    <span class="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-pink-500">
      <svg viewBox="0 0 24 24" class="h-5 w-5 fill-white" aria-hidden="true">
        <path d="M13 2L4 14h7l-1 8 10-13h-7z" />
      </svg>
    </span>
    {{ t.app.title }}
  </RouterLink>
</template>
