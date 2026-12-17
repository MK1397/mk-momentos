export const profile = {
  name: 'Manya Kalra',
  initials: 'MK',
  brand: 'MK Momentos',
  tagline: 'Where molecules meet midnights.',
  signoff: 'Built with logic. Inspired by wonder. Powered by curiosity.',
  primaryEmail: 'Manyakalra1306@gmail.com',
  academicEmail: 'Manya.17055@stu.upes.ac.in',
  github: 'https://github.com/MK1397',
  spotify: 'https://open.spotify.com/user/tqksnfsnhwj8w5biega4y6okn?si=1af5ebe0dea24944',
  playlist: 'https://open.spotify.com/playlist/6wWlf9IqY4NdSs3canMZ0Z?si=e40eca96b5f349eb',
}

export const sections = [
  { id: 'beginning', title: 'The Beginning', universe: 'Professional', eyebrow: 'A little about me' },
  { id: 'about', title: 'Behind the Initials', universe: 'Professional', eyebrow: 'About' },
  { id: 'research', title: 'The Research Archive', universe: 'Professional', eyebrow: 'Research' },
  { id: 'projects', title: 'The Digital Workshop', universe: 'Professional', eyebrow: 'Projects' },
  { id: 'skills', title: 'Technical Skills', universe: 'Professional', eyebrow: 'Toolkit' },
  { id: 'resume', title: 'The Professional Archive', universe: 'Professional', eyebrow: 'Résumé' },
  { id: 'contact', title: "Let's Connect", universe: 'Professional', eyebrow: 'Contact' },
  { id: 'curious-lab', title: 'The Curious Lab', universe: 'Scientific', eyebrow: 'Scientific universe' },
  { id: 'dna-explorer', title: 'DNA Explorer', universe: 'Scientific', eyebrow: 'Sequence tools' },
  { id: 'protein-explorer', title: 'Protein Explorer', universe: 'Scientific', eyebrow: 'Sequence tools' },
  { id: 'network-playground', title: 'Biological Network Playground', universe: 'Scientific', eyebrow: 'Networks' },
  { id: 'data-playground', title: 'Data Playground', universe: 'Scientific', eyebrow: 'Data' },
  { id: 'coding-grand-prix', title: 'Coding Grand Prix', universe: 'Scientific', eyebrow: 'Practice' },
  { id: 'notebook', title: 'Scientific Notebook', universe: 'Scientific', eyebrow: 'Notebook' },
  { id: 'eras', title: 'My Eras', universe: 'Personal', eyebrow: 'Personal universe' },
  { id: 'pit-wall', title: 'The Pit Wall', universe: 'Personal', eyebrow: 'Motorsport' },
  { id: 'garage', title: 'Under the Hood', universe: 'Personal', eyebrow: 'Dream garage' },
  { id: 'listening-room', title: 'The Listening Room', universe: 'Personal', eyebrow: 'Music' },
  { id: 'vinyl', title: 'The Vinyl Collection', universe: 'Personal', eyebrow: 'Albums' },
  { id: 'books', title: 'Between the Pages', universe: 'Personal', eyebrow: 'Reading' },
  { id: 'poetry', title: 'Ink & Echoes', universe: 'Personal', eyebrow: 'Original poetry' },
  { id: 'words', title: 'Words I Carry', universe: 'Personal', eyebrow: 'Quote archive' },
  { id: 'greenhouse', title: 'The Greenhouse', universe: 'Personal', eyebrow: 'Botanical notes' },
  { id: 'observatory', title: 'The Midnight Observatory', universe: 'Personal', eyebrow: 'Constellations' },
  { id: 'atlas', title: 'The Atlas', universe: 'Personal', eyebrow: 'Future destinations' },
  { id: 'postcards', title: 'Postcards from the Future', universe: 'Personal', eyebrow: 'Travel dreams' },
  { id: 'bucket-list', title: 'The Bucket List', universe: 'Personal', eyebrow: 'Someday' },
  { id: 'midnight-thoughts', title: 'Midnight Thoughts', universe: 'Personal', eyebrow: 'Notes' },
  { id: 'journal', title: 'The Momentos Journal', universe: 'Personal', eyebrow: 'Journal' },
  { id: 'momentos-jar', title: 'Momentos Jar', universe: 'Personal', eyebrow: 'Small joys' },
  { id: 'currently', title: 'Currently', universe: 'Personal', eyebrow: 'Now' },
] as const

export const motorsport = {
  team: 'Red Bull Racing',
  circuit: 'Interlagos · São Paulo, Brazil',
  drivers: [
    { name: 'Max Verstappen', number: '3', team: 'Red Bull Racing' },
    { name: 'Kimi Antonelli', number: '12', team: 'Mercedes-AMG PETRONAS F1 Team' },
  ],
  dreamGarage: [
    { name: 'Porsche 918 Spyder', finish: 'Black', type: 'Dream car' },
    { name: 'BMW S 1000 RR', finish: 'Black', type: 'Dream motorcycle' },
  ],
  favouriteEra: 'Reputation',
  favouriteBtsMember: 'Jin',
}

