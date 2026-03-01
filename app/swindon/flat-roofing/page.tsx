import SeoSchema from '../../../components/SeoSchema';
import SwindonServicesNav from '../../../components/SwindonServicesNav';
import SwindonServiceAreas from '../../../components/SwindonServiceAreas';
import SwindonCaseStudies from '../../../components/SwindonCaseStudies';
import { businessInfo } from '../../../components/seo/businessInfo';

export const metadata = {
  title: 'Flat Roofing in Swindon | SN6 Roof Care - Repairs, Replacement & Installation',
  description: 'Complete flat roofing services in Swindon. Expert repairs, replacements, installations, membranes, and drainage. Fast response, free quotes, and local expertise.',
  keywords: ['flat roofing Swindon', 'flat roof repairs Swindon', 'flat roof replacement Swindon', 'flat roof installation Swindon', 'flat roof services Swindon'],
  alternates: {
    canonical: `${businessInfo.baseUrl}/swindon/flat-roofing`,
  },
  openGraph: {
    title: 'Flat Roofing in Swindon | SN6 Roof Care - Repairs, Replacement & Installation',
    description: 'Complete flat roofing services in Swindon. Expert repairs, replacements, installations, membranes, and drainage. Fast response, free quotes, and local expertise.',
    url: `${businessInfo.baseUrl}/swindon/flat-roofing`,
  },
};

