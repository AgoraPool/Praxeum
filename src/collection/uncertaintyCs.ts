import type { Work } from './types.ts'

export const uncertaintyCs: Work[] = [
  {
    id: 'cz-mosna-probability',
    title: 'Vývoj a interpretace pojmu pravděpodobnost',
    author: 'František Mošna',
    year: '2024',
    kind: 'paper',
    lang: 'cs',
    publisher: 'Teorie vědy / Theory of Science 46(1), 61–87',
    url: 'https://teorievedy.flu.cas.cz/index.php/tv/article/download/613/620',
    access: 'pdf',
    notes: ['uncertainty', 'math-models'],
    en: 'Sections 7 and 8 contrast a degree of belief expressed through coherent bets with a frequency in a sequence of trials. Try both readings of a forecast that a candidate has a 70% chance of winning. Coherence alone cannot tell us how often the forecaster gets such calls right.',
    cs: 'V oddílech 7 a 8 Mošna porovnává míru přesvědčení vyjádřenou soustavou vzájemně slučitelných sázek s četností jevu v řadě pokusů. Zkuste oběma způsoby vyložit předpověď, že kandidát má 70% šanci vyhrát. Z pouhé bezrozpornosti sázek se nedozvíme, jak často takové předpovědi vycházejí.',
  },
  {
    id: 'cz-seknicka-risk',
    title: 'Nejistota, riziko a morální hazard v podnikání a současná globální finanční krize',
    author: 'Pavel Seknička',
    year: '2009',
    kind: 'paper',
    lang: 'cs',
    publisher: 'Acta Universitatis Carolinae – Iuridica 55(3), 15–24',
    url: 'https://karolinum.cz/data/clanek/13727/Iurid_55_3_0015.pdf',
    access: 'pdf',
    notes: ['uncertainty', 'profits'],
    en: 'On page 16 Seknička uses insurance to explain Knight’s distinction between measurable risk and uncertainty in a unique situation. An insurer can pool similar claims and still be surprised when the pattern changes. That limits the use of past frequencies but leaves open whether a personal estimate is useful.',
    cs: 'Na s. 16 vysvětluje Seknička na příkladu pojištění, jak Knight rozlišuje měřitelné riziko a nejistotu v jedinečné situaci. Pojišťovna může sdružit podobná rizika, a přesto ji překvapí změna ve výskytu škod. Minulé četnosti tak mají omezenou vypovídací hodnotu, ale otázka užitečnosti osobního odhadu zůstává otevřená.',
  },
]
