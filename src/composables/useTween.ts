import { onScopeDispose, ref, watch } from 'vue'

export const reducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

/** Sayiyi hedefe dogru sayarak goturur; "reduced motion" acikken aninda gosterir. */
export function useTween(target: () => number | undefined, duration = 600) {
  const shown = ref(0)
  let frame = 0

  watch(
    target,
    (value) => {
      if (value === undefined) return
      cancelAnimationFrame(frame)
      if (reducedMotion()) {
        shown.value = value
        return
      }
      const from = shown.value
      const start = performance.now()
      const step = (now: number) => {
        const part = Math.min(Math.max((now - start) / duration, 0), 1)
        shown.value = Math.round(from + (value - from) * (1 - (1 - part) ** 3))
        if (part < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    },
    { immediate: true },
  )
  onScopeDispose(() => cancelAnimationFrame(frame))

  return shown
}
