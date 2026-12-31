<script setup lang="ts">
const SYMBOLS = ['?', '⚡', '★', '{ }', 'π', '∑', '01', 'Ω']
const items = Array.from({ length: 18 }, (_, i) => ({
  symbol: SYMBOLS[i % SYMBOLS.length],
  style: {
    left: `${(i * 53) % 100}%`,
    fontSize: `${1 + (i % 4) * 0.6}rem`,
    animationDuration: `${18 + (i % 7) * 4}s`,
    animationDelay: `${-((i * 11) % 30)}s`,
  },
}))
</script>

<template>
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <span class="orb orb-a" />
    <span class="orb orb-b" />
    <span v-for="(item, i) in items" :key="i" class="floater" :style="item.style">{{
      item.symbol
    }}</span>
  </div>
</template>
