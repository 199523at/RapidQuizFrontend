import { onScopeDispose, ref, watch, type Ref } from 'vue'

/** Gorsel geri sayim (sure sunucuda olculur). Bitince onExpire bir kez cagrilir. */
export function useCountdown(deadline: Ref<number>, active: Ref<boolean>, onExpire: () => void) {
  const remaining = ref(0)
  let timer: ReturnType<typeof setInterval> | undefined

  const stop = () => clearInterval(timer)

  function tick() {
    remaining.value = Math.max(deadline.value - performance.now(), 0)
    if (remaining.value === 0) {
      stop()
      onExpire()
    }
  }

  watch(
    [deadline, active],
    () => {
      stop()
      if (!active.value) return
      timer = setInterval(tick, 50)
      tick()
    },
    { immediate: true },
  )
  onScopeDispose(stop)

  return { remaining }
}
