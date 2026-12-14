import { petalBurst } from './bilhetes'

const obstacleStyles = [
  { name: 'stone', clearance: .105 },
  { name: 'planter', clearance: .17 },
  { name: 'root', clearance: .13 },
]
const stretches = ['Praça', 'Bosque', 'Chegada']
const raceDuration = 55
const jumpDuration = .98
const startSpeed = .28
const speedIncrease = 1.07 - startSpeed

function distanceAt(seconds: number) {
  const progress = seconds / raceDuration
  return seconds * (startSpeed + speedIncrease * (.275 * progress + .15 * progress ** 2))
}

function buildCourse() {
  const course: { time: number; distance: number; clearance: number; element: HTMLElement }[] = []
  let time = 3.25 + Math.random() * .65
  let previousType = -1
  while (time <= raceDuration - 1.4) {
    const available = obstacleStyles.filter((_, index) => index !== previousType)
    const type = available[Math.floor(Math.random() * available.length)]
    previousType = obstacleStyles.indexOf(type)
    const element = document.createElement('i')
    element.className = `runner-obstacle runner-${type.name}`
    element.hidden = true
    course.push({ time, distance: distanceAt(time), clearance: type.clearance, element })

    const progress = time / raceDuration
    const shortest = 2.05 - progress * .85
    const variation = .75 - progress * .30
    time += shortest + Math.random() * variation
  }
  return course
}

const spots = [[48,16],[61,19],[36,24],[67,28],[34,37],[64,37],[50,46],[27,63],[72,63],[45,62],[59,66],[34,85],[62,85],[48,73]]
const popRounds = [spots.slice(0, 4), spots.slice(4, 9), spots.slice(9)]
const popDuration = 15
const respawnMs = 3000
const sprite = (name: string) => `${import.meta.env.BASE_URL}lembrancas/${name}.webp`

export function games() {
  return `<section class="games" id="jogos" tabindex="-1" aria-labelledby="games-title">
    <header class="games-heading"><p class="eyebrow">Pra brincar juntos</p><h2 id="games-title">Dois minijogos nossos.</h2></header>
    <div class="arcade">
      <section class="game" data-runner aria-labelledby="runner-title">
        <h3 id="runner-title">Tiane a caminho do Carequinha</h3>
        <p>A cada tentativa, o caminho muda e vai ficando mais rápido. Você tem três corações para chegar até o Douglas.</p>
        <div class="runner-stage" data-scene="0" aria-hidden="true">
          <div class="runner-moon"></div><span class="runner-hills"></span><span class="runner-trees"></span><span class="runner-floor"></span>
          <span class="runner-tiane">
            <img src="${sprite('sprite-tiane')}" alt="">
            <span class="runner-stride"><img src="${sprite('sprite-tiane-corrida')}" width="768" height="240" alt=""></span>
          </span>
          <span class="runner-meet" hidden><img class="runner-goal" src="${sprite('sprite-douglas')}" alt=""><i>♥</i></span>
          <span class="runner-course"></span>
        </div>
        <div class="game-meter runner-meter">
          <span data-stretch>${stretches[0]}</span>
          <progress max="${raceDuration}" value="0" aria-label="Caminho percorrido"></progress>
          <span data-hearts aria-label="3 corações">♥ ♥ ♥</span>
        </div>
        <div class="game-controls">
          <button class="primary" type="button" data-start>Começar corrida</button>
          <button class="game-secondary" type="button" data-jump disabled>Pular</button>
        </div>
        <p class="game-status" aria-live="polite">Use o botão Pular, toque no cenário ou aperte Espaço.</p>
      </section>
      <section class="game" data-pop aria-labelledby="pop-title">
        <h3 id="pop-title">Espinhas do Ursão</h3>
        <p>Limpe três regiões em ${popDuration} segundos. Cada espinha volta após 3 segundos até você limpar a região inteira.</p>
        <div class="pop-stage">
          <img src="${sprite('sprite-douglas')}" alt="Figurinha do Douglas">
          ${popRounds.map((round, group) => round.map(([x,y], index) => `<button type="button" class="spot" data-round="${group}" style="--x:${x}%;--y:${y}%" aria-label="Beliscar espinha ${index+1} da região ${group+1}" hidden><span></span></button>`).join('')).join('')}
        </div>
        <div class="game-meter">
          <progress max="${popDuration}" value="${popDuration}" aria-label="Tempo restante"></progress>
          <span data-score>0/${spots.length} · ${popDuration}s</span>
        </div>
        <div class="game-controls"><button class="primary" type="button" data-start>Começar desafio</button></div>
        <p class="game-status" aria-live="polite">Belisque as espinhas assim que aparecerem.</p>
      </section>
    </div>
  </section>`
}

