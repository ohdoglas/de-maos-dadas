import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import '@fontsource-variable/dm-sans'
import './style.css'
import './cinema.css'
import { months, highlights, extras, type Moment } from './momentos'
import media from './midias.json'
import { captions } from './legendas'
import { keepsakes, petalBurst } from './bilhetes'
import { activateGames, games } from './jogos'
import { activateFloating, floatingPhotos } from './flutuantes'

type Media = { thumb: string; file: string; video: boolean; width: number; height: number }
type Track = { file: string; title: string }
type Chapter = { id: string; name: string; title: string; moments: Moment[]; prelude?: string; cover?: number; track?: Track }

const album: Record<string, Media> = media
const url = (file: string) => `${import.meta.env.BASE_URL}midias/${file}`
const heart = '♥'
const options = {
  agosto: { cover: 99, prelude: 'Um match, um brownie e assunto pra quatro horas.' },
  setembro: {
    cover: 87,
    prelude: 'O mês em que “minha flor” virou também “minha namorada”.',
    track: { file: 'varias-queixas.mp3', title: 'Várias Queixas · Gilsons' },
  },
  outubro: { cover: 126, prelude: 'O mês em que você conheceu meus pais. Teve foto na cabine, Romeu no colo e nosso primeiro mês de namorados.' },
  novembro: { cover: 93, prelude: 'De mãos dadas pelo Bosque, com cada vez mais histórias pra contar.' },
  dezembro: { cover: 134, prelude: 'Panetone de pistache, saudade na noite e mais um dia 13 pra guardar. Em breve, talvez hoje, né?' },
}
const chapters: Chapter[] = [
  ...months.map(month => ({ ...month, ...options[month.id as keyof typeof options] })),
  { id: 'detalhes', name: 'Só nós', title: 'Só a gente entende.', prelude: 'Flor do Juruá, Ursão e Leoa. Tem coisa que só precisa de uma figurinha.', cover: 7, moments: extras },
  { id: 'destaques', name: 'Destaques', title: 'Pra rever juntinhos.', prelude: 'Guardei aqui as alianças e o que aconteceu nas tentativas de filmá-las.', cover: 29, moments: highlights },
  { id: 'para-tiane', name: 'Para Tiane', title: 'Para a minha Flor do Juruá', moments: [] },
]
const visited = new Set<string>()
const openedMemories = new Set<string>()
const petalCount = chapters.length
const photos: Record<number, string> = {
  7: 'Figurinha de Tiane e Douglas dando um beijinho', 29: 'As mãos de vocês com as alianças e o solitário',
  87: 'As mãos de Douglas e Tiane na madrugada depois do pedido', 88: 'Outro registro das mãos depois do pedido',
  93: 'Douglas e Tiane de mãos dadas no caminho de pedra do Bosque', 94: 'Douglas e Tiane no passeio pelo Bosque',
  98: 'O brownie do primeiro encontro', 99: 'O cartão com a flor desenhada à mão', 126: 'Douglas e Tiane juntos em uma selfie',
  134: 'Selfie de Douglas e Tiane no passeio de dezembro',
}

function flower(className: string) {
  return `<span class="flower ${className}" aria-hidden="true">${chapters.map((chapter, index) =>
    `<i class="${visited.has(chapter.id) ? 'bloomed' : ''}" style="--petal-angle:${index * 360 / petalCount}deg"></i>`
  ).join('')}<b></b></span>`
}

function quote(moment: Moment) {
  if (!moment.quote) return ''
  const [message, author] = moment.quote
  return `<figure class="quote"><blockquote>${message}</blockquote><figcaption>${author}</figcaption></figure>`
}

const uncaptioned = new Set([2, 4, 7, 8, 9, 10, 11, 27, 31, 78, 80, 81, 82, 83, 84, 86])
const spotlights = new Set([31, 98, 99, 150])
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]!,
)

