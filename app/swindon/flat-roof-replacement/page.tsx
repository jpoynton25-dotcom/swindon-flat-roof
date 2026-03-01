import SeoSchema from '../../../components/SeoSchema';
import SwindonServicesNav from '../../../components/SwindonServicesNav';
import SwindonServiceAreas from '../../../components/SwindonServiceAreas';

import { businessInfo } from '../../../components/seo/businessInfo';

export const metadata = {
  title: 'Flat Roof Replacement in Swindon | SN6 Roof Care - Complete Roof Solutions',
  description: 'Expert flat roof replacement services in Swindon. Complete roof removal, new installation, and modern materials. Free quotes and professional workmanship.',
  keywords: ['flat roof replacement Swindon', 'new flat roof Swindon', 'roof removal Swindon', 'complete roof replacement Swindon'],
  alternates: {
    canonical: `${businessInfo.baseUrl}/swindon/flat-roof-replacement`,
  },
  openGraph: {
    title: 'Flat Roof Replacement in Swindon | SN6 Roof Care - Complete Roof Solutions',
    description: 'Expert flat roof replacement services in Swindon. Complete roof removal, new installation, and modern materials. Free quotes and professional workmanship.',
    url: `${businessInfo.baseUrl}/swindon/flat-roof-replacement`,
  },
};

