import SeoSchema from '../../../components/SeoSchema';
import SwindonServicesNav from '../../../components/SwindonServicesNav';
import SwindonServiceAreas from '../../../components/SwindonServiceAreas';

import { businessInfo } from '../../../components/seo/businessInfo';

export const metadata = {
  title: 'Flat Roof Membranes in Swindon | SN6 Roof Care - Premium Membrane Systems',
  description: 'Expert flat roof membrane installation and repair services in Swindon. EPDM, GRP, PVC, and bituminous membranes. Free quotes and professional installation.',
  keywords: ['flat roof membranes Swindon', 'EPDM installation Swindon', 'GRP roofing Swindon', 'PVC membranes Swindon', 'bituminous membranes Swindon'],
  alternates: {
    canonical: `${businessInfo.baseUrl}/swindon/flat-roof-membranes`,
  },
  openGraph: {
    title: 'Flat Roof Membranes in Swindon | SN6 Roof Care - Premium Membrane Systems',
    description: 'Expert flat roof membrane installation and repair services in Swindon. EPDM, GRP, PVC, and bituminous membranes. Free quotes and professional installation.',
    url: `${businessInfo.baseUrl}/swindon/flat-roof-membranes`,
  },
};

export default function SwindonFlatRoofMembranes() {
  const serviceSchema = {
    serviceType: 'Flat Roof Membranes',
    description: 'Professional flat roof membrane installation and replacement services in Swindon for various membrane types',
  };

  const faqSchema = {
    questions: [
      {
        question: 'What are the best flat roof membranes for Swindon?',
        answer: 'For Swindon\'s climate, EPDM rubber, GRP fiberglass, and high-quality PVC membranes are excellent choices. Each offers different benefits in terms of durability, cost, and maintenance requirements.'
      },
      {
        question: 'How long do flat roof membranes last?',
        answer: 'Quality flat roof membranes typically last 15-30 years depending on the material, installation quality, and maintenance. EPDM can last 20-30 years, GRP 25-30 years, and PVC 20-25 years.'
      },
      {
        question: 'Can you replace just the membrane?',
        answer: 'Yes, in many cases we can replace just the membrane while keeping the existing roof structure. This is often more cost-effective than complete roof replacement, depending on the condition of the underlying structure.'
      },
      {
        question: 'Which membrane is best for flat roofs?',
        answer: 'The best membrane depends on your specific needs. EPDM is excellent for durability and flexibility, GRP offers seamless protection, PVC provides chemical resistance, and bituminous membranes offer cost-effective solutions.'
      },
      {
        question: 'How much does membrane replacement cost?',
        answer: 'Flat roof membrane replacement in Swindon typically costs £1,000 to £6,000 depending on size, membrane type, and complexity. We provide free quotes with transparent pricing.'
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
          <h1>Flat Roof Membranes in Swindon</h1>
          <p>Professional membrane installation and replacement services</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/request" className="btn btn-primary text-lg px-8 py-4">
              Get Membrane Quote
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
            <h2>Expert Flat Roof Membrane Services</h2>
            <p>
              Flat roof membranes are the critical waterproofing layer that protects 
              your property from the elements. Our expert team provides professional 
              membrane installation, replacement, and repair services throughout Swindon, 
              using only the highest quality materials and proven installation techniques.
            </p>
            
            <h3>Types of Flat Roof Membranes We Install:</h3>
            
            <h4>EPDM Rubber Membranes</h4>
            <p>
              EPDM (Ethylene Propylene Diene Monomer) rubber is one of the most popular 
              and reliable flat roof membrane choices. Known for its exceptional durability 
              and weather resistance, EPDM membranes can last 20-30 years with proper 
              installation and maintenance. They are highly flexible, UV-resistant, 
              and can accommodate building movement without cracking.
            </p>
            <p><strong>Benefits:</strong> Excellent durability, flexible, weather-resistant, cost-effective</p>
            
            <h4>GRP Fiberglass Membranes</h4>
            <p>
              Glass Reinforced Plastic (GRP) fiberglass membranes provide a seamless, 
              incredibly strong waterproofing solution. GRP systems are applied as a 
              liquid that cures into a solid, monolithic membrane with no seams or joints 
              that could potentially leak. They offer exceptional strength and longevity.
            </p>
            <p><strong>Benefits:</strong> Seamless application, extremely strong, long-lasting, excellent for complex shapes</p>
            
            <h4>PVC Membranes</h4>
            <p>
              PVC (Polyvinyl Chloride) membranes offer excellent chemical resistance 
              and durability, making them ideal for commercial properties or areas with 
              heavy foot traffic. PVC membranes are fully recyclable and provide superior 
              performance in various weather conditions. They are particularly resistant 
              to UV radiation and chemical exposure.
            </p>
            <p><strong>Benefits:</strong> Chemical resistant, recyclable, excellent for commercial use, UV resistant</p>
            
            <h4>Bituminous Membranes</h4>
            <p>
              Modern bituminous membranes offer enhanced performance over traditional 
              roofing felt. These systems use modified bitumen with improved flexibility, 
              UV protection, and adhesion characteristics. They provide a cost-effective 
              solution for many flat roof applications while maintaining proven performance.
            </p>
            <p><strong>Benefits:</strong> Cost-effective, proven performance, good flexibility, enhanced UV protection</p>
            
            <h3>Membrane Installation Process:</h3>
            <ol>
              <li><strong>Surface Preparation:</strong> Thorough cleaning and preparation of the roof substrate</li>
              <li><strong>Primer Application:</strong> Applying appropriate primers for optimal adhesion</li>
              <li><strong>Membrane Installation:</strong> Professional installation using manufacturer-recommended techniques</li>
              <li><strong>Seam Sealing:</strong> Ensuring all seams and joints are properly sealed</li>
              <li><strong>Flashing Installation:</strong> Installing proper flashings at edges and penetrations</li>
              <li><strong>Quality Inspection:</strong> Comprehensive inspection to ensure watertight integrity</li>
              <li><strong>Cleanup:</strong> Complete site cleanup and removal of all debris</li>
            </ol>
            
            <h3>When to Consider Membrane Replacement:</h3>
            <ul>
              <li>Membrane is 15-20+ years old</li>
              <li>Multiple leaks that can't be effectively repaired</li>
              <li>Extensive membrane damage or deterioration</li>
              <li>Desire to upgrade to modern materials</li>
              <li>Planning major renovations or extensions</li>
              <li>Failed previous repairs</li>
            </ul>
            
            <h3>Membrane Repair Services:</h3>
            <p>
              In some cases, membrane repair may be more cost-effective than complete 
              replacement:
            </p>
            <ul>
              <li>Small punctures or tears</li>
              <li>Failed seams or joints</li>
              <li>Localized membrane damage</li>
              <li>Failed flashings or edges</li>
              <li>Minor membrane deterioration</li>
            </ul>
            
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Free Membrane Assessment</h3>
              <p className="text-blue-700">
                We offer free assessments to evaluate your membrane's condition and 
                recommend the best solution for your needs. Contact us for a consultation.
              </p>
            </div>
            
            <h3>Choosing the Right Membrane:</h3>
            <p>
              Selecting the appropriate membrane depends on several factors:
            </p>
            <ul>
              <li><strong>Roof Size and Shape:</strong> Some membranes work better on complex roof shapes</li>
              <li><strong>Budget:</strong> Different membranes have varying costs and long-term value</li>
              <li><strong>Usage:</strong> Commercial vs. residential, foot traffic, equipment installations</li>
              <li><strong>Climate:</strong> Local weather conditions and UV exposure</li>
              <li><strong>Building Movement:</strong> Flexibility requirements for the membrane</li>
              <li><strong>Maintenance:</strong> Ongoing maintenance requirements and accessibility</li>
            </ul>
            
            <h3>Membrane Maintenance:</h3>
            <p>
              Proper maintenance extends membrane life and performance:
            </p>
            <ul>
              <li>Regular inspections (at least twice a year)</li>
              <li>Cleaning gutters and drainage systems</li>
              <li>Removing debris and standing water</li>
              <li>Checking flashings and seams for damage</li>
              <li>Addressing any issues promptly</li>
              <li>Scheduling professional maintenance visits</li>
            </ul>
            
            <h3>Warranty and Guarantees:</h3>
            <p>
              Our membrane installations come with comprehensive warranties covering 
              both materials and workmanship. Most membrane installations include 10-20 
              year guarantees, providing long-term peace of mind about your investment.
            </p>
            
            <h3>Cost Considerations:</h3>
            <p>
              Membrane costs vary based on several factors:
            </p>
            <ul>
              <li><strong>Membrane Type:</strong> Different materials have varying costs</li>
              <li><strong>Roof Size:</strong> Larger roofs require more materials</li>
              <li><strong>Complexity:</strong> Roof shape and penetrations affect installation</li>
              <li><strong>Removal:</strong> Cost of removing existing membrane</li>
              <li><strong>Preparation:</strong> Substrate preparation requirements</li>
            </ul>
            
            <h3>Environmental Considerations:</h3>
            <p>
              Many modern membranes offer environmental benefits:
            </p>
            <ul>
              <li>Recyclable materials (PVC, some EPDM)</li>
              <li>Energy efficiency through improved insulation</li>
              <li>Reflective membranes that reduce cooling costs</li>
              <li>Long lifespan reduces replacement frequency</li>
              <li>Low-VOC installation methods</li>
            </ul>
          </div>
        </div>
      </section>

      <SwindonServicesNav />
      <SwindonServiceAreas />
    </>
  );
}