function asset(id: number, moment: Moment, index: number) {
  const item = album[id]
  const description = photos[id] ?? captions[id] ?? `${moment.title}, ${item.video ? 'vídeo' : 'foto'} ${index + 1}`
  const label = escapeHtml(description)
  const caption = uncaptioned.has(id) ? '' : `<figcaption>${escapeHtml(captions[id] ?? description)}</figcaption>`
  const emphasis = spotlights.has(id) ? ` media-spotlight spotlight-${id}` : ''
  return item.video
    ? `<figure class="media-frame video-frame${emphasis}">
        <video width="${item.width}" height="${item.height}" src="${url(item.file)}" poster="${url(item.thumb)}" aria-label="${label}" controls playsinline preload="none"></video>
        ${caption}
      </figure>`
    : `<figure class="media-frame${emphasis}">
        <button class="photo-button" type="button" data-photo="${id}" aria-label="Ampliar: ${label}">
          <img width="${item.width}" height="${item.height}" src="${url(item.file)}" alt="${label}" loading="lazy" decoding="async">
          <span class="zoom-icon" aria-hidden="true">+</span>
        </button>
        ${caption}
      </figure>`
}

function gallery(moment: Moment) {
  const items = moment.media.map((id, index) => asset(id, moment, index))
  if (moment.media[0] === 7) {
    return `<div class="sticker-gallery">${items.slice(0, 5).join('')}</div>
      <div class="gallery illustration-gallery">${items.slice(5).join('')}</div>`
  }
  return `<div class="gallery ${items.length === 1 ? 'gallery-single' : ''}">${items.join('')}</div>`
}

function music({ file, title }: Track) {
  return `<div class="soundtrack">
    <p class="eyebrow" id="soundtrack-title">${title}</p>
    <audio src="${import.meta.env.BASE_URL}trilha/${file}" controls preload="metadata" aria-labelledby="soundtrack-title"></audio>
    <p class="soundtrack-hint" role="status" hidden>Toque em reproduzir para ouvir a trilha.</p>
  </div>`
}

function memory(chapter: Chapter, moment: Moment, index: number) {
  return `<article class="memory" id="${chapter.id}-${index}" tabindex="-1" style="--entry-delay:${Math.min(index, 4) * 75}ms">
    <div class="memory-heading">
      <p class="memory-date">${moment.date}</p>
      <h2>${moment.title}</h2>
      <div class="memory-text">${moment.text.split('\n\n').map(part => `<p>${part}</p>`).join('')}${quote(moment)}</div>
    </div>
    ${moment.media.length ? gallery(moment) : ''}
  </article>`
}

function keepsakeGame() {
  return `<section class="keepsakes" id="bilhetes" tabindex="-1" aria-labelledby="keepsakes-title">
    <h2 id="keepsakes-title">Quem disse isso?</h2>
    <p class="quiz-progress" aria-live="polite">0 de ${keepsakes.length} acertos</p>
    <div class="keepsake-grid">
      ${keepsakes.map((item, index) => `<fieldset class="keepsake" data-keepsake="${index}">
        <legend>“${item.prompt}”</legend>
        <div class="keepsake-choices">
          <button type="button" data-guess="Douglas" aria-pressed="false">Douglas</button>
          <button type="button" data-guess="Tiane" aria-pressed="false">Tiane</button>
        </div>
        <p class="keepsake-feedback" aria-live="polite"></p>
      </fieldset>`).join('')}
    </div>
  </section>`
}

function closing() {
  return `<section class="closing" aria-labelledby="chapter-title">
    ${floatingPhotos()}
    <div class="closing-card">
      ${flower('letter-flower')}
      <p class="eyebrow"><time datetime="2026-12-13">13 de dezembro de 2026</time></p>
      <h1 id="chapter-title" tabindex="-1">Para a minha<br><em>Flor do Juruá.</em></h1>
      <details class="letter">
        <summary class="primary"><span class="letter-open-label">Abrir a dedicatória</span><span class="letter-close-label">Fechar a dedicatória</span><span aria-hidden="true">${heart}</span></summary>
        <div class="letter-message">
          <h2>Feliz três meses, <em>minha flor.</em></h2>
          <p class="choice-line">Você é minha melhor escolha</p>
          <p class="love-line">EU TE AMO</p>
          <p class="letter-signature">Do teu Ursão, Douglas.</p>
          ${music({ file: 'ultimo-romance.mp3', title: 'Último Romance · Los Hermanos' })}
        </div>
      </details>
    </div>
  </section>`
}

