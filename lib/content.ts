// lib/content.ts
// Tüm site içeriği buradan yönetilir.
// Phase 2'de veritabanı / CMS entegrasyonu eklendiğinde
// bu dosyadan API çağrısına geçiş kolayca yapılabilir.

// ─── Types ───────────────────────────────────────────────────────

export interface SocialLinks {
  instagram?: string
  twitter?: string
  imdb?: string
  youtube?: string
}

export interface AgentInfo {
  name: string
  company: string
  email: string
  phone: string
}

export interface HeroMedia {
  type: 'image' | 'video'
  src: string
  poster?: string
  alt?: string
}

export interface SiteConfig {
  name: string
  tagline: string
  heroMedia: HeroMedia
  social: SocialLinks
  contact: {
    email: string
    phone?: string
  }
  agent: AgentInfo
  showreelUrl: string
}

export type PortfolioCategory = 'sinema' | 'dizi' | 'tiyatro' | 'editorial'
export type MediaType = 'photo' | 'video'

export interface PortfolioItem {
  id: string
  title: string
  year: number
  role: string
  category: PortfolioCategory
  type: MediaType
  media: string
  thumbnail: string
  caption: string
  featured?: boolean
  videoEmbedUrl?: string
}

export interface Event {
  id: string
  title: string
  date: string
  location: string
  description: string
  link?: string
}

export interface PressItem {
  id: string
  outlet: string
  title: string
  date: string
  url: string
  excerpt: string
}

// ─── Site Config ─────────────────────────────────────────────────

export const siteConfig: SiteConfig = {
  name: 'Begüm Atak',
  tagline: 'Her rolde yeni bir hayat',
  heroMedia: {
    type: 'image',
    src: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=80',
    alt: 'Begüm Atak — Oyuncu',
    poster: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=80',
  },
  social: {
    instagram: 'https://instagram.com',
    twitter: 'https://x.com',
    imdb: 'https://imdb.com',
    youtube: 'https://youtube.com',
  },
  contact: {
    email: 'iletisim@begumatak.com',
    phone: '+90 212 555 0100',
  },
  agent: {
    name: 'Selin Arslan',
    company: 'Atak Sanat Yönetim',
    email: 'ajans@ataksan.com',
    phone: '+90 212 555 0199',
  },
  showreelUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0&rel=0&modestbranding=1',
}

// ─── Biography ───────────────────────────────────────────────────

export const bio = `Begüm Atak, 1992 yılında İstanbul'da dünyaya geldi. Çocukluk yıllarından itibaren sahne sanatlarına derin bir ilgi duyan Atak, Mimar Sinan Güzel Sanatlar Üniversitesi Devlet Konservatuarı Tiyatro Bölümü'nden onur derecesiyle mezun oldu.

Mezuniyetinin ardından İstanbul Devlet Tiyatrosu'nda kariyerine adım atan sanatçı, kısa sürede kendine özgü yorumlama biçimi ve disiplinli çalışma anlayışıyla dikkat çekti. Chekhov'dan Ibsen'e, Bertolt Brecht'ten çağdaş Türk oyunlarına uzanan geniş bir repertuarı başarıyla canlandırdı.

Sinema kariyerinde "Aşkın Rengi" (2016) filmiyle Antalya Altın Portakal Film Festivali'nden En İyi Kadın Oyuncu ödülüne layık görülen Atak, ardından gelen "Yalnız Yürüyüş" (2019) projesiyle uluslararası arenada da yankı uyandırdı. Film, Tribeca Film Festivali'nin özel gösteriminde yer aldı.

Televizyon dünyasında "Gece Yarısı" ve "Kırık Kalpler" gibi başarılı dizi projeleriyle milyonlarca izleyiciyle buluşan Atak, her karakterine getirdiği özgünlük ve derinlikle seyircinin kalbinde özel bir yer edindi. Yaratıcı bakış açısı, sanatsal bütünlüğü ve sahneye getirdiği enerji ile hem eleştirmenlerden hem de izleyicilerden tam not aldı.`

// Portrait photo — displayed in the About / Biography section
export const bioPortraitUrl =
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=640&q=85'

// ─── Portfolio Items ──────────────────────────────────────────────

