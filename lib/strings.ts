// lib/strings.ts
// Tüm kullanıcıya gösterilen Türkçe metinler burada merkezi olarak tutulur.
// İleride İngilizce sürüm eklemek gerekirse bu dosya genişletilebilir.

export const strings = {
  nav: {
    home: 'Ana Sayfa',
    portfolio: 'Portfolyo',
    events: 'Etkinlikler',
    contact: 'İletişim',
    openMenu: 'Menüyü Aç',
    closeMenu: 'Menüyü Kapat',
  },

  theme: {
    toggleLight: 'Aydınlık Moda Geç',
    toggleDark: 'Karanlık Moda Geç',
  },

  hero: {
    actress: 'Oyuncu',
    scrollDown: 'Keşfet',
  },

  showreel: {
    title: 'Gösteri Filmi',
    subtitle: 'Karakter, duygu ve sanat',
    watchReel: 'Gösteri Filmini İzle',
  },

  about: {
    title: 'Hakkında',
    sectionLabel: 'Biyografi',
    readLess: 'Daha Az Göster',
    readMore: 'Devamını Oku',
  },

  selectedWork: {
    title: 'Seçilmiş Çalışmalar',
    subtitle: 'Sinema, televizyon ve sahnede',
    viewAll: 'Tüm Portfolyoyu Gör',
    categories: {
      sinema: 'Sinema',
      dizi: 'Dizi',
      tiyatro: 'Tiyatro',
      editorial: 'Editöryel',
    },
  },

  upcomingEvents: {
    title: 'Yaklaşan Etkinlikler',
    subtitle: 'Sahnede ve perdede',
    viewAll: 'Tüm Etkinlikleri Gör',
    noEvents: 'Yaklaşan etkinlik bulunmamaktadır.',
    ticketLink: 'Bilet & Bilgi',
  },

  newsletter: {
    title: 'Bülten Aboneliği',
    subtitle: 'Yeni projeler, etkinlikler ve sahne arkası haberleri doğrudan posta kutunuza gelsin.',
    placeholder: 'E-posta adresiniz',
    subscribe: 'Abone Ol',
    success: 'Teşekkürler! Bültenimize başarıyla abone oldunuz.',
    error: 'Bir hata oluştu. Lütfen tekrar deneyin.',
    privacy: 'Gizliliğinize saygı duyuyoruz. İstediğiniz zaman aboneliğinizi iptal edebilirsiniz.',
  },

  contact: {
    title: 'İletişim',
    subtitle: 'Proje teklifleri, basın ve iş birlikleri için',
    agent: 'Ajans & Yönetim',
    directContact: 'Doğrudan İletişim',
    namePlaceholder: 'Adınız Soyadınız',
    emailPlaceholder: 'E-posta adresiniz',
    messagePlaceholder: 'Mesajınız...',
    send: 'Mesaj Gönder',
    sending: 'Gönderiliyor...',
    successMessage: 'Mesajınız alındı. En kısa sürede dönüş yapılacaktır.',
    errorMessage: 'Mesaj gönderilemedi. Lütfen tekrar deneyin.',
    socialFollow: 'Sosyal Medyada Takip Edin',
  },

  portfolio: {
    title: 'Portfolyo',
    subtitle: 'Tüm çalışmalar',
    filterAll: 'Tümü',
    filterSinema: 'Sinema',
    filterDizi: 'Dizi',
    filterTiyatro: 'Tiyatro',
    filterEditorial: 'Editöryel',
    role: 'Rol',
    year: 'Yıl',
    watchVideo: 'Videoyu İzle',
    viewPhoto: 'Fotoğrafı Gör',
    close: 'Kapat',
    prev: 'Önceki',
    next: 'Sonraki',
    noItems: 'Bu kategoride içerik bulunmamaktadır.',
  },

  events: {
    title: 'Etkinlikler',
    subtitle: 'Sahnede ve perdede buluşmalar',
    tabUpcoming: 'Yaklaşan',
    tabPast: 'Geçmiş',
    noUpcoming: 'Yaklaşan etkinlik bulunmamaktadır.',
    noPast: 'Geçmiş etkinlik bulunmamaktadır.',
    ticketLink: 'Bilet & Detay',
    location: 'Konum',
  },

  footer: {
    rights: 'Tüm hakları saklıdır.',
    backToTop: 'Yukarı Çık',
    madeWith: 'ile yapıldı',
  },

  aria: {
    mainNav: 'Ana navigasyon',
    socialLinks: 'Sosyal medya bağlantıları',
    lightbox: 'Medya görüntüleyici',
    closeDialog: 'Dialogu kapat',
    prevItem: 'Önceki öğe',
    nextItem: 'Sonraki öğe',
  },
} as const

export type Strings = typeof strings
