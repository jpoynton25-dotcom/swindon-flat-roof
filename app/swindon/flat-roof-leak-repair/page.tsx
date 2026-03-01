import SeoSchema from '../../../components/SeoSchema';
import SwindonServicesNav from '../../../components/SwindonServicesNav';
import SwindonServiceAreas from '../../../components/SwindonServiceAreas';

import { businessInfo } from '../../../components/seo/businessInfo';

export const metadata = {
  title: 'Flat Roof Leak Repair in Swindon | SN6 Roof Care - Fast, Reliable Service',
  description: 'Expert flat roof leak repair services in Swindon. Fast leak detection, emergency repairs, and long-lasting solutions. Free quotes and professional workmanship.',
  keywords: ['flat roof leak repair Swindon', 'roof leak detection Swindon', 'emergency roof repair Swindon', 'professional leak repair Swindon'],
  alternates: {
    canonical: `${businessInfo.baseUrl}/swindon/flat-roof-leak-repair`,
  },
  openGraph: {
    title: 'Flat Roof Leak Repair in Swindon | SN6 Roof Care - Fast, Reliable Service',
    description: 'Expert flat roof leak repair services in Swindon. Fast leak detection, emergency repairs, and long-lasting solutions. Free quotes and professional workmanship.',
    url: `${businessInfo.baseUrl}/swindon/flat-roof-leak-repair`,
  },
};