export const portfolioItems: PortfolioItem[] = [
  {
    id: 'askin-rengi-2016',
    title: 'Aşkın Rengi',
    year: 2016,
    role: 'Elif',
    category: 'sinema',
    type: 'photo',
    media: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80',
    caption: 'Altın Portakal En İyi Kadın Oyuncu Ödülü. Yönetmen: Mert Aygün.',
    featured: true,
  },
  {
    id: 'yalniz-yuruyus-2019',
    title: 'Yalnız Yürüyüş',
    year: 2019,
    role: 'Dr. Naz Erdoğan',
    category: 'sinema',
    type: 'photo',
    media: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=1200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=600&q=80',
    caption: 'Tribeca Film Festivali özel gösterimi. Yönetmen: Ayşe Kılıç.',
    featured: true,
  },
  {
    id: 'son-dans-2023',
    title: 'Son Dans',
    year: 2023,
    role: 'Lale',
    category: 'sinema',
    type: 'video',
    media: 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=1200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=600&q=80',
    caption: '2023 Altın Kelebek adayı. Yönetmen: Can Öztürk.',
    videoEmbedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0',
    featured: false,
  },
  {
    id: 'gece-yarisi-2020',
    title: 'Gece Yarısı',
    year: 2020,
    role: 'Ayşe Karahan',
    category: 'dizi',
    type: 'photo',
    media: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=1200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&q=80',
    caption: 'TRT 1, 2 sezon. 34 bölüm. Yönetmen: Serdar Kılıç.',
    featured: false,
  },
  {
    id: 'kirik-kalpler-2022',
    title: 'Kırık Kalpler',
    year: 2022,
    role: 'Sedef Yılmaz',
    category: 'dizi',
    type: 'photo',
    media: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=1200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&q=80',
    caption: 'Show TV, başrol. 3. sezon devam ediyor.',
    featured: true,
  },
  {
    id: 'vanya-dayi-2018',
    title: 'Vanya Dayı',
    year: 2018,
    role: 'Yeliena',
    category: 'tiyatro',
    type: 'photo',
    media: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=1200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=600&q=80',
    caption: 'Chekhov. İstanbul Devlet Tiyatrosu, Oda Tiyatrosu.',
    featured: false,
  },
  {
    id: 'uc-kizkardes-2021',
    title: 'Üç Kızkardeş',
    year: 2021,
    role: 'Maşa',
    category: 'tiyatro',
    type: 'photo',
    media: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&q=80',
    caption: 'Chekhov. Ankara Devlet Tiyatrosu / İstanbul turnesi.',
    featured: false,
  },
  {
    id: 'vogue-editorial-2022',
    title: 'Vogue Türkiye',
    year: 2022,
    role: 'Kapak Hikayesi',
    category: 'editorial',
    type: 'photo',
    media: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80',
    caption: 'Vogue Türkiye Mart 2022 kapağı. Fotoğraf: Zeynep Öz.',
    featured: true,
  },
  {
    id: 'harpers-editorial-2024',
    title: "Harper's Bazaar",
    year: 2024,
    role: 'Güz Koleksiyonu',
    category: 'editorial',
    type: 'photo',
    media: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
    caption: "Harper's Bazaar Türkiye Ekim 2024. Fotoğraf: Mert Alas.",
    featured: false,
  },
]

// ─── Events ──────────────────────────────────────────────────────

export const events: Event[] = [
  {
    id: 'hamlet-2026-06',
    title: 'Hamlet — Ophelia',
    date: '2026-06-20T20:00:00',
    location: 'İstanbul Devlet Tiyatrosu, Büyük Sahne',
    description:
      "Shakespeare'in ölümsüz eseri yeni bir yorumla sahnede. Begüm Atak, Ophelia rolüyle bu sezon izleyicileriyle buluşuyor.",
    link: 'https://biletix.com',
  },
  {
    id: 'istanbul-film-fest-2026',
    title: 'İstanbul Film Festivali — Panel Konuşmacısı',
    date: '2026-07-01T14:00:00',
    location: 'Türk Sinema Merkezi, Beyoğlu',
    description:
      '"Bağımsız Türk Sinemasında Kadın Sesi" başlıklı panelde konuşmacı olarak yer alacak.',
  },
  {
    id: 'kirik-kalpler-s3-2026',
    title: 'Kırık Kalpler 3. Sezon Galası',
    date: '2026-07-15T19:30:00',
    location: 'Zorlu PSM, İstanbul',
    description: '3. sezonun açılışı için basın ve davetlilerle özel gala gecesi.',
  },
  {
    id: 'son-dans-gala-2026',
    title: '"Son Dans" Film Galası',
    date: '2026-03-10T19:00:00',
    location: 'Cinemaximum City Nişantaşı',
    description: 'Başrolünü üstlendiği "Son Dans" filminin Türkiye galası.',
  },
  {
    id: 'acev-gala-2026',
    title: 'AÇEV Yılın Kadınları Gecesi',
    date: '2026-02-20T19:30:00',
    location: 'Çırağan Sarayı, İstanbul',
    description: 'Anne Çocuk Eğitim Vakfı destekçisi sıfatıyla etkinlikte yer aldı.',
  },
  {
    id: 'golden-orange-2025',
    title: 'Antalya Altın Portakal Film Festivali',
    date: '2025-10-12T18:00:00',
    location: 'Antalya Kültür Merkezi',
    description: '"Son Dans" filmiyle En İyi Kadın Oyuncu kategorisinde aday gösterildi.',
  },
]

// ─── Press ───────────────────────────────────────────────────────

export const pressItems: PressItem[] = [
  {
    id: 'vogue-2025',
    outlet: 'Vogue Türkiye',
    title: 'Sahnede Yeni Bir Rüzgar: Begüm Atak ile Röportaj',
    date: '2025-09-01',
    url: 'https://vogue.com.tr',
    excerpt:
      '"Oyunculuk benim için bir keşif yolculuğu. Her karakter bana kendim hakkında yeni şeyler öğretiyor."',
  },
  {
    id: 'milliyet-2023',
    outlet: 'Milliyet Sanat',
    title: "Kırık Kalpler'in Parlayan Yıldızı",
    date: '2023-11-15',
    url: 'https://milliyet.com.tr',
    excerpt:
      "Dizinin en güçlü halkası tartışmasız Begüm Atak'ın Sedef yorumu. İzleyiciyi ekrana kilitleyen bir performans.",
  },
  {
    id: 'cumhuriyet-2022',
    outlet: 'Cumhuriyet',
    title: 'Tiyatro ve Sinema Arasında Köprü Kuran Sanatçı',
    date: '2022-03-08',
    url: 'https://cumhuriyet.com.tr',
    excerpt:
      'Begüm Atak, sahne pratiğini sinemaya taşıyan ender oyunculardan biri olarak dikkat çekiyor.',
  },
]