export default function SwindonFlatRoofing() {
  const serviceSchema = {
    serviceType: 'Flat Roofing Services',
    description: 'Complete flat roofing services in Swindon including repairs, replacements, installations, membranes, and drainage',
  };

  const faqSchema = {
    questions: [
      {
        question: 'How much does flat roofing cost in Swindon?',
        answer: 'Flat roofing costs in Swindon vary widely depending on the service needed. Repairs typically start at £150, installations range from £1,500-£8,000, and replacements from £2,000-£10,000. We provide free quotes with transparent pricing.'
      },
      {
        question: 'What materials are best for flat roofs in Swindon?',
        answer: 'For Swindon\'s climate, EPDM rubber, GRP fiberglass, and high-quality bituminous membranes are excellent choices. Each has different benefits in terms of durability, cost, and maintenance requirements. We can recommend the best option for your specific needs.'
      },
      {
        question: 'How quickly can you respond to flat roof issues?',
        answer: 'We offer fast response times for flat roof issues in Swindon. Emergency repairs can often be scheduled within 2-4 hours, while routine services are typically scheduled within 24-48 hours.'
      },
      {
        question: 'Do you offer guarantees on your work?',
        answer: 'Yes, we stand behind our work with comprehensive warranties on both materials and installation. Most services come with 1-20 year guarantees depending on the type of work performed.'
      },
      {
        question: 'Are you insured and qualified?',
        answer: 'Yes, SN6 Roof Care is fully insured and our technicians are certified and experienced in all types of flat roofing work. We follow all safety regulations and industry best practices.'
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
          <h1>Flat Roofing in Swindon</h1>
          <p>Complete flat roofing services - repairs, replacements, installations, and maintenance</p>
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
            <h2>Complete Flat Roofing Services in Swindon</h2>
            <p>
              SN6 Roof Care is your trusted local expert for all flat roofing needs in Swindon 
              and the surrounding areas. Whether you need emergency repairs, a complete roof 
              replacement, or a new flat roof installation, our experienced team provides 
              professional, reliable service with fast response times and competitive pricing.
            </p>

            <h2>Services in Swindon</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-blue-800 mb-2">🔧 Repairs</h3>
                <p className="text-gray-700 mb-4">Fast, reliable repairs for leaks, damage, and wear</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Leak detection and repair</li>
                  <li>• Membrane patching</li>
                  <li>• Flashing repairs</li>
                  <li>• Emergency services</li>
                </ul>
                <a href="/swindon/flat-roof-leak-repair" className="text-blue-600 hover:text-blue-800 font-medium mt-4 inline-block">Learn more →</a>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-green-800 mb-2">🏠 Replacements</h3>
                <p className="text-gray-700 mb-4">Complete roof replacement with modern materials</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Full roof removal</li>
                  <li>• New membrane installation</li>
                  <li>• Structural repairs</li>
                  <li>• Long-term warranties</li>
                </ul>
                <a href="/swindon/flat-roof-replacement" className="text-green-600 hover:text-green-800 font-medium mt-4 inline-block">Learn more →</a>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-purple-800 mb-2">🏗️ Installation</h3>
                <p className="text-gray-700 mb-4">New flat roof construction and extensions</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• New construction</li>
                  <li>• Roof extensions</li>
                  <li>• Conservatory roofs</li>
                  <li>• Garden rooms</li>
                </ul>
                <a href="/swindon/flat-roofing" className="text-purple-600 hover:text-purple-800 font-medium mt-4 inline-block">Learn more →</a>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-orange-800 mb-2">🛡️ Membranes</h3>
                <p className="text-gray-700 mb-4">Premium membrane systems for lasting protection</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• EPDM rubber</li>
                  <li>• GRP fiberglass</li>
                  <li>• PVC membranes</li>
                  <li>• Bituminous systems</li>
                </ul>
                <a href="/swindon/flat-roof-membranes" className="text-orange-600 hover:text-orange-800 font-medium mt-4 inline-block">Learn more →</a>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-teal-800 mb-2">💧 Drainage</h3>
                <p className="text-gray-700 mb-4">Effective drainage solutions to prevent water damage</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Drain installation</li>
                  <li>• Scupper systems</li>
                  <li>• Gutter maintenance</li>
                  <li>• Ponding water solutions</li>
                </ul>
                <a href="/swindon/flat-roof-drainage" className="text-teal-600 hover:text-teal-800 font-medium mt-4 inline-block">Learn more →</a>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-semibold text-red-800 mb-2">🏢 Commercial</h3>
                <p className="text-gray-700 mb-4">Specialized services for business properties</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Business roofs</li>
                  <li>• Office buildings</li>
                  <li>• Retail spaces</li>
                  <li>• Industrial facilities</li>
                </ul>
                <a href="/swindon/commercial-flat-roofing" className="text-red-600 hover:text-red-800 font-medium mt-4 inline-block">Learn more →</a>
              </div>
            </div>

            <h2 className="mt-12">Why Choose Us in Swindon</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div>
                <h3 className="text-xl font-semibold text-blue-800 mb-4">Local Expertise</h3>
                <p className="text-gray-700 mb-4">
                  As a Swindon-based company, we understand the local climate and building 
                  requirements. Our team has years of experience working on properties 
                  throughout Swindon, Old Town, Wroughton, Stratton, and surrounding areas.
                </p>
                <ul className="text-gray-600 space-y-2">
                  <li>✓ Local knowledge of Swindon properties</li>
                  <li>✓ Understanding of local weather patterns</li>
                  <li>✓ Familiar with building regulations</li>
                  <li>✓ Fast response times across the area</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-green-800 mb-4">Quality Guarantee</h3>
                <p className="text-gray-700 mb-4">
                  We stand behind every job with comprehensive warranties and use only 
                  the highest quality materials from trusted manufacturers. Our workmanship 
                  is guaranteed for your peace of mind.
                </p>
                <ul className="text-gray-600 space-y-2">
                  <li>✓ Long-term warranties on all work</li>
                  <li>✓ Premium materials only</li>
                  <li>✓ Certified, experienced technicians</li>
                  <li>✓ Free quotes and consultations</li>
                </ul>
              </div>
            </div>

            <SwindonCaseStudies />

            <h2 className="mt-12">Types of Flat Roof Installations We Specialize In:</h2>
            <ul>
              <li><strong>New Flat Roof Construction:</strong> Building flat roofs for new properties or extensions</li>
              <li><strong>Flat Roof Extensions:</strong> Adding flat roof sections to existing properties</li>
              <li><strong>Roof Conversions:</strong> Converting pitched roofs to flat roofs</li>
              <li><strong>Conservatory Roofs:</strong> Flat roof installations for conservatories and orangeries</li>
              <li><strong>Garden Rooms:</strong> Flat roof systems for garden offices and summer houses</li>
            </ul>
            
            <h3>Available Flat Roof Materials:</h3>
            
            <h4>EPDM Rubber Roofing</h4>
            <p>
              EPDM (Ethylene Propylene Diene Monomer) rubber is one of the most popular choices 
              for flat roofs due to its exceptional durability and weather resistance. With a 
              lifespan of 20-30 years, EPDM roofs are highly flexible, UV-resistant, and require 
              minimal maintenance. They're ideal for Swindon's variable weather conditions.
            </p>
            
            <h4>GRP Fiberglass Roofing</h4>
            <p>
              Glass Reinforced Plastic (GRP) fiberglass roofs offer a seamless, watertight 
              solution that's incredibly strong and long-lasting. GRP roofs can last 25-30 years 
              and are resistant to cracking, splitting, and weather damage. They're perfect for 
              complex roof shapes and provide excellent insulation properties.
            </p>
            
            <h4>Bituminous Membranes</h4>
            <p>
              Traditional bituminous (felt) roofing systems remain popular for their cost-effectiveness 
              and proven performance. Modern bituminous membranes come with enhanced UV protection 
              and improved flexibility, making them suitable for various flat roof applications.
            </p>
            
            <h4>PVC Roofing Membranes</h4>
            <p>
              PVC (Polyvinyl Chloride) roofing membranes offer excellent durability and chemical 
              resistance. They're particularly suitable for commercial properties or areas with 
              heavy foot traffic. PVC roofs are fully recyclable and have a lifespan of 20-25 years.
            </p>
            
            <h3>The Installation Process:</h3>
            <ol>
              <li><strong>Site Assessment:</strong> We evaluate your property, measure the area, and discuss your requirements</li>
              <li><strong>Preparation:</strong> Remove existing roofing materials and prepare the substrate</li>
              <li><strong>Inspection:</strong> Check for any structural issues that need addressing</li>
              <li><strong>Installation:</strong> Install the chosen roofing system with proper flashing and drainage</li>
              <li><strong>Testing:</strong> Ensure the roof is watertight and all components are secure</li>
              <li><strong>Cleanup:</strong> Remove all debris and leave your property clean and tidy</li>
            </ol>
            
            <h3>Why Choose Our Installation Services:</h3>
            <ul>
              <li>Expert installation using industry-leading techniques</li>
              <li>High-quality materials with long-term warranties</li>
              <li>Full compliance with building regulations</li>
              <li>Competitive pricing with no hidden costs</li>
              <li>Local business with excellent reputation</li>
              <li>Free, no-obligation quotes</li>
            </ul>
            
            <h3>Building Regulations Compliance:</h3>
            <p>
              All our flat roof installations comply with current UK building regulations, 
              including requirements for:
            </p>
            <ul>
              <li>Proper drainage and fall</li>
              <li>Fire resistance ratings</li>
              <li>Thermal insulation standards</li>
              <li>Structural loading considerations</li>
              <li>Health and safety during installation</li>
            </ul>
            
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Free Site Survey</h3>
              <p className="text-blue-700">
                We offer free site surveys to assess your flat roof installation needs and 
                provide accurate, no-obligation quotes. Contact us today to schedule your survey.
              </p>
            </div>
            
            <h3>Maintenance and Longevity:</h3>
            <p>
              Proper maintenance is key to extending the life of your flat roof. We recommend:
            </p>
            <ul>
              <li>Regular inspections (at least twice a year)</li>
              <li>Cleaning gutters and drainage systems</li>
              <li>Checking for signs of damage or wear</li>
              <li>Addressing any issues promptly</li>
              <li>Scheduling professional maintenance visits</li>
            </ul>
            
            <h3>Warranty and Guarantees:</h3>
            <p>
              We stand behind our work with comprehensive warranties on both materials and 
              installation. Most of our flat roof installations come with 10-15 year guarantees, 
              giving you peace of mind about your investment.
            </p>
          </div>
        </div>
      </section>

      <SwindonServicesNav />
      <SwindonServiceAreas />
    </>
  );
}