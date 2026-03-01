import SeoSchema from '../../../components/SeoSchema';
import SwindonServicesNav from '../../../components/SwindonServicesNav';
import SwindonServiceAreas from '../../../components/SwindonServiceAreas';

import { businessInfo } from '../../../components/seo/businessInfo';

export const metadata = {
  title: 'Flat Roof Repair in Swindon | SN6 Roof Care - Fast, Reliable Service',
  description: 'Expert flat roof repair services in Swindon. Fast response, leak detection, membrane patching, and emergency repairs. Free quotes and local expertise.',
  keywords: ['flat roof repair Swindon', 'roof leak repair Swindon', 'flat roof maintenance Swindon', 'emergency roof repair Swindon'],
  alternates: {
    canonical: `${businessInfo.baseUrl}/swindon/flat-roof-repair`,
  },
  openGraph: {
    title: 'Flat Roof Repair in Swindon | SN6 Roof Care - Fast, Reliable Service',
    description: 'Expert flat roof repair services in Swindon. Fast response, leak detection, membrane patching, and emergency repairs. Free quotes and local expertise.',
    url: `${businessInfo.baseUrl}/swindon/flat-roof-repair`,
  },
};

export default function SwindonFlatRoofRepair() {
  const serviceSchema = {
    serviceType: 'Flat Roof Repair',
    description: 'Professional flat roof repair services in Swindon for homes and businesses',
  };

  const faqSchema = {
    questions: [
      {
        question: 'How much does flat roof repair cost in Swindon?',
        answer: 'Flat roof repair costs in Swindon typically range from £150 to £500 depending on the extent of damage and materials needed. We provide free quotes with no obligation.'
      },
      {
        question: 'How long does flat roof repair take?',
        answer: 'Most flat roof repairs can be completed in 1-2 days, depending on the size of the area and weather conditions. Emergency repairs are prioritized.'
      },
      {
        question: 'Can you repair a flat roof in the rain?',
        answer: 'While we can assess damage in wet conditions, most flat roof repairs require dry conditions to ensure proper adhesion and long-lasting results.'
      }
    ]
  };

  return (
    <>
      <SeoSchema type="LocalBusiness" data={{
        '@context': 'https://schema.org',
        '@type': 'RoofingContractor',
        name: 'SN6 Roof Care',
        image: 'https://sn6roofcare.co.uk/logo.png',
        '@id': 'https://sn6roofcare.co.uk/#organization',
        url: 'https://sn6roofcare.co.uk',
        telephone: '+44 1793 123456',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '123 High Street',
          addressLocality: 'Swindon',
          addressRegion: 'Wiltshire',
          postalCode: 'SN6 7AA',
          addressCountry: 'GB'
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 51.5685,
          longitude: -1.7493
        }
      }} />
      <SeoSchema type="Service" data={serviceSchema} />
      <SeoSchema type="FAQ" data={faqSchema} />
      
      <div className="page-header">
        <div className="container">
          <h1>Flat Roof Repair in Swindon</h1>
          <p>Fast, reliable flat roof repairs for homes and businesses</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/request" className="btn btn-primary text-lg px-8 py-4">
              Request a Repair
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
            <h2>Professional Flat Roof Repairs</h2>
            <p>
              Flat roof leaks and damage can cause serious problems if not addressed quickly. 
              Our experienced team provides fast, reliable flat roof repairs throughout Swindon 
              and the surrounding areas.
            </p>
            
            <h3>Common Flat Roof Issues We Fix:</h3>
            <ul>
              <li>Membrane punctures and tears</li>
              <li>Seam failures and splits</li>
              <li>Drainage problems</li>
              <li>Blistering and bubbling</li>
              <li>Water pooling</li>
              <li>Cracked or damaged flashings</li>
              <li>Failed roof coatings</li>
            </ul>
            
            <h3>Our Repair Process:</h3>
            <ol>
              <li><strong>Inspection:</strong> Thorough assessment of the damage and underlying causes</li>
              <li><strong>Preparation:</strong> Cleaning and preparing the repair area</li>
              <li><strong>Repair:</strong> Using appropriate materials and techniques for long-lasting results</li>
              <li><strong>Testing:</strong> Ensuring the repair is watertight and secure</li>
            </ol>
            
            <h3>Why Choose Our Repair Services:</h3>
            <ul>
              <li>Same-day emergency repairs available</li>
              <li>Free quotes with no obligation</li>
              <li>Professional, certified technicians</li>
              <li>Quality materials and workmanship</li>
              <li>Local business with excellent reputation</li>
            </ul>
            
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Emergency Repairs</h3>
              <p className="text-blue-700">
                We understand that roof leaks can't wait. Our emergency repair service is available 
                when you need it most to prevent further damage to your property.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SwindonServicesNav />
      <SwindonServiceAreas />
    </>
  );
}