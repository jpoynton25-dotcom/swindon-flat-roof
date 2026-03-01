import SeoSchema from '../../../components/SeoSchema';
import SwindonServicesNav from '../../../components/SwindonServicesNav';
import SwindonServiceAreas from '../../../components/SwindonServiceAreas';

import { businessInfo } from '../../../components/seo/businessInfo';

export const metadata = {
  title: 'Conservatory Flat Roof Replacement in Swindon | SN6 Roof Care - New Roofs & Extensions',
  description: 'Expert conservatory flat roof replacement services in Swindon. New conservatory roofs, extensions, conversions, and upgrades. Free quotes and professional installation.',
  keywords: ['conservatory flat roof replacement Swindon', 'conservatory roof Swindon', 'conservatory extension Swindon', 'new conservatory roof Swindon'],
  alternates: {
    canonical: `${businessInfo.baseUrl}/swindon/conservatory-flat-roof-replacement`,
  },
  openGraph: {
    title: 'Conservatory Flat Roof Replacement in Swindon | SN6 Roof Care - New Roofs & Extensions',
    description: 'Expert conservatory flat roof replacement services in Swindon. New conservatory roofs, extensions, conversions, and upgrades. Free quotes and professional installation.',
    url: `${businessInfo.baseUrl}/swindon/conservatory-flat-roof-replacement`,
  },
};

