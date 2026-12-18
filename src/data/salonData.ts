export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  details: string;
  highlights: string[];
  durationNote: string;
  image?: string;
  alt?: string;
}

export type GalleryCategory =
  | 'Tümü'
  | 'Ombre'
  | 'Sombre'
  | 'Brushlight'
  | 'Blonde Hair'
  | 'Hair Transformation';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'Tümü'>;
  subtitle: string;
  image: string;
  alt: string;
  isRealSalonWork?: boolean;
}

export interface TestimonialItem {
  id: string;
  author: string;
  quote: string;
  source: string;
  rating: number;
}

export interface SalonReelItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  videoUrl?: string;
}

export const SALON_HERO_VIDEO =
  '/assets/aistudio/WhatsApp_Video_2026-12-18_at_12.16.15_c39c1f7b.mp4';

export const SALON_LOCATION_VIDEO = '/assets/aistudio/Harita_9e28ff30.mp4';

// Sitedeki 11 benzersiz fotoğraf — her biri yalnızca TEK bir alanda kullanılır.
export const SALON_IMAGES = {
  // Gerçek işletme fotoğrafları (/public/assets/aistudio)
  realSignage: '/assets/aistudio/image_326f1596.png', // WhyUsSection
  realExterior: '/assets/aistudio/unnamed__67__f5e1a72c.webp', // ContactSection
  realAshBlondeOmbre: '/assets/aistudio/unnamed__68__2e18dc60.webp', // GallerySection (Ombre)
  realMuratOcakWork: '/assets/aistudio/unnamed__69__ebe420bd.webp', // AboutSection
  realHoneySombre: '/assets/aistudio/unnamed__71__21ebb718.webp', // GallerySection (Sombre)
  // Editoryal stüdyo fotoğrafları (/src/assets/images)
  heroEditorial: '/src/assets/images/hero_luxury_blonde_1797587804920.jpg', // ServicesSection (01. Ombre)
  salonInterior: '/src/assets/images/salon_luxury_interior_1797587804172.jpg', // WhyUsSection
  caramelSombre: '/src/assets/images/hair_caramel_sombre_1797587803327.jpg', // ServicesSection (02. Sombre)
  brushlightGloss: '/src/assets/images/hair_brushlight_gloss_1797587803895.jpg', // GallerySection (Brushlight)
  keratinCare: '/src/assets/images/hair_keratin_care_1797587804129.jpg', // GallerySection (Hair Transformation)
  extensionCut: '/src/assets/images/hair_extension_cut_1797587805065.jpg', // GallerySection (Blonde Hair)
} as const;