function cover() {
  return `<section class="cover" aria-labelledby="cover-title">
    <img class="cover-background" src="${url(album[93].file)}" alt="" fetchpriority="high">
    <div class="cover-shell">
      <div class="cover-copy">
        <p class="eyebrow">Douglas &amp; Tiane <span></span> 13.12.2026</p>
        ${flower('cover-flower')}
        <h1 id="cover-title" tabindex="-1">De mãos<br><em>dadas.</em></h1>
        <p class="cover-note">Do primeiro brownie ao nosso terceiro dia&nbsp;13.</p>
        <a class="primary cover-action" href="#agosto">Abrir nosso álbum <span aria-hidden="true">${heart}</span></a>
      </div>
      <figure class="cover-photo" data-tilt>
        <img src="${url(album[93].file)}" alt="${photos[93]}" fetchpriority="high">
        <figcaption>No Bosque, como eu mais gosto: de mãos dadas.</figcaption>
      </figure>
    </div>
  </section>`
}

function chapterPage(chapter: Chapter) {
  const after = chapters[chapters.indexOf(chapter) + 1]
  return `<div class="chapter-shell" data-chapter="${chapter.id}">
    <section class="chapter-intro" aria-labelledby="chapter-title">
      <div class="chapter-copy">
        ${flower('chapter-flower')}
        <p class="eyebrow">${chapter.name} ${months.some(month => month.id === chapter.id) ? '· 2026' : ''}</p>
        <h1 id="chapter-title" tabindex="-1">${chapter.title}</h1>
        <p>${chapter.prelude}</p>
        ${chapter.track ? music(chapter.track) : ''}
      </div>
      ${chapter.cover ? `<figure class="chapter-art ${chapter.id === 'detalhes' ? 'sticker-art' : ''}" data-tilt>
        <img src="${url(album[chapter.cover].file)}" alt="${photos[chapter.cover]}" decoding="async">
      </figure>` : ''}
    </section>
    <nav class="memory-index" aria-label="Momentos deste capítulo">
      ${chapter.moments.map((moment, index) => `<button type="button" data-memory-jump="${chapter.id}-${index}">${moment.title}</button>`).join('')}
      ${chapter.id === 'detalhes' ? '<button type="button" data-memory-jump="jogos">Minijogos</button><button type="button" data-memory-jump="bilhetes">Quem disse isso?</button>' : ''}
    </nav>
    ${chapter.id === 'detalhes' ? `<details class="hand-note" ${openedMemories.has('hand') ? 'open' : ''} data-memory="hand">
      <summary class="primary">Segura minha mão? <span aria-hidden="true">${heart}</span></summary>
      <figure class="quote"><blockquote>Pode deixar que o bicho não vai pegar, vou sempre pegar sua mão até se tiver brava comigo em algum momento</blockquote><figcaption>Douglas, em 07/10</figcaption></figure>
    </details>` : ''}
    <div class="memories">${chapter.moments.map((moment, index) => memory(chapter, moment, index)).join('')}</div>
    ${chapter.id === 'detalhes' ? games() + keepsakeGame() : ''}
    <div class="chapter-end">
      <a href="#inicio">Voltar à capa</a>
      ${after ? `<a href="#${after.id}" class="primary">${after.id === 'para-tiane' ? 'Para a minha flor' : `Abrir ${after.name}`} <span aria-hidden="true">${heart}</span></a>` : ''}
    </div>
  </div>`
}

const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `
<header class="album-bar" hidden>
  <div class="album-bar-inner">
    <a class="monogram" href="#inicio" aria-label="Voltar à capa">D<span>&amp;</span>T</a>
    <nav class="chapter-nav" aria-label="Capítulos do álbum"></nav>
    <button class="album-progress" type="button" aria-controls="chapter-picker" aria-haspopup="dialog"></button>
  </div>
</header>
<main id="page"></main>
<dialog class="lightbox" aria-label="Foto ampliada">
  <button type="button" class="lightbox-close" aria-label="Fechar foto">×</button>
  <figure><img alt=""><figcaption></figcaption></figure>
</dialog>
<dialog class="chapter-picker" id="chapter-picker" aria-labelledby="picker-title">
  <button type="button" class="lightbox-close" aria-label="Fechar capítulos">×</button>
  <h2 id="picker-title">Abrir um capítulo</h2>
  <nav aria-label="Índice do álbum"></nav>
</dialog>`