export default function SwindonConservatoryFlatRoofReplacement() {
  const serviceSchema = {
    serviceType: 'Conservatory Flat Roof Replacement',
    description: 'Professional conservatory flat roof replacement services in Swindon for new roofs and upgrades',
  };

  const faqSchema = {
    questions: [
      {
        question: 'How much does conservatory roof replacement cost in Swindon?',
        answer: 'Conservatory roof replacement costs in Swindon typically range from £2,000 to £8,000 depending on the size of the conservatory, materials chosen, and complexity of the installation. We provide free quotes with transparent pricing.'
      },
      {
        question: 'What materials are best for conservatory roofs?',
        answer: 'For conservatory roofs in Swindon, GRP fiberglass, EPDM rubber, and high-quality bituminous membranes are excellent choices. Each offers different benefits in terms of durability, insulation, and maintenance requirements. We can recommend the best option for your specific needs.'
      },
      {
        question: 'Do I need planning permission for conservatory roof replacement?',
        answer: 'Most conservatory roof replacements don\'t require planning permission as they\'re considered maintenance or improvement. However, if you\'re significantly changing the roof design or materials, you may need approval. We can advise on your specific project requirements.'
      },
      {
        question: 'How long does conservatory roof replacement take?',
        answer: 'Most conservatory roof replacements take 1-3 days depending on the size and complexity. Weather conditions can affect timing, and we ensure proper installation and testing before completion. We work efficiently to minimize disruption to your use of the conservatory.'
      },
      {
        question: 'Can I upgrade my conservatory roof for better insulation?',
        answer: 'Yes, we can upgrade your conservatory roof with improved insulation materials and modern roofing systems that provide better thermal performance. This can make your conservatory more comfortable year-round and reduce energy costs.'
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
          <h1>Conservatory Flat Roof Replacement in Swindon</h1>
          <p>Professional roof upgrades and complete system replacements</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/request" className="btn btn-primary text-lg px-8 py-4">
              Get Conservatory Quote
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
            <h2>Expert Conservatory Flat Roof Replacement Services</h2>
            <p>
              Your conservatory should be a comfortable, usable space year-round. 
              If your conservatory roof is leaking, poorly insulated, or showing 
              signs of age, a replacement can transform your space into a comfortable 
              extension of your home. Our expert team provides professional conservatory 
              flat roof replacement services throughout Swindon, using only the highest 
              quality materials and proven installation techniques.
            </p>
            
            <h3>Types of Conservatory Roof Replacements:</h3>
            <ul>
              <li><strong>Complete Roof Replacement:</strong> Full removal and installation of new roofing system</li>
              <li><strong>Roof Upgrade:</strong> Upgrading to better-insulated or more durable materials</li>
              <li><strong>Leak Repair and Replacement:</strong> Addressing specific problem areas</li>
              <li><strong>Insulation Upgrade:</strong> Improving thermal performance of existing roof</li>
              <li><strong>Material Change:</strong> Changing from polycarbonate to solid roofing</li>
            </ul>
            
            <h3>Available Conservatory Roof Materials:</h3>
            
            <h4>GRP Fiberglass Roofs</h4>
            <p>
              GRP (Glass Reinforced Plastic) fiberglass roofs provide a seamless, 
              incredibly strong solution for conservatories. They offer excellent 
              insulation properties, are completely watertight, and can be finished 
              to match your existing roof. GRP roofs are ideal for creating a warm, 
              comfortable conservatory space.
            </p>
            <p><strong>Benefits:</strong> Excellent insulation, seamless construction, long-lasting, weatherproof</p>
            
            <h4>EPDM Rubber Roofs</h4>
            <p>
              EPDM rubber roofing provides exceptional durability and weather resistance 
              for conservatories. These systems are highly flexible, UV-resistant, 
              and can accommodate building movement without cracking. EPDM roofs are 
              ideal for Swindon's variable weather conditions.
            </p>
            <p><strong>Benefits:</strong> Flexible, weather-resistant, durable, cost-effective</p>
            
            <h4>Modern Bituminous Systems</h4>
            <p>
              Upgraded bituminous roofing systems offer enhanced performance over 
              traditional felt. These systems provide excellent waterproofing and can 
              be finished with various topcoats for improved appearance and UV protection.
            </p>
            <p><strong>Benefits:</strong> Proven performance, cost-effective, good durability</p>
            
            <h4>Insulated Roof Panels</h4>
            <p>
              Modern insulated roof panels provide excellent thermal performance, 
              transforming your conservatory into a comfortable year-round space. 
              These systems combine waterproofing with high levels of insulation.
            </p>
            <p><strong>Benefits:</strong> Superior insulation, comfortable temperature, energy efficient</p>
            
            <h3>The Replacement Process:</h3>
            <ol>
              <li><strong>Assessment:</strong> Thorough inspection to determine the best replacement approach</li>
              <li><strong>Removal:</strong> Safe and efficient removal of existing roofing materials</li>
              <li><strong>Inspection:</strong> Evaluation of conservatory structure and framework</li>
              <li><strong>Repairs:</strong> Any necessary structural repairs or improvements</li>
              <li><strong>Installation:</strong> Professional installation of new roofing system</li>
              <li><strong>Finishing:</strong> Interior and exterior finishing touches</li>
              <li><strong>Testing:</strong> Comprehensive testing to ensure watertight integrity</li>
              <li><strong>Cleanup:</strong> Complete site cleanup and debris removal</li>
            </ol>
            
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Free Conservatory Assessment</h3>
              <p className="text-blue-700">
                We offer free assessments to evaluate your conservatory roof's condition 
                and provide accurate replacement quotes. Contact us to schedule your 
                consultation.
              </p>
            </div>
            
            <h3>Benefits of Conservatory Roof Replacement:</h3>
            <ul>
              <li><strong>Improved Comfort:</strong> Better insulation for year-round usability</li>
              <li><strong>Energy Efficiency:</strong> Reduced heating costs and improved thermal performance</li>
              <li><strong>Increased Property Value:</strong> Modern roof systems enhance property appeal</li>
              <li><strong>Reduced Maintenance:</strong> High-quality materials require less ongoing care</li>
              <li><strong>Better Weather Protection:</strong> Superior waterproofing and weather resistance</li>
              <li><strong>Enhanced Appearance:</strong> Modern finishes that complement your home</li>
              <li><strong>Quieter Environment:</strong> Reduced noise from rain and wind</li>
            </ul>
            
            <h3>When to Consider Roof Replacement:</h3>
            <ul>
              <li>Roof is 10-15+ years old</li>
              <li>Conservatory is too hot in summer or too cold in winter</li>
              <li>Visible leaks or water damage</li>
              <li>Condensation problems</li>
              <li>Discoloration or deterioration of roofing materials</li>
              <li>Desire to upgrade insulation or appearance</li>
              <li>Planning to use conservatory more frequently</li>
            </ul>
            
            <h3>Structural Considerations:</h3>
            <p>
              During replacement, we assess and address any structural concerns:
            </p>
            <ul>
              <li>Conservatory frame condition and integrity</li>
              <li>Load-bearing capacity for new materials</li>
              <li>Proper drainage and fall requirements</li>
              <li>Flashings and edge details</li>
              <li>Insulation and vapor barrier needs</li>
              <li>Integration with existing roof</li>
            </ul>
            
            <h3>Cost Considerations:</h3>
            <p>
              Conservatory roof replacement costs vary based on several factors:
            </p>
            <ul>
              <li><strong>Size of Conservatory:</strong> Larger conservatories require more materials</li>
              <li><strong>Material Choice:</strong> Different materials have varying costs</li>
              <li><strong>Complexity:</strong> Conservatory shape and access affect pricing</li>
              <li><strong>Structural Work:</strong> Any necessary repairs or modifications</li>
              <li><strong>Removal and Disposal:</strong> Costs for removing old materials</li>
              <li><strong>Finishing:</strong> Interior and exterior finishing requirements</li>
            </ul>
            
            <h3>Planning and Permissions:</h3>
            <p>
              Most conservatory roof replacements don't require planning permission, 
              but we can advise on any specific requirements for your property. We 
              ensure all work complies with building regulations and industry standards.
            </p>
            
            <h3>Minimizing Disruption:</h3>
            <p>
              We understand that your conservatory is part of your living space. 
              Our team works efficiently to minimize impact:
            </p>
            <ul>
              <li>Scheduled work to minimize noise during preferred hours</li>
              <li>Protective coverings for conservatory contents</li>
              <li>Efficient removal and installation processes</li>
              <li>Complete cleanup and debris removal</li>
              <li>Clear communication throughout the project</li>
            </ul>
            
            <h3>Warranty and Guarantees:</h3>
            <p>
              Our conservatory roof replacements come with comprehensive warranties 
              covering both materials and workmanship. Most replacements include 10-20 
              year guarantees, providing long-term peace of mind about your investment.
            </p>
            
            <h3>Transforming Your Conservatory:</h3>
            <p>
              A new conservatory roof can completely transform your space:
            </p>
            <ul>
              <li>Make it usable year-round</li>
              <li>Reduce temperature extremes</li>
              <li>Lower energy costs</li>
              <li>Improve comfort and enjoyment</li>
              <li>Enhance your home's overall value</li>
              <li>Create a seamless extension of your living space</li>
            </ul>
          </div>
        </div>
      </section>

      <SwindonServicesNav />
      <SwindonServiceAreas />
    </>
  );
}