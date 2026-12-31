import { onMounted, onUnmounted } from 'vue'

/** 1-4 tuslari ile cevaplama. */
export function useKeyboardAnswers(choose: (index: number) => void) {
  function onKey(event: KeyboardEvent) {
    if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) return
    if (['1', '2', '3', '4'].includes(event.key)) choose(Number(event.key) - 1)
  }
  onMounted(() => window.addEventListener('keydown', onKey))
  onUnmounted(() => window.removeEventListener('keydown', onKey))
}