export default function SwindonFlatRoofLeakRepair() {
  const serviceSchema = {
    serviceType: 'Flat Roof Leak Repair',
    description: 'Fast, reliable flat roof leak repair services in Swindon for emergency and scheduled repairs',
  };

  const faqSchema = {
    questions: [
      {
        question: 'How quickly can you respond to roof leaks in Swindon?',
        answer: 'We offer emergency response for roof leaks in Swindon, often within 2-4 hours. For non-emergency repairs, we typically schedule within 24-48 hours.'
      },
      {
        question: 'How much does flat roof leak repair cost in Swindon?',
        answer: 'Flat roof leak repair costs in Swindon typically range from £150 to £800 depending on the severity and location of the leak. We provide free quotes with no obligation.'
      },
      {
        question: 'Can you find the source of a leak?',
        answer: 'Yes, our trained technicians use specialized techniques and equipment to accurately locate leak sources, even when the entry point is different from where water appears inside.'
      },
      {
        question: 'How long do leak repairs last?',
        answer: 'Our leak repairs are designed to be permanent solutions using high-quality materials. Most repairs come with a 1-3 year warranty and can last 5-10 years or more with proper maintenance.'
      },
      {
        question: 'Should I repair or replace a leaking roof?',
        answer: 'This depends on the roof\'s age, condition, and extent of damage. We\'ll assess your roof and recommend the most cost-effective solution, whether it\'s repair or replacement.'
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
          <h1>Flat Roof Leak Repair in Swindon</h1>
          <p>Fast, reliable leak detection and repair services</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/request" className="btn btn-primary text-lg px-8 py-4">
              Emergency Repair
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
            <h2>Expert Flat Roof Leak Repair Services</h2>
            <p>
              Roof leaks can cause significant damage if not addressed quickly. Our 
              expert team provides fast, reliable flat roof leak repair services throughout 
              Swindon and the surrounding areas. We specialize in accurately locating 
              leak sources and providing permanent solutions to protect your property.
            </p>
            
            <h3>Common Causes of Flat Roof Leaks:</h3>
            <ul>
              <li>Membrane punctures from foot traffic or debris</li>
              <li>Failed or deteriorated flashings</li>
              <li>Clogged or damaged drainage systems</li>
              <li>Seam failures in roofing membranes</li>
              <li>Cracked or damaged roof edges</li>
              <li>Ponding water causing membrane degradation</li>
              <li>Poor installation or workmanship</li>
              <li>Age-related membrane deterioration</li>
            </ul>
            
            <h3>Our Leak Repair Process:</h3>
            <ol>
              <li><strong>Leak Assessment:</strong> Thorough inspection to identify the source</li>
              <li><strong>Source Location:</strong> Using specialized techniques to pinpoint the leak</li>
              <li><strong>Repair Planning:</strong> Determining the best repair method</li>
              <li><strong>Surface Preparation:</strong> Cleaning and preparing the repair area</li>
              <li><strong>Repair Execution:</strong> Applying appropriate repair materials</li>
              <li><strong>Testing:</strong> Ensuring the repair is watertight</li>
              <li><strong>Cleanup:</strong> Leaving your property clean and tidy</li>
            </ol>
            
            <h3>Leak Detection Methods:</h3>
            
            <h4>Visual Inspection</h4>
            <p>
              Our trained technicians perform comprehensive visual inspections to identify 
              obvious signs of damage, membrane deterioration, and potential leak sources. 
              This includes checking flashings, seams, drains, and roof penetrations.
            </p>
            
            <h4>Moisture Testing</h4>
            <p>
              We use specialized moisture meters to detect hidden moisture in roof 
              systems. This helps identify areas of water intrusion that may not be 
              visible on the surface, allowing for targeted repairs.
            </p>
            
            <h4>Infrared Thermography</h4>
            <p>
              Infrared cameras can detect temperature variations that indicate moisture 
              presence. This non-invasive method helps locate leaks quickly and accurately, 
              especially in large roof areas or complex systems.
            </p>
            
            <h4>Electronic Leak Detection</h4>
            <p>
              For precise leak location, we use electronic leak detection equipment 
              that can pinpoint exact leak sources, even in multi-layered roofing systems. 
              This ensures repairs are targeted and effective.
            </p>
            
            <h3>Types of Leak Repairs We Provide:</h3>
            <ul>
              <li><strong>Membrane Puncture Repair:</strong> Patching holes and tears in roofing membranes</li>
              <li><strong>Seam Repair:</strong> Re-sealing failed seams and joints</li>
              <li><strong>Flashing Repair:</strong> Fixing damaged or deteriorated flashings</li>
              <li><strong>Drain Repair:</strong> Clearing and repairing clogged or damaged drains</li>
              <li><strong>Edge Repair:</strong> Fixing damaged roof edges and perimeters</li>
              <li><strong>Penetration Repair:</strong> Sealing around vents, pipes, and equipment</li>
            </ul>
            
            <h3>Emergency Leak Services:</h3>
            <p>
              We understand that roof leaks can't wait. Our emergency services include:
            </p>
            <ul>
              <li>24/7 emergency response availability</li>
              <li>Same-day service for urgent leaks</li>
              <li>Temporary leak protection when needed</li>
              <li>Emergency tarping for severe damage</li>
              <li>Coordination with insurance companies</li>
            </ul>
            
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">24/7 Emergency Service</h3>
              <p className="text-blue-700">
                Roof leaks can happen at any time. We offer 24/7 emergency response 
                throughout Swindon. Call us immediately if you discover a leak to 
                prevent further damage.
              </p>
            </div>
            
            <h3>Preventing Future Leaks:</h3>
            <p>
              After repairing your leak, we provide recommendations to prevent future 
              issues:
            </p>
            <ul>
              <li>Regular roof inspections and maintenance</li>
              <li>Keeping drains and gutters clear</li>
              <li>Addressing minor issues promptly</li>
              <li>Proper roof access and safety measures</li>
              <li>Timely replacement of aging roofing materials</li>
            </ul>
            
            <h3>Signs of a Roof Leak:</h3>
            <ul>
              <li>Water stains on ceilings or walls</li>
              <li>Damp or wet insulation</li>
              <li>Visible water dripping during rain</li>
              <li>Mold or mildew growth</li>
              <li>Musty odors in the building</li>
              <li>Increased energy bills</li>
              <li>Visible damage to roof surface</li>
              <li>Ponding water on the roof</li>
            </ul>
            
            <h3>Why Choose Our Leak Repair Services:</h3>
            <ul>
              <li>Fast response times for emergency leaks</li>
              <li>Accurate leak detection using advanced techniques</li>
              <li>Permanent repair solutions</li>
              <li>Experienced, certified technicians</li>
              <li>Quality materials and workmanship</li>
              <li>Competitive pricing with no hidden fees</li>
              <li>Free quotes and consultations</li>
              <li>Local business with excellent reputation</li>
            </ul>
            
            <h3>Warranty and Guarantees:</h3>
            <p>
              Our leak repairs come with comprehensive warranties covering both materials 
              and workmanship. Most repairs include 1-3 year guarantees, providing peace 
              of mind about the quality of our work.
            </p>
            
            <h3>Cost Considerations:</h3>
            <p>
              Leak repair costs vary based on several factors:
            </p>
            <ul>
              <li>Size and complexity of the repair</li>
              <li>Location of the leak</li>
              <li>Accessibility of the repair area</li>
              <li>Materials required for the repair</li>
              <li>Emergency service requirements</li>
            </ul>
          </div>
        </div>
      </section>

      <SwindonServicesNav />
      <SwindonServiceAreas />
    </>
  );
}