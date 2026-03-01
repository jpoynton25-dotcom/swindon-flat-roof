import SeoSchema from '../components/SeoSchema';
import SwindonServicesNav from '../components/SwindonServicesNav';
import SwindonServiceAreas from '../components/SwindonServiceAreas';
import { businessInfo } from '../components/seo/businessInfo';

export const metadata = {
  title: `${businessInfo.name} - Flat Roof Specialists in Swindon`,
  description: 'Professional flat roof services in Swindon. Flat roof repair, replacement, inspection, and maintenance. Free quotes and emergency services available.',
  keywords: ['flat roof', 'Swindon', 'roof repair', 'roof replacement', 'flat roof inspection', 'flat roof maintenance'],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: `${businessInfo.name} - Flat Roof Specialists in Swindon`,
    description: 'Professional flat roof services in Swindon. Flat roof repair, replacement, inspection, and maintenance. Free quotes and emergency services available.',
    url: businessInfo.baseUrl,
  },
};

export default function Home() {
  const localBusinessSchema = {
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

  return (
    <>
      <SeoSchema type="LocalBusiness" data={localBusinessSchema} />
      
      <div className="page-header">
        <div className="container">
          <h1>Professional Flat Roof Services</h1>
          <p>Trusted flat roof specialists serving Swindon and surrounding areas</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/request" className="btn btn-primary text-lg px-8 py-4">
              Get Free Quote
            </a>
            <a href="tel:01793123456" className="btn btn-secondary text-lg px-8 py-4">
              Call 01793 123456
            </a>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="content">
            <h2>Why Choose {businessInfo.name}?</h2>
            <p>
              We are Swindon's trusted flat roof specialists with years of experience 
              providing high-quality flat roof services to homes and businesses throughout 
              the area. Our team of certified professionals is dedicated to delivering 
              exceptional workmanship and customer service.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-blue-600 mb-4">Expert Craftsmanship</h3>
                <p className="text-gray-600">
                  Our team consists of highly trained and experienced flat roof specialists 
                  who use only the best materials and techniques.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-blue-600 mb-4">Quality Materials</h3>
                <p className="text-gray-600">
                  We only use premium, long-lasting materials that are designed to withstand 
                  the UK weather conditions.
                </p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-blue-600 mb-4">Customer Focused</h3>
                <p className="text-gray-600">
                  We pride ourselves on excellent customer service and clear communication 
                  throughout every project.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SwindonServicesNav />
      <SwindonServiceAreas />
    </>
  );
}