function mountRunner(root: HTMLElement, signal: AbortSignal) {
  const stage = root.querySelector<HTMLElement>('.runner-stage')!
  const character = stage.querySelector<HTMLElement>('.runner-tiane')!
  const stride = character.querySelector<HTMLImageElement>('.runner-stride img')!
  const markStrideReady = () => stage.toggleAttribute('data-stride-ready', stride.naturalWidth > 0)
  stride.addEventListener('load', markStrideReady, { once: true, signal })
  markStrideReady()
  const meeting = stage.querySelector<HTMLElement>('.runner-meet')!
  const courseLayer = stage.querySelector<HTMLElement>('.runner-course')!
  const start = root.querySelector<HTMLButtonElement>('[data-start]')!
  const jump = root.querySelector<HTMLButtonElement>('[data-jump]')!
  const status = root.querySelector<HTMLElement>('.game-status')!
  const progress = root.querySelector<HTMLProgressElement>('progress')!
  const hearts = root.querySelector<HTMLElement>('[data-hearts]')!
  const stretchLabel = root.querySelector<HTMLElement>('[data-stretch]')!
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  let startTime = 0
  let elapsed = 0
  let jumpedAt = -10
  let lives = 3
  let animation = 0
  let ending = 0
  let running = false
  let course: ReturnType<typeof buildCourse> = []
  let checked = 0
  let stretch = 0

  function updateHearts() {
    hearts.textContent = '♥ '.repeat(lives) + '♡ '.repeat(3-lives)
    hearts.setAttribute('aria-label', `${lives} ${lives === 1 ? 'coração' : 'corações'}`)
  }

  function updateStretch(index: number) {
    stretch = index
    stage.dataset.scene = String(index)
    stretchLabel.textContent = stretches[index]
  }

  function finish(won: boolean) {
    running = false
    jump.disabled = true
    start.textContent = 'Jogar de novo'
    stage.dataset.phase = won ? 'won' : 'lost'
    meeting.hidden = !won
    status.textContent = won ? 'A Tiane chegou no Carequinha! ♥' : 'Três tropeços! Quer tentar chegar nele de novo?'
    if (won) petalBurst(start)
    if (root.contains(document.activeElement)) start.focus({ preventScroll: true })
  }

  function arrive() {
    running = false
    jump.disabled = true
    character.style.setProperty('--lift', '0%')
    stage.removeAttribute('data-airborne')
    stage.dataset.phase = 'arriving'
    ending = window.setTimeout(() => finish(true), motion.matches ? 0 : 680)
  }

  function frame(now: number) {
    elapsed = Math.min((now - startTime) / 1000, raceDuration)
    const phase = (elapsed - jumpedAt) / jumpDuration
    const airborne = phase >= 0 && phase < 1
    const height = airborne ? .33 * 4 * phase * (1-phase) : 0
    const currentStretch = Math.min(Math.floor(elapsed * stretches.length / raceDuration), stretches.length - 1)
    if (currentStretch !== stretch) updateStretch(currentStretch)
    progress.value = elapsed
    stage.toggleAttribute('data-airborne', airborne)
    character.style.setProperty('--lift', `${height * 100}%`)
    const distance = distanceAt(elapsed)
    stage.style.setProperty('--travel', `${-distance * 390}px`)
    for (const obstacle of course) {
      const x = .155 + obstacle.distance - distance
      const visible = x > -.095 && x < 1.11
      if (!obstacle.element.hidden || visible) obstacle.element.hidden = !visible
      if (visible) obstacle.element.style.left = `${x * 100}%`
    }

    while (checked < course.length && course[checked].time <= elapsed && lives > 0) {
      if (height < course[checked].clearance) {
        lives--
        updateHearts()
        status.textContent = lives === 1 ? 'Último coração. Você ainda consegue!' : 'Um tropeço, mas a Tiane segue correndo!'
        if (!motion.matches) character.animate([{ opacity: .38 }, { opacity: 1 }], { duration: 380 })
      }
      checked++
    }
    if (lives === 0) finish(false)
    else if (elapsed >= raceDuration) arrive()
    else animation = requestAnimationFrame(frame)
  }

  function leap() {
    const now = (performance.now() - startTime) / 1000
    if (running && now - jumpedAt >= jumpDuration) jumpedAt = now
  }

  start.addEventListener('click', () => {
    cancelAnimationFrame(animation)
    window.clearTimeout(ending)
    course = buildCourse()
    courseLayer.replaceChildren(...course.map(obstacle => obstacle.element))
    running = true
    startTime = performance.now()
    elapsed = 0
    jumpedAt = -10
    lives = 3
    checked = 0
    meeting.hidden = true
    updateHearts()
    updateStretch(0)
    start.textContent = 'Recomeçar corrida'
    jump.disabled = false
    stage.dataset.phase = 'running'
    status.textContent = 'Começou! Pule quando os obstáculos se aproximarem.'
    jump.focus({ preventScroll: true })
    animation = requestAnimationFrame(frame)
  }, { signal })
  jump.addEventListener('click', leap, { signal })
  stage.addEventListener('pointerdown', leap, { signal })
  root.addEventListener('keydown', event => {
    if (!running || event.target === start || (event.code !== 'Space' && event.code !== 'ArrowUp')) return
    event.preventDefault()
    if (!event.repeat) leap()
  }, { signal })
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(animation)
    window.clearTimeout(ending)
  }, { once: true })
}