export default function SwindonFlatRoofReplacement() {
  const serviceSchema = {
    serviceType: 'Flat Roof Replacement',
    description: 'Professional flat roof replacement services in Swindon for complete roof removal and installation',
  };

  const faqSchema = {
    questions: [
      {
        question: 'When should I replace my flat roof in Swindon?',
        answer: 'Consider roof replacement if your flat roof is over 15-20 years old, has multiple leaks, shows significant wear, or has failed repairs. Signs include ponding water, extensive cracking, or deteriorated membranes.'
      },
      {
        question: 'How much does flat roof replacement cost in Swindon?',
        answer: 'Flat roof replacement costs in Swindon typically range from £2,000 to £10,000 depending on size, materials, and complexity. We provide free quotes with transparent pricing and financing options.'
      },
      {
        question: 'How long does flat roof replacement take?',
        answer: 'Most flat roof replacements take 2-5 days depending on the size and complexity. Weather conditions can affect timing, and we ensure proper installation and testing before completion.'
      },
      {
        question: 'Can I replace my flat roof with a different material?',
        answer: 'Yes, we can replace your existing flat roof with modern materials like EPDM, GRP fiberglass, or PVC membranes. We\'ll recommend the best option based on your needs and budget.'
      },
      {
        question: 'Do I need planning permission for roof replacement?',
        answer: 'Roof replacement typically doesn\'t require planning permission unless you\'re changing the roof structure or materials significantly. We can advise on any specific requirements for your property.'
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
          <h1>Flat Roof Replacement in Swindon</h1>
          <p>Complete roof removal and installation services</p>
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
            <h2>Complete Flat Roof Replacement Services</h2>
            <p>
              When your flat roof has reached the end of its lifespan or has sustained 
              significant damage, a complete replacement is often the most cost-effective 
              and reliable solution. Our expert team provides comprehensive flat roof 
              replacement services throughout Swindon, ensuring your property is protected 
              with a modern, durable roofing system.
            </p>
            
            <h3>When to Consider Roof Replacement:</h3>
            <ul>
              <li>Roof is 15-20+ years old</li>
              <li>Multiple leaks that can't be effectively repaired</li>
              <li>Extensive membrane damage or deterioration</li>
              <li>Structural issues with the roof deck</li>
              <li>Repeated repair failures</li>
              <li>Desire to upgrade to modern materials</li>
              <li>Planning major renovations or extensions</li>
            </ul>
            
            <h3>The Replacement Process:</h3>
            <ol>
              <li><strong>Assessment:</strong> Thorough inspection to determine the best replacement approach</li>
              <li><strong>Removal:</strong> Safe and efficient removal of existing roofing materials</li>
              <li><strong>Inspection:</strong> Evaluation of roof deck and structural components</li>
              <li><strong>Repairs:</strong> Any necessary structural repairs or improvements</li>
              <li><strong>Installation:</strong> Professional installation of new roofing system</li>
              <li><strong>Testing:</strong> Comprehensive testing to ensure watertight integrity</li>
              <li><strong>Cleanup:</strong> Complete site cleanup and debris removal</li>
            </ol>
            
            <h3>Benefits of Modern Roof Replacement:</h3>
            <ul>
              <li><strong>Enhanced Durability:</strong> Modern materials last 20-30 years</li>
              <li><strong>Improved Insulation:</strong> Better thermal performance and energy efficiency</li>
              <li><strong>Increased Property Value:</strong> Modern roof systems enhance property appeal</li>
              <li><strong>Reduced Maintenance:</strong> High-quality materials require less ongoing care</li>
              <li><strong>Better Warranty Coverage:</strong> Comprehensive manufacturer warranties</li>
              <li><strong>Improved Drainage:</strong> Modern systems with superior water management</li>
            </ul>
            
            <h3>Material Options for Replacement:</h3>
            
            <h4>EPDM Rubber Replacement</h4>
            <p>
              Replacing old roofing with EPDM rubber provides exceptional durability and 
              weather resistance. EPDM systems are highly flexible, UV-resistant, and can 
              accommodate building movement without cracking. Ideal for properties in 
              Swindon's variable climate conditions.
            </p>
            
            <h4>GRP Fiberglass Replacement</h4>
            <p>
              GRP fiberglass replacement offers a seamless, incredibly strong solution that 
              outperforms traditional roofing materials. The seamless nature eliminates 
              potential leak points, and the material's strength makes it resistant to 
              damage from foot traffic or weather events.
            </p>
            
            <h4>Modern Bituminous Systems</h4>
            <p>
              Upgrading to modern bituminous membranes provides improved performance over 
              older systems. Enhanced UV protection, better flexibility, and improved 
              adhesion characteristics make modern bituminous systems a reliable choice 
              for many properties.
            </p>
            
            <h4>PVC Membrane Replacement</h4>
            <p>
              PVC replacement systems offer excellent chemical resistance and durability, 
              making them ideal for commercial properties or areas with heavy usage. PVC 
              roofs are fully recyclable and provide excellent long-term performance.
            </p>
            
            <h3>Structural Considerations:</h3>
            <p>
              During replacement, we assess and address any structural concerns:
            </p>
            <ul>
              <li>Roof deck condition and integrity</li>
              <li>Load-bearing capacity for new materials</li>
              <li>Proper drainage and fall requirements</li>
              <li>Flashings and edge details</li>
              <li>Insulation and vapor barrier needs</li>
            </ul>
            
            <h3>Cost Considerations:</h3>
            <p>
              Flat roof replacement costs vary based on several factors:
            </p>
            <ul>
              <li><strong>Size:</strong> Larger roofs require more materials and labor</li>
              <li><strong>Material Choice:</strong> Different materials have varying costs</li>
              <li><strong>Complexity:</strong> Roof shape, penetrations, and access affect pricing</li>
              <li><strong>Structural Work:</strong> Any necessary repairs or modifications</li>
              <li><strong>Removal and Disposal:</strong> Costs for removing old materials</li>
            </ul>
            
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Free Replacement Assessment</h3>
              <p className="text-blue-700">
                We offer free assessments to evaluate your roof's condition and provide 
                accurate replacement quotes. Contact us to schedule your consultation.
              </p>
            </div>
            
            <h3>Planning and Permissions:</h3>
            <p>
              Most roof replacements don't require planning permission, but we can advise 
              on any specific requirements for your property. We ensure all work complies 
              with building regulations and industry standards.
            </p>
            
            <h3>Minimizing Disruption:</h3>
            <p>
              We understand that roof replacement can be disruptive. Our team works 
              efficiently to minimize impact on your daily activities:
            </p>
            <ul>
              <li>Scheduled work to minimize noise during business hours</li>
              <li>Protective coverings for vehicles and property</li>
              <li>Efficient removal and installation processes</li>
              <li>Complete cleanup and debris removal</li>
              <li>Clear communication throughout the project</li>
            </ul>
            
            <h3>Warranty and Guarantees:</h3>
            <p>
              Our roof replacements come with comprehensive warranties covering both 
              materials and workmanship. Most replacements include 10-20 year guarantees, 
              providing long-term peace of mind about your investment.
            </p>
          </div>
        </div>
      </section>

      <SwindonServicesNav />
      <SwindonServiceAreas />
    </>
  );
}