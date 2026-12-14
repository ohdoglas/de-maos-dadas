import assets from './flutuantes.json'

const lanes = [
  { side: 'left', depth: 'front', direction: 'up', period: 19 },
  { side: 'left', depth: 'back', direction: 'down', period: 29 },
  { side: 'right', depth: 'back', direction: 'up', period: 26 },
  { side: 'right', depth: 'front', direction: 'down', period: 22 },
] as const
const url = (name: string) => `${import.meta.env.BASE_URL}lembrancas/${name}`

export function floatingPhotos() {
  const decks: { file: string; kind: 'photo' | 'highlight' | 'sticker' }[][] = lanes.map(() => [])
  assets.highlight.forEach((file, index) => decks[index % 2 === 0 ? 0 : 3].push({ file, kind: 'highlight' }))
  assets.photos.forEach((file, index) => decks[index % 2 + 1].push({ file, kind: 'photo' }))
  assets.stickers.forEach((file, index) => decks[index % lanes.length].splice(2 + index, 0, { file, kind: 'sticker' }))

  return `<div class="floating-photos" aria-hidden="true">
    ${lanes.map((lane, laneIndex) => {
      const deck = decks[laneIndex]
      return `<div class="float-lane ${lane.side} ${lane.depth} ${lane.direction}" style="--period:${lane.period}s">
        ${deck.map(({ file, kind }, i) => {
          const delay = i * lane.period / deck.length + .65 + laneIndex * 1.19
          const tilt = [-10, 6, -4, 9, 3][(i + laneIndex) % 5]
          const shape = kind !== 'sticker' && (i + laneIndex) % 5 === 1 ? 'float-heart' : ''
          return `<div class="float-flight" style="--delay:-${delay.toFixed(3)}s;--tilt:${tilt}deg">
            <img class="float-photo float-${kind} ${shape}" src="${url(file)}" decoding="async" alt="">
          </div>`
        }).join('')}
      </div>`
    }).join('')}
  </div>
  <button type="button" class="motion-button" data-stop-photos aria-pressed="false">Pausar fotos</button>`
}

export function activateFloating(page: HTMLElement) {
  const layer = page.querySelector<HTMLElement>('.floating-photos')
  const control = page.querySelector<HTMLButtonElement>('[data-stop-photos]')
  if (!layer || !control) return
  control.addEventListener('click', () => {
    const paused = layer.classList.toggle('floats-paused')
    control.setAttribute('aria-pressed', String(paused))
    control.textContent = paused ? 'Retomar fotos' : 'Pausar fotos'
  })
}
