export type CardId = 'otekse' | 'vihku' | 'argpuu' | 'studio' | 'portrait' | 'offwork' | 'education' | 'tools' | 'contact'
export type Card = {
  id: CardId
  title: string
  category: string
  x: number
  y: number
  width: number
  height: number
  description: string
  details?: string[]
  image?: string
  gallery?: string[]
  url?: string
  linkLabel?: string
}

export const cards: Card[] = [
  {
    id: 'otekse', title: 'Õtekse', category: 'Veebidisain ja arendus',
    x: -660, y: -330, width: 380, height: 286,
    description: 'Veebileht folk- ja pärimusmuusika ansamblile. Muusika, kontserdid ja ansambli lugu ühes kohas.',
    image: '/work/otekse-poster.webp', gallery: ['/work/otekse-studies.webp'],
    url: 'https://õtekse.ee/et', linkLabel: 'Ava veebileht',
  },
  {
    id: 'vihku', title: 'Vihku', category: 'Veeb ja visuaalne kujundus',
    x: 325, y: -285, width: 330, height: 304,
    description: 'Olen Vihku kaasasutaja. Jagame gümnasistidele tasuta vihikuid, mida rahastavad vihikutes olevad kasulikud reklaamid.',
    details: ['Esimene veebileht valmis 2023. aastal. 2025. aastal ehitasin selle WordPressis uuesti ning vastutasin veebidisaini ja visuaalsete materjalide eest.'],
    image: '/work/vihku-front.webp', gallery: ['/work/vihku-back.webp'],
    url: 'https://www.vihku.ee', linkLabel: 'Ava veebileht',
  },
  {
    id: 'argpuu', title: 'ArgPuu', category: 'Veebirakendus · 2025',
    x: -660, y: 40, width: 330, height: 265,
    description: 'Bakalaureusetööna loodud veebirakendus argumentatsioonipuude koostamiseks. Mõtted ja nendevahelised seosed saavad nähtava struktuuri.',
    details: ['Django, React, TypeScript ja PostgreSQL.'],
    url: 'https://argpuu.ee', linkLabel: 'Ava rakendus',
  },
  {
    id: 'studio', title: 'AugustRoosi', category: 'Disain ja arendus',
    x: 340, y: 85, width: 335, height: 248,
    description: 'Minu ja Arabella disaini- ja arendustiim Tartus. Ehitame veebilehti, rakendusi ja igapäevast tööd lihtsustavaid erilahendusi.',
    url: import.meta.env.MODE === 'prelive' ? 'https://pisuhand.tail92e670.ts.net:8443' : 'https://augustroosi.ee', linkLabel: 'Ava stuudio veebileht',
  },
  {
    id: 'portrait', title: 'Minust', category: 'Arendaja · Tartu',
    x: -235, y: -400, width: 190, height: 225,
    description: 'Olen August Roosi, tarkvaraarendaja Tartust.',
    details: ['Kolm aastat erilahenduste võimaldamist väikeettevõtjatele ning 1,5 aastat kogemust riigi kriitiliste süsteemide arenduses.', 'Informaatika bakalaureus Tartu Ülikoolist. Õpin andmeteaduse ja tehisintellekti magistriõppes.'],
    image: '/photos/portrait.webp',
  },
  {
    id: 'offwork', title: 'Pärast tööd', category: 'Moelava · sport · taimed',
    x: 55, y: -420, width: 210, height: 265,
    description: 'Veebist väljaspool leiab mind moelavalt, judotrennist või taimede keskelt.',
    details: ['Moeetendustel olen kaasa löönud alates 2019. aastast. Mulle meeldib proovida erinevaid rolle ning töötada koos inimestega, kes näevad asju omamoodi.'],
    image: '/photos/fashion.webp', gallery: ['/photos/plants.webp'],
  },
  {
    id: 'education', title: 'Tartu Ülikool', category: 'Haridus',
    x: -605, y: 355, width: 330, height: 170,
    description: 'Andmeteadus ja tehisintellekt, magistriõpe, 2025–2027 (omandamisel).',
    details: ['Informaatika, bakalaureuseõpe, 2022–2025.', 'Tartu Jaan Poska Gümnaasium, reaalsuund ja informaatika, 2018–2021.'],
  },
  {
    id: 'tools', title: 'Tööriistad', category: 'Tehnoloogia',
    x: -235, y: 230, width: 480, height: 142,
    description: 'Kõige mugavamalt tunnen ennast Pythoni, Django ja Reactiga. Valin tehnoloogia selle järgi, mida lahendus vajab.',
    details: ['Python · Django · React · TypeScript · PostgreSQL'],
  },
  {
    id: 'contact', title: 'Kontakt', category: 'Räägime otse',
    x: 95, y: 425, width: 480, height: 155,
    description: 'august@augustroosi.ee',
    details: ['+372 5366 8726'], url: 'mailto:august@augustroosi.ee', linkLabel: 'Saada kiri',
  },
]
