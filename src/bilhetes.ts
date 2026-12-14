export const keepsakes = [
  { prompt: 'Toma um podcast kkkk', person: 'Tiane', date: '25/09', memory: 'O áudio rendeu até nome de programa. Douglas batizou de “Flor do jurua cast” e Tiane contou que na cidade dela tem a Juruá FM.' },
  { prompt: 'Essa careca é só sua', person: 'Douglas', date: '03/10', memory: 'Semanas depois, Tiane mandou avisar os alunos que a careca era dela.' },
  { prompt: 'O Romeu te aprovou então ta de boa kkkkk', person: 'Tiane', date: '07/09', memory: 'O parecer oficial do Romeu chegou na madrugada depois do passeio e da primeira visita.' },
  { prompt: 'Seguro sua mão pra vc n ficar com.medo', person: 'Douglas', date: '11/09', memory: 'Um dos primeiros registros da promessa de segurar tua mão.' },
  { prompt: 'Baixaria exclusiva da Tiane', person: 'Tiane', date: '21/09', memory: 'O prato de família com cuscuz e carne que ela fez pra vocês.' },
  { prompt: 'Mas prefiro seu cuscus u.u', person: 'Douglas', date: '28/09', memory: 'Ela elogiou o tropeiro e ele declarou a preferência dele pelo cuscuz.' },
  { prompt: 'O melhor brownie que eu ja comi 🤩', person: 'Tiane', date: '12/09', memory: 'Na véspera do pedido, o brownie da praça ainda rendia assunto.' },
  { prompt: 'A cada dia que te vejo eu descubro um detalhe novo que me faz gostar ainda mais de ti', person: 'Douglas', date: '12/09', memory: 'Veio depois de uma ideia de correr e comer um doce juntos.' },
  { prompt: 'E também quero partilhar a vida com você! ❤️🥰', person: 'Tiane', date: '16/10', memory: 'A resposta sobre caminhar juntos também nos dias difíceis.' },
  { prompt: 'Mas as que tiramos na cabine ficaram lindonas 🥰❤️', person: 'Douglas', date: '13/10', memory: 'As tirinhas da cabine viraram lembrança do primeiro mês.' },
  { prompt: 'Diz pra esses alunos q essa careca é minhaa kk', person: 'Tiane', date: '17/10', memory: 'Dessa vez ela mesma confirmou quem era a dona da careca.' },
  { prompt: 'Agr já posso chamar de minha namorada 😌', person: 'Douglas', date: '14/09', memory: 'Na madrugada depois do pedido, Tiane respondeu “Pode 🤭”.' },
] as const

export function petalBurst(button: HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const bounds = button.getBoundingClientRect()
  const burst = document.createElement('span')
  burst.className = 'petal-burst'
  burst.setAttribute('aria-hidden', 'true')
  burst.style.left = `${bounds.left + bounds.width / 2}px`
  burst.style.top = `${bounds.top + bounds.height / 2}px`
  const petals = Array.from({ length: 10 }, (_, i) => {
    const piece = document.createElement('i')
    const angle = Math.PI * 2 * i / 10
    const distance = 48 + i % 3 * 16
    piece.style.setProperty('--dx', `${Math.cos(angle) * distance}px`)
    piece.style.setProperty('--dy', `${Math.sin(angle) * distance}px`)
    piece.style.setProperty('--turn', `${i * 52}deg`)
    return piece
  })
  burst.append(...petals)
  petals[0].addEventListener('animationend', () => burst.remove(), { once: true })
  document.body.append(burst)
}
