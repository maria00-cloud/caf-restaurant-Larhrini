// Central contact details for Larhrini Bakery & Café
export const PHONE_DISPLAY = '06 96 35 09 41';
export const PHONE_RAW = '0696350941';
export const PHONE_TEL = 'tel:+212696350941';
export const WHATSAPP_BASE = 'https://wa.me/212696350941';
export const EMAIL = 'contact@larhrini.ma';
export const ADDRESS = 'HX5C+5G2, P2009, Marrakech, Morocco';
export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Cafe+Restaurant+Larhrini+Marrakech';

export const buildWhatsAppLink = (message: string) =>
  `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