export const songs = [
  { title: 'Call It What You Want', artist: 'Taylor Swift' },
  { title: 'Sarà perché ti amo', artist: 'Ricchi e Poveri' },
  { title: 'Into the Sun', artist: 'BTS' },
]

export const albums = [
  { title: 'Reputation', artist: 'Taylor Swift', note: 'A favourite era' },
  { title: 'Plastic Hearts', artist: 'Miley Cyrus', note: 'Favourite album' },
  { title: 'D-DAY', artist: 'Agust D', note: 'Favourite album' },
]

export const books = [
  { title: 'The Villain', author: 'L.J. Shen', note: 'Favourite book' },
  { title: 'Pen Pal', author: 'J.T. Geissinger', note: 'Favourite book' },
  { title: 'Afterlife', author: 'J.T. Geissinger', note: 'Currently reading · recommended' },
]

import { poems, journal } from 'virtual:momentos-content'
export { poems, journal }

export const quoteThemes = [
  { source: 'Zindagi Na Milegi Dobara', thought: 'A reminder to be awake to the life happening right now.', kind: 'Original thematic reflection' },
  { source: 'Taylor Swift', thought: 'Turning change, memory, and reinvention into a language of their own.', kind: 'Original thematic reflection' },
  { source: 'Max Verstappen', thought: 'The quiet discipline of showing up ready when the lights go out.', kind: 'Original thematic reflection' },
  { source: 'Daniel Ricciardo', thought: 'Keeping warmth and humour in the middle of competition.', kind: 'Original thematic reflection' },
  ...['RM', 'Jin', 'Suga', 'J-Hope', 'Jimin', 'V', 'Jungkook'].map((source) => ({ source, thought: 'A personal reflection on growth, creativity, and finding your own pace.', kind: 'Original thematic reflection' })),
]

export const destinations = [
  {
    id: 'greece', name: 'Greece', purpose: 'A future escape into island light, old stone, and the Aegean.', landmarks: ['Acropolis of Athens', 'Santorini caldera', 'Meteora'], coordinates: [23.73, 37.98] as [number, number],
    photo: { src: '/images/destinations/athens-acropolis.jpg', alt: 'The Acropolis of Athens illuminated at night', title: 'Acropolis of Athens at night', photographer: 'Giles Laurent', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', sourceUrl: 'https://commons.wikimedia.org/wiki/File:1029_Acropolis_of_Athens_in_Greece_at_night_Photo_by_Giles_Laurent.jpg' },
  },
  {
    id: 'spain', name: 'Spain', purpose: 'A future study in architecture, art, and late-evening city life.', landmarks: ['Sagrada Família', 'Alhambra', 'Park Güell'], coordinates: [2.17, 41.40] as [number, number],
    photo: { src: '/images/destinations/barcelona-sagrada-familia.jpg', alt: 'The western apse of the Sagrada Família in Barcelona', title: 'Sagrada Família, western apse', photographer: 'Didier Descouens', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Barcelona_-_Exterior_of_the_Apse_of_the_Sagrada_Fam%C3%ADlia_-_Western_exposure.jpg' },
  },
  {
    id: 'south-korea', name: 'South Korea', purpose: 'A future visit for city streets, food, music, and culture.', landmarks: ['Gyeongbokgung Palace', 'N Seoul Tower', 'Gamcheon Culture Village'], coordinates: [126.98, 37.58] as [number, number],
    photo: { src: '/images/destinations/seoul-gyeongbokgung.jpg', alt: 'Gyeongbokgung Palace in Seoul', title: 'Gyeongbokgung Palace', photographer: 'chsyang', license: 'Public Domain Mark', licenseUrl: 'https://creativecommons.org/publicdomain/mark/1.0/', sourceUrl: 'https://commons.wikimedia.org/wiki/File:%EA%B2%BD%EB%B3%B5%EA%B6%81%EF%BC%8F%E6%99%AF%E7%A6%8F%E5%AE%AE_Gyeongbokgung_(53623344423).jpg' },
  },
  {
    id: 'germany', name: 'Germany', purpose: 'The primary postgraduate aspiration: Bioinformatics, and the places around it.', landmarks: ['Brandenburg Gate', 'Cologne Cathedral', 'Neuschwanstein Castle'], coordinates: [13.38, 52.52] as [number, number],
    photo: { src: '/images/destinations/berlin-brandenburg-gate.jpeg', alt: 'The Brandenburg Gate in Berlin', title: 'Brandenburg Gate', photographer: 'Pierre Selim Huard', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Brandenburg_Gate_(131402083).jpeg' },
  },
]

export const interests = [
  { label: 'Formula 1', detail: 'Red Bull Racing · Interlagos, São Paulo' },
  { label: 'Books', detail: 'Romantic suspense · psychological thriller' },
  { label: 'Plants', detail: 'A growing collection of green things' },
  { label: 'Stars', detail: 'A little wonder after midnight' },
]