// Kapak altındaki 3'lü video alanı — yeni videoları /public/assets/aistudio/ altına ekleyip
// videoUrl alanını güncellemeniz yeterlidir.
export const SALON_REELS: SalonReelItem[] = [
  {
    id: 'reel-1',
    index: '01',
    title: 'Öncesi & Sonrası Sarı Saç Dönüşümü',
    subtitle: 'Murat Ocak dokunuşuyla küllü bej tonlama ve hacimli dalgalı bitiş.',
    category: 'Dönüşüm Hikâyesi',
    videoUrl:
      '/assets/aistudio/G_zel_bir_de_i_im___..._muratocakhairpalace__muratocakhairpalace__muratocakhairpalace__muratocak_e3eb8ecb.mp4',
  },
  {
    id: 'reel-2',
    index: '02',
    title: 'Doğal Geçişli Küllü Sarı & Brushlight',
    subtitle: 'Yumuşak tarama hareketiyle ortaya çıkan ipeksi renk geçişi ve parlaklık.',
    category: 'Renklendirme',
    videoUrl:
      '/assets/aistudio/AQPm0VPvBlJOlZukEb9sPAgH254XURrUT4T8Mu-MibO-qEQA3itDf0EnlujeFJ4ckBpOqOQg_uS9HdzzYJELhKDc4QlaFonr_60689980.mp4',
  },
  {
    id: 'reel-3',
    index: '03',
    title: 'Doğal Balyaj & Yüz Aydınlatma Tasarımı',
    subtitle: 'Sıcak karamel ve bal tonlarında hacimli dalga ve ön ışık uygulaması.',
    category: 'Saç Tasarımı',
    videoUrl:
      '/assets/aistudio/_sa___kuaf_r__sa_modelleri__sa_renkleri_____lt_l_sa__balyaj_blondesa__g_zellik_trend_moda_stil_r_98256894.mp4',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ombre',
    index: '01',
    title: 'OMBRE',
    shortTitle: 'Ombre',
    summary:
      'Doğal ve yumuşak renk geçişleriyle saçlarınıza boyut ve ışıltı kazandırın.',
    details:
      'Saç dipleriyle kusursuz bir denge içinde açılan boy ve uçlar sayesinde uzadıkça doğallığını koruyan, yüz hatlarınızı aydınlatan profesyonel ombre tasarımları uyguluyoruz. İşlem öncesinde saç telinin direncini analiz ederek saç sağlığını koruyan bağ güçlendirici formüllerle çalışıyoruz.',
    highlights: [
      'Saç sağlığı analizine göre kişiye özel açma planı',
      'Küllü, bej, kumral ve şampanya tonlarında iz bırakmayan geçiş',
      'Uzama sürecinde keskin çizgi oluşturmayan doğal dip uyumu',
    ],
    durationNote: 'Kişiye özel renk analizi ile planlanır',
    image: SALON_IMAGES.heroEditorial,
    alt: 'Uzun şampanya beji dalgalı ombre uygulaması',
  },
  {
    id: 'sombre',
    index: '02',
    title: 'SOMBRE',
    shortTitle: 'Sombre',
    summary:
      'Daha yumuşak, doğal ve zarif renk geçişleriyle sofistike bir görünüm.',
    details:
      'Klasik ombreye kıyasla dipten uca çok daha ince ve akışkan ışık geçişleri sunan sombre tekniğiyle saçınıza güneşte doğal olarak açılmış hissi veren sofistike bir derinlik kazandırıyoruz.',
    highlights: [
      'Sert kontrast olmadan yumuşak ışık-gölge dengesi',
      'Doğal saç renginizle uyumlu sıcak karamel veya soğuk bej nüanslar',
      'Düşük bakım ihtiyacı ile uzun süre kalıcı parlaklık',
    ],
    durationNote: 'Doğal geçiş odaklı özel renklendirme',
    image: SALON_IMAGES.caramelSombre,
    alt: 'Sıcak karamel ve bal tonlarında doğal sombre uygulaması',
  },
  {
    id: 'brushlight',
    index: '03',
    title: 'BRUSHLIGHT',
    shortTitle: 'Brushlight',
    summary:
      'Saçın doğal hareketini ve ışığını ön plana çıkaran özel renklendirme tekniği.',
    details:
      'Serbest fırça tekniğiyle saçın katlarına ve hareket yönüne göre işlenen brushlight uygulaması, tek bir renk bloğu yerine saç sallandıkça ortaya çıkan çok boyutlu ipeksi yansımalar yaratır.',
    highlights: [
      'Saçın doğal akışına göre el işçiliğiyle yerleştirilen ışıklar',
      'Yüzü çevreleyen ince aydınlatma dokunuşları',
      'Canlı, hacimli ve güneşten öpülmüş görünümlü bitiş',
    ],
    durationNote: 'El işçiliği ile boyutlu ışık uygulaması',
  },
  {
    id: 'luxury-hair-color',
    index: '04',
    title: 'LUXURY HAIR COLOR',
    shortTitle: 'Luxury Hair Color',
    summary:
      'Kişiye özel saç renkleri ve profesyonel renklendirme uygulamaları.',
    details:
      'Cilt alt tonunuz, göz renginiz ve yaşam tarzınız dikkate alınarak formüle edilen özel karışımlar ile tek ton boyamadan renk düzeltmeye kadar kusursuz, homojen ve yüksek parlaklıkta sonuçlar sunuyoruz.',
    highlights: [
      'Cilt alt tonuna uygun özel pigment formülasyonu',
      'Saç yapısını yormadan zengin renk doygunluğu ve ayna parlaklığı',
      'Eşit olmayan eski renklerin profesyonel restorasyonu',
    ],
    durationNote: 'Kişiye özel pigment formülasyonu',
  },
  {
    id: 'blonde-specialist',
    index: '05',
    title: 'BLONDE SPECIALIST',
    shortTitle: 'Blonde Specialist',
    summary:
      'Doğal, parlak ve etkileyici sarı saç tasarımları.',
    details:
      'Sarı saç tasarımında turunculaşma ve yıpranma riskini en aza indiren kontrollü açma protokollerimizle, buz sarısından şampanya bejine ve inci sarısına kadar saf, temiz ve sağlıklı sarı tonları oluşturuyoruz.',
    highlights: [
      'İstenmeyen sıcak yansımaları nötralize eden tonlama teknikleri',
      'Saç elastikiyetini koruyan kademeli ve güvenli açma süreci',
      'Yumuşak dokulu, kırılmasız ve yüksek ışıltılı sarı tonlar',
    ],
    durationNote: 'Uzman sarı saç koruma protokolü',
  },
  {
    id: 'hair-extension',
    index: '06',
    title: 'HAIR EXTENSION',
    shortTitle: 'Hair Extension',
    summary:
      'Saç kaynak uygulamalarıyla istediğiniz uzunluk ve hacme ulaşın.',
    details:
      'Kendi saçınızın dokusu ve rengiyle birebir bütünleşen yüksek kaliteli saç kaynak tekniklerimizle, dışarıdan fark edilmeyen doğal bir dolgunluk ve arzu ettiğiniz uzunluğu konforlu biçimde kazandırıyoruz.',
    highlights: [
      'Kendi saç renginizle birebir ton eşleştirme ve gölgelendirme',
      'Saç köklerine baskı yapmayan hafif ve gizli bağlantı noktaları',
      'Fön, dalga ve renklendirmeye uyumlu doğal hacim',
    ],
    durationNote: 'Kişiye özel renk ve doku uyumu',
  },
  {
    id: 'hair-care',
    index: '07',
    title: 'HAIR CARE',
    shortTitle: 'Hair Care',
    summary:
      'Saçın ihtiyaçlarına yönelik bakım ve keratin uygulamaları.',
    details:
      'İşlem görmüş, nemini kaybetmiş veya elektriklenen saçlar için yoğun keratin yüklemesi, bağ onarımı ve derinlemesine nem ritüelleri ile saç telini içten dışa güçlendirip ipeksi bir pürüzsüzlük sağlıyoruz.',
    highlights: [
      'Saç telinin ihtiyacına göre belirlenen keratin ve nem terapisi',
      'Renklendirme öncesi veya sonrası saç bağlarını onaran bakım',
      'Kabarmayı azaltan, taraması kolay ve ayna gibi parlayan sonuç',
    ],
    durationNote: 'Onarıcı keratin ve bakım ritüeli',
  },
  {
    id: 'hair-cut-styling',
    index: '08',
    title: 'HAIR CUT & STYLING',
    shortTitle: 'Hair Cut & Styling',
    summary:
      'Yüz şeklinize ve tarzınıza uygun profesyonel kesim ve şekillendirme.',
    details:
      'Saçın doğal düşüş yönünü, yoğunluğunu ve yüz anatominizi analiz ederek günlük hayatta kolayca şekil alan modern kesimler ve özel günlerinize eşlik eden kalıcı fön, su dalgası ve tasarım şekillendirmeler uyguluyoruz.',
    highlights: [
      'Yüz şeklini dengeleyen anatomik kesim ve kat tasarımları',
      'Doğal hareketi destekleyen fön ve editorial dalga şekillendirme',
      'Saç renginizin boyutunu ortaya çıkaran bitiş dokunuşları',
    ],
    durationNote: 'Yüz anatomisine özel kesim ve stil',
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'Tümü',
  'Ombre',
  'Sombre',
  'Brushlight',
  'Blonde Hair',
  'Hair Transformation',
];

// Her görsel yalnızca tek bir alanda yer alır; yeni çalışmalarınızı eklerken benzersiz görseller kullanabilirsiniz.
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Küllü Bej & İnci Ombre',
    category: 'Ombre',
    subtitle: 'Doğal diplerden küllü bej uçlara yumuşak dalgalı geçiş',
    image: SALON_IMAGES.realAshBlondeOmbre,
    alt: 'Küllü bej ombre uygulaması - Murat Ocak Hair Palace',
    isRealSalonWork: true,
  },
  {
    id: 'gal-2',
    title: 'Yüz Çerçeveli Bal Sombre',
    category: 'Sombre',
    subtitle: 'Yumuşak karamel ve bal sarı tonlarıyla doğal aydınlatma',
    image: SALON_IMAGES.realHoneySombre,
    alt: 'Doğal yüz çerçeveli sombre çalışması - Murat Ocak Hair Palace',
    isRealSalonWork: true,
  },
  {
    id: 'gal-3',
    title: 'Sunlit Pearl Brushlight',
    category: 'Brushlight',
    subtitle: 'Saçın doğal hareketini ortaya çıkaran çok boyutlu fırça ışıkları',
    image: SALON_IMAGES.brushlightGloss,
    alt: 'Doğal ışıklı brushlight saç renklendirme sonucu',
  },
  {
    id: 'gal-4',
    title: 'Şampanya Sarısı & Hacimli Katlar',
    category: 'Blonde Hair',
    subtitle: 'Saç kaynak entegrasyonu ile parlak sarı saç ve hacimli fön',
    image: SALON_IMAGES.extensionCut,
    alt: 'Şampanya sarısı ve uzun katlı saç tasarımı',
  },
  {
    id: 'gal-5',
    title: 'İpeksi Keratin & Parlaklık Dönüşümü',
    category: 'Hair Transformation',
    subtitle: 'Onarıcı keratin bakımı ile ayna parlaklığında sağlıklı saçlar',
    image: SALON_IMAGES.keratinCare,
    alt: 'Keratin bakımı sonrası parlak saç görünümü',
  },
];

