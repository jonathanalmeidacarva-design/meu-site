export type Dorama = {
  title: string
  poster: string
  rating: number
  country: string
  genre: string
}

export const doramas: Dorama[] = [
  {
    title: 'Seoul After Midnight',
    poster: '/posters/poster-1.png',
    rating: 9.4,
    country: 'Korea',
    genre: 'Romance',
  },
  {
    title: 'Empire of Petals',
    poster: '/posters/poster-2.png',
    rating: 9.1,
    country: 'China',
    genre: 'Fantasy',
  },
  {
    title: 'The Silent Hour',
    poster: '/posters/poster-3.png',
    rating: 8.9,
    country: 'Korea',
    genre: 'Thriller',
  },
  {
    title: 'Sakura Days',
    poster: '/posters/poster-4.png',
    rating: 9.2,
    country: 'Japan',
    genre: 'Slice of Life',
  },
  {
    title: 'Lantern Hearts',
    poster: '/posters/poster-5.png',
    rating: 9.0,
    country: 'Thailand',
    genre: 'Romance',
  },
  {
    title: 'Neon Justice',
    poster: '/posters/poster-6.png',
    rating: 8.8,
    country: 'Korea',
    genre: 'Action',
  },
  {
    title: 'Blades of Autumn',
    poster: '/posters/poster-7.png',
    rating: 9.3,
    country: 'China',
    genre: 'Wuxia',
  },
  {
    title: 'Heartbeat Ward',
    poster: '/posters/poster-8.png',
    rating: 9.1,
    country: 'Korea',
    genre: 'Medical',
  },
]

export type Testimonial = {
  name: string
  role: string
  avatar: string
  quote: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Mariana Alves',
    role: 'K-drama superfan',
    avatar: '/avatars/avatar-1.png',
    quote:
      'Finalmente uma plataforma com TUDO. Assisto no metrô, no sofá, na TV. A qualidade em 4K é absurda e nunca trava.',
  },
  {
    name: 'Lucas Ferreira',
    role: 'Assinante Premium',
    avatar: '/avatars/avatar-2.png',
    quote:
      'Sem anúncios, lançamentos toda semana e legendas perfeitas. Vale cada centavo do acesso vitalício.',
  },
  {
    name: 'Beatriz Costa',
    role: 'Maratonista de doramas',
    avatar: '/avatars/avatar-3.png',
    quote:
      'A maior biblioteca que já vi. Encontro doramas coreanos, chineses, japoneses e tailandeses no mesmo lugar.',
  },
  {
    name: 'Rafael Tanaka',
    role: 'Assinante desde 2023',
    avatar: '/avatars/avatar-4.png',
    quote:
      'Interface linda, rápida e intuitiva. Funciona igual bem no celular e na smart TV. Recomendo demais.',
  },
]

export type Faq = {
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    question: 'O que está incluído no acesso vitalício?',
    answer:
      'Você recebe acesso ilimitado a toda a biblioteca de mais de 1.500 doramas em Full HD e 4K, sem anúncios, com novos lançamentos adicionados toda semana — para sempre, com um único pagamento.',
  },
  {
    question: 'Em quais dispositivos posso assistir?',
    answer:
      'Em qualquer lugar: smartphone, tablet, notebook, computador e smart TV. Comece em um dispositivo e continue exatamente de onde parou em outro.',
  },
  {
    question: 'Os doramas têm legendas em português?',
    answer:
      'Sim. Todo o catálogo conta com legendas profissionais em português, além de opções em inglês e espanhol na maioria dos títulos.',
  },
  {
    question: 'Com que frequência chegam novos títulos?',
    answer:
      'Adicionamos novos doramas e episódios toda semana, cobrindo os maiores lançamentos da Coreia, China, Japão e Tailândia.',
  },
  {
    question: 'Posso cancelar quando quiser?',
    answer:
      'O plano Standard é mensal e pode ser cancelado a qualquer momento. Já o plano Premium é um pagamento único com acesso vitalício — sem mensalidades.',
  },
]
