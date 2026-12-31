<script setup lang="ts">
import BackgroundFx from './components/BackgroundFx.vue'
</script>

<template>
  <BackgroundFx />
  <RouterView v-slot="{ Component, route }">
    <Transition name="page" mode="out-in">
      <component :is="Component" :key="route.path" />
    </Transition>
  </RouterView>
</template>