function mountPop(root: HTMLElement, signal: AbortSignal) {
  const stage = root.querySelector<HTMLElement>('.pop-stage')!
  const targets = Array.from(stage.querySelectorAll<HTMLButtonElement>('.spot'))
  const rounds = popRounds.map((_, index) => targets.filter(target => Number(target.dataset.round) === index))
  const start = root.querySelector<HTMLButtonElement>('[data-start]')!
  const status = root.querySelector<HTMLElement>('.game-status')!
  const scoreLabel = root.querySelector<HTMLElement>('[data-score]')!
  const progress = root.querySelector<HTMLProgressElement>('progress')!
  const pending = new Map<HTMLButtonElement, number>()
  let round = 0
  let completed = 0
  let endTime = 0
  let timer = 0
  let playing = false

  function updateScore(now: number) {
    const seconds = Math.max(0, (endTime - now) / 1000)
    const label = `${completed + pending.size}/${targets.length} · ${Math.ceil(seconds)}s`
    if (scoreLabel.textContent !== label) scoreLabel.textContent = label
    progress.value = seconds
  }

  function setRound() {
    pending.clear()
    targets.forEach(target => {
      target.hidden = Number(target.dataset.round) !== round
      target.disabled = false
    })
    status.textContent = `Região ${round + 1} de ${rounds.length}. Belisque todas antes que voltem!`
  }

  function returnSpots(now: number) {
    for (const [target, due] of pending) {
      if (now < due) continue
      pending.delete(target)
      target.disabled = false
    }
  }

  function finish(won: boolean) {
    const achieved = completed + pending.size
    playing = false
    window.clearInterval(timer)
    targets.forEach(target => { target.hidden = true })
    pending.clear()
    start.textContent = 'Jogar de novo'
    status.textContent = won ? 'O Ursão agradece! Você limpou as três regiões. ♥' : `Tempo esgotado! Você ficou com ${achieved} de ${targets.length} espinhas beliscadas.`
    if (won) petalBurst(start)
    if (root.contains(document.activeElement)) start.focus({ preventScroll: true })
  }

  function tick(now: number) {
    returnSpots(now)
    updateScore(now)
    if (now >= endTime) finish(false)
  }

  function focusSpot() {
    rounds[round]?.find(spot => !spot.disabled)?.focus({ preventScroll: true })
  }

  start.addEventListener('click', event => {
    window.clearInterval(timer)
    playing = true
    round = 0
    completed = 0
    const now = performance.now()
    endTime = now + popDuration * 1000
    setRound()
    updateScore(now)
    start.textContent = 'Recomeçar desafio'
    if (event.detail === 0) focusSpot()
    timer = window.setInterval(() => tick(performance.now()), 45)
  }, { signal })

  stage.addEventListener('click', event => {
    if (!(event.target instanceof Element)) return
    const target = event.target.closest<HTMLButtonElement>('.spot')
    if (!playing || !target || target.hidden || target.disabled) return
    const now = performance.now()
    tick(now)
    if (!playing) return
    pending.set(target, now + respawnMs)
    target.disabled = true
    if (pending.size === rounds[round].length) {
      completed += pending.size
      pending.clear()
      round++
      if (round === rounds.length) {
        updateScore(now)
        finish(true)
        return
      }
      setRound()
    }
    updateScore(now)
    if (event.detail === 0) focusSpot()
  }, { signal })
  signal.addEventListener('abort', () => window.clearInterval(timer), { once: true })
}

export function activateGames(page: HTMLElement) {
  const runner = page.querySelector<HTMLElement>('[data-runner]')
  const pop = page.querySelector<HTMLElement>('[data-pop]')
  if (!runner || !pop) return
  const controls = new AbortController()
  mountRunner(runner, controls.signal)
  mountPop(pop, controls.signal)
  return () => controls.abort()
}
