export interface ArticleSection {
  id: string;
  title: string;
  content: string;
  image?: string;
  accent?: string;
}

export interface Article {
  id: string;
  title: string;
  author: string;
  date: string;
  sections: ArticleSection[];
}

export const articles: Article[] = [
  {
    id: "ogrenci-sofrasi",
    title: "Öğrenci Sofrası: Ucuz, Doyurucu ve Mecburi Tarifler",
    author: "Sena Öztürk",
    date: "23.01.2026",
    sections: [
      {
        id: "intro",
        title: "Bir Tabak Hayatta Kalma Mücadelesi",
        content: "Üniversite yılları; özgürlük, hayaller ve gelecek planları kadar, çoğu öğrenci için mutfakta verilen sessiz bir mücadele anlamına da geliyor. Artan kira fiyatları, ulaşım giderleri, kitap masrafları ve temel ihtiyaçlar derken, yemek artık keyif değil, hayatta kalma meselesi hâline gelmiş durumda.",
        image: "https://i0.wp.com/gastrolog5.wordpress.com/wp-content/uploads/2026/01/gemini_generated_image_2y847u2y847u2y84.png",
        accent: "#3b2b27"
      },
      {
        id: "inflation",
        title: "Enflasyon Tencerede Kaynıyor",
        content: "Eskiden haftalık planlarla yapılan alışverişler, yerini günlük ve minimum alışverişe bırakmış durumda. Öğrenciler artık “canım ne istiyor?” sorusunu değil, “hangisi daha ucuz?” sorusunu soruyor.",
        image: "https://gastrolog5.wordpress.com/wp-content/uploads/2026/01/gemini_generated_image_b9w4rb9w4rb9w4rb.png",
        accent: "#5A5A40"
      },
      {
        id: "makarna",
        title: "Makarnanın 40 Hali",
        content: "Öğrenci mutfağının tartışmasız yıldızı: makarna. Ucuz, hızlı ve doyurucu. Ancak mesele sadece makarna yapmak değil; onu her gün farklıymış gibi gösterebilmek. Salçalı, yoğurtlu, ketçaplı veya 'evde ne varsa' makarnası.",
        image: "https://gastrolog5.wordpress.com/wp-content/uploads/2026/01/gemini_generated_image_p2jgkbp2jgkbp2jg.png",
        accent: "#FF6321"
      },
      {
        id: "yumurta",
        title: "Yumurta: Protein Değil, Kurtarıcı",
        content: "Yumurta, öğrenciler için besin değerinden çok stratejik öneme sahip. Tek başına yenebilir, makarnaya eklenebilir, ekmekle doyurucu hâle getirilebilir. 'Yumurtam varsa aç kalmam' cümlesi bir öğrenci mottosudur.",
        image: "https://gastrolog5.wordpress.com/wp-content/uploads/2026/01/gemini_generated_image_b9w4rb9w4rb9w4rb.png",
        accent: "#fcb900"
      },
      {
        id: "patates",
        title: "Patates: Fakir Mutfağının Jokeri",
        content: "Patates, hem ucuz hem çok yönlü. Kızartmasıyla, haşlamasıyla, yumurtayla birleşimiyle öğrenci sofralarının gizli kahramanı. Patatesli makarna bile (evet, oluyor) bir kurtarıcıdır.",
        image: "https://gastrolog5.wordpress.com/wp-content/uploads/2026/01/gemini_generated_image_p2jgkbp2jgkbp2jg.png",
        accent: "#7bdcb5"
      },
      {
        id: "psychology",
        title: "Yemek Değil, Psikoloji Meselesi",
        content: "Öğrenci sofrası yalnızca fiziksel açlığı değil, psikolojik yükü de taşıyor. Sürekli hesap yapmak, markette fiyat karşılaştırmak, dışarıda yemek yiyememek öğrencilerin ruh hâlini doğrudan etkiliyor.",
        image: "https://gastrolog5.wordpress.com/wp-content/uploads/2026/01/gemini_generated_image_g9gppng9gppng9gp.png",
        accent: "#1a1a1a"
      }
    ]
  },
  {
    id: "glutensiz-yasam",
    title: "Türkiye’de Glütensiz Yaşamak: Çölyaklıların Sofraya Ulaşma Mücadelesi",
    author: "Sena Öztürk",
    date: "23.01.2026",
    sections: [
      {
        id: "intro-gluten",
        title: "Görünmeyen Büyük Kitle",
        content: "Türkiye’de her 100 kişiden 1’i çölyak hastası. Bu oran, yaklaşık 800 bin – 1 milyon kişi anlamına geliyor. Ancak tanı alan hasta sayısı bunun çok altında.",
        image: "https://i0.wp.com/gastrolog5.wordpress.com/wp-content/uploads/2026/01/gemini_generated_image_htzlfchtzlfchtzl.png",
        accent: "#3b2b27"
      },
      {
        id: "access",
        title: "Sofraya Giden Yol: Erişim Sorunu",
        content: "Glütensiz bir ekmek, normal ekmeğin 5-6 katı fiyatına satılabiliyor. Bu durum, özellikle dar gelirli çölyaklılar için beslenmeyi ciddi bir ekonomik yük haline getiriyor.",
        image: "https://gastrolog5.wordpress.com/wp-content/uploads/2026/01/gemini_generated_image_joefugjoefugjoef.png",
        accent: "#FF4444"
      },
      {
        id: "social",
        title: "Dışarıda Yemek: Bir Lüks",
        content: "Türkiye’de çok az restoran gerçekten “glütensiz” hizmet sunuyor. Çoğu işletme, çapraz bulaşma riskini yeterince önemsemiyor. Bu nedenle birçok çölyaklı, sosyal hayattan geri çekilmek zorunda kalıyor.",
        image: "https://gastrolog5.wordpress.com/wp-content/uploads/2026/01/gemini_generated_image_38z56738z56738z5.png",
        accent: "#5865f2"
      },
      {
        id: "awareness",
        title: "Toplumsal Bilinç: En Büyük Eksik",
        content: "Türkiye’de çölyak hastalığı hâlâ yeterince bilinmiyor. “Bir şey olmaz”, “Bir lokmadan ne çıkar” gibi cümleler, çölyaklıların en sık duyduğu ifadeler arasında. Oysa çölyak, yaşam boyu süren bir hastalık.",
        image: "https://gastrolog5.wordpress.com/wp-content/uploads/2026/01/gemini_generated_image_htzlfchtzlfchtzl.png",
        accent: "#00d084"
      }
    ]
  },
  {
    id: "annem-mi-daha-iyi",
    title: "Aynı Yemeği Annem mi Daha İyi Yapıyor, Yoksa Hafızam mı Öyle Söylüyor?",
    author: "Sena Öztürk",
    date: "24.01.2026",
    sections: [
      {
        id: "memory",
        title: "Yemek ve Duygusal Bellek",
        content: "Annenin mutfakta tencere karıştırırken çıkardığı ses, pencereden giren gün ışığı, masaya konan ekmek… Tüm bu detaylar beynimizde tek bir “lezzet” algısı olarak kodlanıyor.",
        image: "https://i0.wp.com/gastrolog5.wordpress.com/wp-content/uploads/2026/01/gemini_generated_image_vvxyi1vvxyi1vvxy.png",
        accent: "#5A5A40"
      },
      {
        id: "nostalgia",
        title: "Hafızanın Oyunları",
        content: "Psikologlar bu durumu “nostaljik filtre” olarak tanımlar. Geçmiş anılar, çoğu zaman bugünden daha sıcak, daha masum ve daha lezzetli hatırlanır.",
        image: "https://gastrolog5.wordpress.com/wp-content/uploads/2026/01/gemini_generated_image_9u978y9u978y9u97.png",
        accent: "#F27D26"
      }
    ]
  }
];