export const WHY_US_PILLARS = [
  {
    index: '01',
    title: 'Uzmanlık ve Deneyim',
    description:
      'Saç tasarımında ve ileri düzey renklendirme tekniklerinde yıllara dayanan profesyonel yaklaşım.',
  },
  {
    index: '02',
    title: 'Kişiye Özel Tasarım',
    description:
      'Her saçın yapısına, geçmiş işlemlerine ve kişisel beklentilerinize göre planlanan dürüst ve özgün çözümler.',
  },
  {
    index: '03',
    title: 'Doğal Renk Geçişleri',
    description:
      'Uzadıkça doğallığını kaybetmeyen, dengeli, zarif ve yüksek estetik değer taşıyan renklendirme sonuçları.',
  },
  {
    index: '04',
    title: 'Müşteri Memnuniyeti',
    description:
      'Sizi özenle dinleyen, saç sağlığınızı her şeyin önünde tutan ve en uygun sonucu hedefleyen uzman ekip.',
  },
] as const;

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rev-1',
    author: 'Tülay Cihan',
    quote:
      'Saçımı kolay kolay kimseye emanet edemezdim fakat Murat Bey umduğumdan çok daha iyisini yaptı. Çok memnun kaldım, gerçekten herkese gönül rahatlığıyla önerebilirim.',
    source: 'Google Değerlendirmesi',
    rating: 5,
  },
  {
    id: 'rev-2',
    author: 'Yağmur Yüksek',
    quote:
      'Tam iki kez saçlarımı boyattım burada ve sonuçtan çok memnunum. Çalışanların ilgi ve alakası da çok güzel.',
    source: 'Google Değerlendirmesi',
    rating: 5,
  },
  {
    id: 'rev-3',
    author: 'Merve D.',
    quote:
      'Saçlarıma bayıldım, gerçekten tam istediğim gibi oldu. Tüm çalışanların ilgisi ve güler yüzü harika.',
    source: 'Google Değerlendirmesi',
    rating: 5,
  },
  {
    id: 'rev-4',
    author: 'Zelal Olcay',
    quote:
      'Mükemmel bir kuaför. Saç kesim ve boyama işlemlerini Murat Bey’den başkasına yaptıramıyorum.',
    source: 'Google Değerlendirmesi',
    rating: 5,
  },
  {
    id: 'rev-5',
    author: 'Kardelen Yıldız',
    quote:
      'Ombre istedim, saçımın zarar görebileceğini söyleyerek işlem yapmadılar. Bu konuda gerçekten çok dürüst davrandılar.',
    source: 'Google Değerlendirmesi',
    rating: 5,
  },
  {
    id: 'rev-6',
    author: 'Melisa Mercan',
    quote:
      'Hiçbir kuaförün yapamadığını Murat Bey yaptı. Çok memnun kaldım, herkese tavsiye ederim.',
    source: 'Google Değerlendirmesi',
    rating: 5,
  },
  {
    id: 'rev-7',
    author: 'Esra Baynaz',
    quote:
      '3 yıldır saçlarımı Murat Bey’e emanet ediyorum ve her seferinde çok memnun ayrılıyorum. Özellikle ombre konusunda gerçekten çok başarılı.',
    source: 'Google Değerlendirmesi',
    rating: 5,
  },
];

export const INSTAGRAM_HIGHLIGHTS = [
  {
    id: 'ig-topic-1',
    index: '01',
    title: 'Ombre & Sombre',
    description: 'Doğal diplerden ışıltılı uçlara yumuşak geçişli renklendirmeler.',
  },
  {
    id: 'ig-topic-2',
    index: '02',
    title: 'Brushlight & Blonde',
    description: 'Saçın hareketiyle canlanan boyutlu sarı tonları ve yüz aydınlatma.',
  },
  {
    id: 'ig-topic-3',
    index: '03',
    title: 'Dönüşüm Hikâyeleri',
    description: 'Salonumuzda gerçekleşen öncesi-sonrası saç değişim videoları.',
  },
  {
    id: 'ig-topic-4',
    index: '04',
    title: 'Bakım & Keratin',
    description: 'İşlem sonrası saç sağlığını koruyan parlaklık ve onarım ritüelleri.',
  },
] as const;
