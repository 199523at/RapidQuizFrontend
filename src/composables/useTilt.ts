import { reducedMotion } from './useTween'

/** Fare imlecine gore kartin hafif 3B egilmesi (dokunmatikte calismaz). */
export function useTilt() {
  function move(event: PointerEvent) {
    if (event.pointerType !== 'mouse' || reducedMotion()) return
    const el = event.currentTarget as HTMLElement
    const box = el.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width
    const y = (event.clientY - box.top) / box.height
    el.style.setProperty('--rx', `${(0.5 - y) * 12}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 12}deg`)
    el.style.setProperty('--gx', `${x * 100}%`)
    el.style.setProperty('--gy', `${y * 100}%`)
  }
  function leave(event: PointerEvent) {
    const el = event.currentTarget as HTMLElement
    for (const name of ['--rx', '--ry', '--gx', '--gy']) el.style.removeProperty(name)
  }
  return { move, leave }
}