const page = app.querySelector<HTMLElement>('#page')!
const bar = app.querySelector<HTMLElement>('.album-bar')!
const nav = app.querySelector<HTMLElement>('.chapter-nav')!
const progress = app.querySelector<HTMLButtonElement>('.album-progress')!
const picker = app.querySelector<HTMLDialogElement>('.chapter-picker')!
const dialog = app.querySelector<HTMLDialogElement>('.lightbox')!
const enlarged = dialog.querySelector<HTMLImageElement>('img')!
const enlargedCaption = dialog.querySelector<HTMLElement>('figcaption')!
let soundtrack: HTMLAudioElement | null = null
let stopGames: (() => void) | undefined
const photoObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue
    entry.target.classList.add('media-entered')
    photoObserver.unobserve(entry.target)
  }
}, { threshold: .18 })
let opener: HTMLButtonElement | undefined

function playSoundtrack(audio: HTMLAudioElement) {
  void audio.play().catch(error => {
    if (error.name === 'AbortError' || !audio.isConnected) return
    const hint = audio.parentElement!.querySelector<HTMLElement>('.soundtrack-hint')!
    hint.hidden = false
    if (error.name !== 'NotAllowedError') hint.textContent = 'Não foi possível carregar a trilha.'
  })
}

function centerChapterTab() {
  const current = nav.querySelector<HTMLElement>('[aria-current]')
  if (!current) return
  const tabBounds = current.getBoundingClientRect()
  const navBounds = nav.getBoundingClientRect()
  nav.scrollLeft += tabBounds.left - navBounds.left - (navBounds.width - tabBounds.width) / 2
}

function render(navigate = false) {
  const hash = location.hash.slice(1)
  const chapter = chapters.find(item => item.id === (hash === 'historia' ? 'agosto' : hash))

  if (dialog.open) dialog.close()
  if (picker.open) picker.close()
  if (chapter) visited.add(chapter.id)
  bar.hidden = !chapter
  document.body.classList.toggle('on-cover', !chapter)
  if (chapter) {
    nav.innerHTML = chapters.map(item => `<a href="#${item.id}" ${item.id === chapter.id ? 'aria-current="page"' : ''}>${item.name}</a>`).join('')
    progress.innerHTML = flower('progress-flower')
    picker.querySelector('nav')!.innerHTML = nav.innerHTML
    progress.setAttribute('aria-label', `Escolher capítulo. ${visited.size} de ${petalCount} abertos.`)
    centerChapterTab()
    void document.fonts.ready.then(centerChapterTab)
  }

  soundtrack?.pause()
  stopGames?.()
  photoObserver.disconnect()
  page.querySelectorAll('video').forEach(video => video.pause())
  page.innerHTML = !chapter ? cover() : chapter.id === 'para-tiane' ? closing() : chapterPage(chapter)
  soundtrack = page.querySelector<HTMLAudioElement>('.soundtrack audio')
  if (soundtrack && chapter?.track) {
    soundtrack.volume = .45
    playSoundtrack(soundtrack)
  }
  stopGames = activateGames(page)
  activateFloating(page)
  page.querySelectorAll('.media-frame').forEach(frame => photoObserver.observe(frame))
  document.title = chapter ? `${chapter.name} · De mãos dadas` : 'De mãos dadas · Douglas & Tiane'
  if (navigate) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    page.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true })
  }
}

