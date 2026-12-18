// Merkezi marka ve iletişim sabitleri — tek noktadan güncellenebilir.
export const SALON_PHONE_WHATSAPP = '905370502770';
export const SALON_PHONE_DISPLAY = '0537 050 27 70';
export const SALON_PHONE_TEL = `tel:+${SALON_PHONE_WHATSAPP}`;
export const SALON_WHATSAPP_BASE = `https://wa.me/${SALON_PHONE_WHATSAPP}`;

export const SALON_BRAND = {
  name: 'MURAT OCAK HAIR PALACE',
  shortName: 'MURAT OCAK',
  subName: 'HAIR PALACE',
  owner: 'Murat Ocak',
  city: 'Gaziantep, Şahinbey',
  fullAddress:
    'Haksal Sitesi, Bülbülzade, Adnan Menderes Blv. B Blok No:99 B/A, 27000 Şahinbey/Gaziantep',
  closingTimeNote: 'Kapanış saati 19:00',
  instagramHandle: '@muratocakhairpalace',
  instagramUrl: 'https://www.instagram.com/muratocakhairpalace/',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Haksal+Sitesi+B%C3%BClb%C3%BClzade+Adnan+Menderes+Blv+B+Blok+No%3A99+B%2FA+Gaziantep',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Haksal+Sitesi+Bulbulzade+Adnan+Menderes+Blv+B+Blok+No+99+Gaziantep&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleRating: '4,9',
  googleReviewCount: 93,
  instagramBio: [
    'Luxury Hair Color Specialist',
    'Ombre • Sombre • Brushlight',
    'Doğal Geçişler • Premium Sonuçlar',
  ],
  defaultBookingMessage:
    'Merhaba Murat Ocak Hair Palace, saç işlemleriniz hakkında bilgi almak ve randevu oluşturmak istiyorum.',
} as const;

export function buildWhatsAppUrl(message: string = SALON_BRAND.defaultBookingMessage): string {
  return `${SALON_WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppUrl(serviceTitle: string): string {
  const formattedService = serviceTitle.toLocaleLowerCase('tr-TR');
  const message = `Merhaba, Murat Ocak Hair Palace'ta ${formattedService} işlemi yaptırmak istiyorum. Randevu ve fiyat bilgisi alabilir miyim?`;
  return buildWhatsAppUrl(message);
}
