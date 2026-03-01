export const businessInfo = {
  name: 'Swindon Flat Roof',
  phone: '+44 1793 123456',
  whatsapp: '+44 7890 123456',
  address: {
    streetAddress: '123 High Street',
    addressLocality: 'Swindon',
    addressRegion: 'Wiltshire',
    postalCode: 'SN6 7AA',
    addressCountry: 'GB'
  },
  openingHours: 'Mon-Sat 8:00-18:00',
  serviceArea: [
    'Swindon',
    'Old Town',
    'Wroughton',
    'Stratton',
    'West Swindon',
    'Highworth',
    'Haydon Wick',
    'Covingham',
    'Broadgreen',
    'Purton',
    'Cricklade',
    'Royal Wootton Bassett'
  ],
  baseUrl: 'https://swindonflatroof.co.uk',
  geo: {
    latitude: 51.5685,
    longitude: -1.7493
  }
} as const;
