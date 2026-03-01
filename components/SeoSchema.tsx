'use client';

import { businessInfo } from './seo/businessInfo';

interface SeoSchemaProps {
  type: 'LocalBusiness' | 'Service' | 'FAQ';
  data: any;
  key?: string;
}

export default function SeoSchema({ type, data, key }: SeoSchemaProps) {
  const getSchema = () => {
    switch (type) {
      case 'LocalBusiness':
        return {
          '@context': 'https://schema.org',
          '@type': 'RoofingContractor',
          name: businessInfo.name,
          image: `${businessInfo.baseUrl}/logo.png`,
          '@id': `${businessInfo.baseUrl}/#organization`,
          url: businessInfo.baseUrl,
          telephone: businessInfo.phone,
          address: {
            '@type': 'PostalAddress',
            streetAddress: businessInfo.address.streetAddress,
            addressLocality: businessInfo.address.addressLocality,
            addressRegion: businessInfo.address.addressRegion,
            postalCode: businessInfo.address.postalCode,
            addressCountry: businessInfo.address.addressCountry
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: businessInfo.geo.latitude,
            longitude: businessInfo.geo.longitude
          },
          openingHoursSpecification: [
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: [
                'Monday',
                'Tuesday',
                'Wednesday',
                'Thursday',
                'Friday'
              ],
              opens: '08:00',
              closes: '18:00'
            },
            {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Saturday'],
              opens: '09:00',
              closes: '16:00'
            }
          ],
          sameAs: [
            'https://www.facebook.com/swindonflatroof',
            'https://www.instagram.com/swindonflatroof',
            'https://www.linkedin.com/company/swindon-flat-roof'
          ]
        };

      case 'Service':
        return {
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: data.serviceType || 'Flat Roof Services',
          provider: {
            '@type': 'LocalBusiness',
            name: businessInfo.name,
            telephone: businessInfo.phone,
            address: {
              '@type': 'PostalAddress',
              streetAddress: businessInfo.address.streetAddress,
              addressLocality: businessInfo.address.addressLocality,
              addressRegion: businessInfo.address.addressRegion,
              postalCode: businessInfo.address.postalCode,
              addressCountry: businessInfo.address.addressCountry
            }
          },
          description: data.description || 'Professional flat roof services in Swindon',
          areaServed: {
            '@type': 'GeoCircle',
            geoMidpoint: {
              '@type': 'GeoCoordinates',
              latitude: businessInfo.geo.latitude,
              longitude: businessInfo.geo.longitude
            },
            radius: 20000
          },
          offers: {
            '@type': 'Offer',
            priceCurrency: 'GBP',
            price: data.price || 'Call for quote',
            availability: 'https://schema.org/InStock',
            url: `${businessInfo.baseUrl}/request`
          }
        };

      case 'FAQ':
        if (!data.questions || data.questions.length === 0) return null;
        return {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: data.questions.map((q: any) => ({
            '@type': 'Question',
            name: q.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: q.answer
            }
          }))
        };

      default:
        return null;
    }
  };

  const schema = getSchema();
  
  if (!schema) return null;

  return (
    <script
      key={key || type}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema)
      }}
    />
  );
}