page.addEventListener('click', event => {
  if (!(event.target instanceof Element)) return
  const reveal = event.target.closest<HTMLElement>('.letter summary, .hand-note summary')
  if (reveal) {
    const willOpen = !reveal.closest<HTMLDetailsElement>('details')?.open
    if (reveal.matches('.letter summary') && soundtrack) {
      if (willOpen) {
        playSoundtrack(soundtrack)
      } else {
        soundtrack.pause()
        soundtrack.currentTime = 0
      }
    }
    if (willOpen) petalBurst(reveal)
    return
  }

  const guess = event.target.closest<HTMLButtonElement>('[data-guess]')
  if (guess) {
    const card = guess.closest<HTMLElement>('[data-keepsake]')!
    const answer = keepsakes[Number(card.dataset.keepsake)]
    const matched = guess.dataset.guess === answer.person
    card.querySelectorAll('button').forEach(choice => choice.setAttribute('aria-pressed', String(choice === guess)))
    card.dataset.answer = matched ? 'correct' : 'retry'
    card.querySelector<HTMLElement>('.keepsake-feedback')!.textContent = matched
      ? `Acertou! ${answer.person}, em ${answer.date}. ${answer.memory}`
      : 'Quase! Tenta de novo.'
    const correct = page.querySelectorAll('.keepsake[data-answer="correct"]').length
    page.querySelector<HTMLElement>('.quiz-progress')!.textContent = `${correct} de ${keepsakes.length} acertos`
    if (matched) petalBurst(guess)
    return
  }

  const jump = event.target.closest<HTMLButtonElement>('[data-memory-jump]')
  if (jump) {
    const moment = document.getElementById(jump.dataset.memoryJump!)
    moment?.focus({ preventScroll: true })
    moment?.scrollIntoView({ block: 'start' })
    return
  }
  const button = event.target.closest<HTMLButtonElement>('[data-photo]')
  if (!button) return
  const photo = album[button.dataset.photo!]
  const inlineImage = button.querySelector('img')!
  enlarged.src = url(photo.file)
  enlarged.alt = inlineImage.alt
  const id = Number(button.dataset.photo)
  enlargedCaption.hidden = uncaptioned.has(id)
  enlargedCaption.textContent = captions[id] ?? inlineImage.alt
  opener = button
  dialog.showModal()
  document.body.classList.add('dialog-open')
})

page.addEventListener('toggle', event => {
  const details = event.target
  if (!(details instanceof HTMLDetailsElement) || !details.dataset.memory) return
  if (details.open) {
    openedMemories.add(details.dataset.memory)
  } else {
    openedMemories.delete(details.dataset.memory)
  }
}, true)

page.addEventListener('play', event => {
  if (event.target === soundtrack) {
    page.querySelector<HTMLElement>('.soundtrack-hint')!.hidden = true
  } else if (event.target instanceof HTMLVideoElement) {
    soundtrack?.pause()
  } else {
    return
  }
  page.querySelectorAll('video').forEach(video => {
    if (video !== event.target && !video.paused) video.pause()
  })
}, true)

// Start the September track during the navigation click so mobile browsers can play it audibly.
app.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  if (!(event.target instanceof Element) || !event.target.closest('a[href="#setembro"]') || location.hash === '#setembro') return
  event.preventDefault()
  history.pushState(null, '', '#setembro')
  render(true)
})

progress.addEventListener('click', () => picker.showModal())
picker.addEventListener('click', event => {
  if (event.target === picker || (event.target instanceof Element && event.target.closest('a,button'))) picker.close()
})
page.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const art = (event.target as HTMLElement).closest<HTMLElement>('[data-tilt]')
  if (!art) return
  const rect = art.getBoundingClientRect()
  art.style.setProperty('--tilt-x', `${(0.5 - (event.clientY - rect.top) / rect.height) * 9}deg`)
  art.style.setProperty('--tilt-y', `${((event.clientX - rect.left) / rect.width - 0.5) * 9}deg`)
})
page.addEventListener('pointerout', event => {
  const art = (event.target as HTMLElement).closest<HTMLElement>('[data-tilt]')
  if (!art || (event.relatedTarget instanceof Node && art.contains(event.relatedTarget))) return
  art.style.removeProperty('--tilt-x')
  art.style.removeProperty('--tilt-y')
})

dialog.querySelector('button')!.addEventListener('click', () => dialog.close())
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close()
})
dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open')
  enlarged.removeAttribute('src')
  opener?.focus({ preventScroll: true })
})
window.addEventListener('hashchange', () => render(true))
window.addEventListener('resize', centerChapterTab)
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
render()
