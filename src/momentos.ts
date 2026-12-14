export type Moment = {
  date: string
  title: string
  text: string
  media: number[]
  quote?: [string, string]
}

export const months = [
  { id: 'agosto', name: 'Agosto', title: 'Antes do nosso sim', moments: [
    { date: '07/08', title: 'O Tinder fez a parte dele', text: 'Pode soar engraçado, louco, mas o Tinder fez a parte dele. Existiu para que nos encontrássemos.', media: [145, 144, 143] },
    { date: '13/08', title: 'O primeiro encontro veio com brownie', text: `A gente se viu pela primeira vez. Eu ainda lembro de como fiquei quando soube que era seu aniversário. Vi que ali seria uma ótima forma de já cozinhar pra você e, mais do que isso, de poder te encontrar pessoalmente.

Confesso que tive um pouco de medo. Fiquei muito nervoso e passei mal. Lembro como se fosse hoje de estar tremendo momentos antes, com uma sensação no estômago e no coração que nunca vou esquecer. Jamais vou esquecer daquele momento em que te vi na praça.`, media: [98, 148, 149], quote: ['O melhor brownie que eu ja comi 🤩', 'Tiane, em 12/09'] },
    { date: '19–26/08', title: 'Quatro horas de ligação e uma flor no papel', text: `As ligações foram ficando longas. Eu ficava pensando se isso era um bom sinal ou um incômodo pra você. Era muito prazeroso saber que conseguia ficar tanto tempo conversando contigo, ouvindo as risadas, a tua voz e os assuntos que rolavam.

No dia do evento, antes de irmos, te entreguei um presente que já queria fazer havia um tempo. Um cartão com uma Flor do Juruá desenhada à mão. Um estudo científico baseado no pouco que eu conhecia de você.

Teve cervejinha nos Arautos da Paz, evento doido e tudo, com covers de Pearl Jam e Michael Jackson. O que me marcou mesmo foi a proximidade que tive com você ali. Os beijos, a primeira vez que você deitou no meu ombro e no meu peito enquanto a gente ouvia o show. Isso tudo me dava ainda mais vontade de estar contigo.

Depois dos dias conversando de longe e me imaginando assim com você, aquelas vontades começavam a se realizar. No final da noite, tirei algumas selfies na volta.`, media: [99, 125, 102, 73] },
  ] },
  { id: 'setembro', name: 'Setembro', title: 'Agora eu posso chamar de namorada?', moments: [
    { date: '01/09', title: 'Cuscuz no trabalho', text: `Registros de quando você levou cuscuz pra mim no trabalho. Ali eu senti sua preocupação comigo e me emocionei de verdade, pelo gesto e pelo quão bom estava aquele cuscuz. Superbem temperado, daquela forma que só suas lindas mãos conseguem, com uma bananinha junto que deixou tudo ainda mais doce.

Há momentos que a gente sempre quer reviver. Esse é um deles.`, media: [121, 119] },
    { date: '06–08/09', title: 'Sorvete, Tábua’s e uma rosa (porque sim)', text: `Sorvete da Ice Cream Roll no shopping, a gente olhando as comidas cenográficas que você fez e a revelação do seu verdadeiro nome. O que mais me marcou ali foi andar tanto tempo de mãos dadas com você. Suas mãos no meu braço, esses detalhes todos.

Depois, cerveja e petisco no Tábua’s, revivendo um pouco da sensação de tomar cerveja com você. Fomos pra tua casa, conheci o Romeu e recebi a notícia mais importante daquele domingo. Ele tinha me aprovado.

Dois dias depois, uma rosa e um chocolate só porque sim. Nunca me canso de te mimar. Esses pequenos gestos que te tiram sorrisos, e os teus sorrisos sendo motivo dos meus.`, media: [92, 91, 111, 112], quote: ['O Romeu te aprovou então ta de boa kkkkk', 'Tiane, na madrugada de 07/09'] },
    { date: '12/09', title: 'Um detalhe novo toda vez', text: 'Na véspera do pedido, a conversa começou com corrida e um doce depois. No meio disso apareceu uma frase que eu queria guardar aqui.', media: [], quote: ['A cada dia que te vejo eu descubro um detalhe novo que me faz gostar ainda mais de ti', 'Douglas, em 12/09'] },
    { date: '13/09', title: 'O dia do nosso sim', text: `No dia em que fazia um mês do nosso primeiro encontro, eu te pedi em namoro. Meu plano era te pedir no dia 26, mas, quando soube que podia te encontrar no dia 13, não resisti. Era um pedido que eu já queria fazer fazia tempo, desde que você me mandou “Várias Queixas”, dos Gilsons.

Lembrei de uma pergunta que eu tinha te feito no WhatsApp e no primeiro cartão que dei com o brownie. “Quando foi que você fez uma escolha consciente que mudou sua vida?” A minha escolha eu já tinha feito uns dias antes. Eu queria e iria namorar com você. Naquele dia 13, concretizamos juntos a escolha que nos trouxe até aqui.

A foto das nossas mãos é da madrugada seguinte. O “pode” também.`, media: [87, 88], quote: ['“Agr já posso chamar de minha namorada 😌”\n“Pode 🤭”', 'Douglas e Tiane, na madrugada de 14/09'] },
    { date: '18–30/09', title: 'Tem sempre um jeito de cuidar', text: `Ganhei pão feito por você. Sabe mesmo como agradar um Taurino, né? Comi a baixaria, prato emblemático da tua família, e matei junto com você a minha lumbriga de comer feijão tropeiro.

Eu te mimando mais uma vez, dessa vez com um cookie de chocolate com vulcão de Nutella. Eu num momento de criatividade, fazendo uma arte pra um ímã de geladeira, e você deixando sua marca com o Ursão desenhado no Noteit. E no meio de tudo isso, eu sempre procurando a tua mão.`, media: [89, 12, 16, 110, 109, 117, 23, 137, 79], quote: ['A gente ri das mesmas besteiras, entao a chance é boa kkk', 'Tiane, em 30/09'] },
  ] },
  { id: 'outubro', name: 'Outubro', title: 'O bom de ficar juntinho', moments: [
    { date: '04–05/10', title: 'Feliz pra cachorro, com um gato no colo', text: `Você do meu lado, Romeu em cima de mim e “Feliz pra Cachorro” tocando. No dia seguinte, você resumiu a cena do seu jeito.

Pra mim é uma das fotos mais espontâneas e significativas que temos. Cada detalhe faz dela ainda mais marcante. Coisas que eu gosto, coisas que você gosta e nós juntinhos. É esse nós que eu quero pro resto da vida.`, media: [37, 38, 126, 13], quote: ['Feliz pra cachorro\nCom o gatinho e sua leoa 😌', 'Tiane, em 05/10'] },
    { date: '12–13/10', title: 'A cabine e o primeiro mês', text: 'As fotos saíram da cabine do shopping direto pro nosso arquivo de coisas bonitas e viraram também ímã de geladeira. No dia 13, você fez uma imagem do seu Ursão com a Flor do Juruá. Nesse caso, a minha Leoa.', media: [107, 108, 127, 14], quote: ['Mas as que tiramos na cabine ficaram lindonas 🥰❤️', 'Douglas, em 13/10'] },
    { date: '16/10', title: 'Partilhar a vida', text: 'Eu disse que queria partilhar os dias bons e estar ao teu lado nos difíceis. A tua resposta merecia um lugar nosso.', media: [], quote: ['E também quero partilhar a vida com você! ❤️🥰', 'Tiane, em 16/10'] },
    { date: '23–25/10', title: 'A saga do sofá-cama', text: `O elevador resolveu dar trabalho. Não há elevador que me impeça de te ver ou te ajudar. Não existe escada que eu não suba pra te encontrar.

Nesse mesmo fim de semana coube hambúrguer no iFood pra fechar a noite com chave de gordice, foto aleatória dos nossos pés quando estávamos deitados na cama, o lugarzinho onde tanto gostamos de roncar, e mais um pouco da nossa bagunça bem arrumada.`, media: [66, 67, 15, 74] },
  ] },
  { id: 'novembro', name: 'Novembro', title: 'Mais lugar pra gente', moments: [
    { date: '01–02/11', title: 'Da Igreja do Carmo ao reflexo na colher', text: `Essa foto juntos no Carmo guarda o quanto a gente está caminhando lado a lado, seja onde for. Acho que escolhemos um belo caminho, aquele em que nos aproximamos mais de Deus, por mim, por ti, por nós. Isso me faz sentir ainda mais que fiz a escolha certa.

Teve carinho na careca registrado em boomerang e uma colher que virou espelho no almoço. E um post que tive que remover pra você não me matar, kkkkk.`, media: [53, 36, 75, 21] },
    { date: '04–06/11', title: 'Bosque, família e Caravela', text: `O passeio no Bosque foi também o dia em que conheci tua família. Foi um dos momentos mais marcantes de toda a nossa história. Conhecer e estar perto de quem mais te quer bem, e ter esse espaço na tua vida, é uma dádiva pra mim. Não há nada mais precioso que família. Saber que aos poucos posso estar junto de vocês e também ir me tornando tua família me faz feliz como nunca.

Depois veio jantar juntos, passeio no Taquaral, com direito à Caravela e uma vista que merecia mais de uma foto.`, media: [93, 94, 95, 54, 56, 59] },
    { date: '13–17/11', title: 'Dois meses, um retiro e fotos reveladas', text: 'Comemoramos dois meses, fomos ao encontro de casais no Carmo e eu espalhei fotos reveladas na tua cama. O nosso dia 13 foi parar num chaveiro e nossas fotos começavam a ganhar molduras.', media: [60, 122, 124, 101, 104, 64, 114, 116] },
    { date: '21/11', title: 'A melhor feira sem feirantes', text: 'As barracas estavam vazias. Naturalmente, a gente decidiu fazer uma análise completa de tudo que não tinha lá.', media: [65, 130, 132] },
    { date: '28–30/11', title: 'Orquestra, comida oriental e o fiscal da estante', text: `Na noite da Orquestra Sinfônica de Campinas e do evento oriental aleatório, teve selfie e baozi pra comer. E ficou gravado um dos meus momentos preferidos. A orquestra tocando “Só Love” e a gente virando a câmera pra cantar junto.

Depois teve estante pra montar, Romeu pra fiscalizar e um belo cumprimento na esteira.`, media: [150, 46, 44, 49, 63, 68] },
  ] },
  { id: 'dezembro', name: 'Dezembro', title: 'O nosso terceiro dia 13', moments: [
    { date: '07–08/12', title: 'Um panetone e uma caminhada', text: `Era pra ser uma caminhada pra queimar gordura. Acabou sendo uma aventura em busca das melhores gostosuras daquela divina loja da Bauducco. Na manhã seguinte, dividimos um panetone inteiro.

A caminhada no Taquaral veio depois, naturalmente, como tentativa de compensar a “falsa caminhada” do dia anterior.`, media: [135, 97, 134] },
    { date: '10/12', title: 'Uma música às duas da manhã', text: 'Na madrugada em que voltamos a falar do começo, também voltaram o cuscuz, as alianças e a saudade que aparece mesmo quando a gente acabou de se ver.', media: [], quote: ['Tô aqui ouvindo Último romance e só consigo pensar no quanto eu te amo e o quanto sou feliz de ter vc na minha vida', 'Douglas, em 10/12'] },
  ] },
] satisfies { id: string; name: string; title: string; moments: Moment[] }[]

export const highlights: Moment[] = [
  { date: '10/10–25/11', title: 'As nossas alianças', text: 'Da escolha de outubro à foto com o solitário, tem um detalhe que se repete. Eu sempre dou um jeito de achar tua mão.', media: [31, 29, 26, 25, 34, 35, 27], quote: ['Sou apaixonada nas nossas alianças ❤️\nAs mais lindas 🥰🥰', 'Tiane, em 10/12'] },
  { date: '22/11', title: 'Era pra mostrar as alianças…', text: 'A gente tentou gravar duas vezes. Ainda bem que os beijinhos também ficaram gravados.', media: [32, 33, 62, 61] },
]

export const extras: Moment[] = [
  { date: 'Nossas figurinhas', title: 'Flor, Ursão e Leoa', text: 'Jeitos de chamar, de abraçar e de mandar um beijinho quando a gente está longe.', media: [7, 8, 9, 10, 11, 2, 4] },
  { date: 'Mais um pouquinho', title: 'As pequenas provas', text: 'Mais fotos de mãos dadas e dos dias bons de guardar.', media: [78, 80, 81, 82, 83, 84, 86, 103, 106, 17, 69] },
]
