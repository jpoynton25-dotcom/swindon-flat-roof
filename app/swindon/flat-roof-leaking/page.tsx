import SeoSchema from '../../../components/SeoSchema';
import SwindonServicesNav from '../../../components/SwindonServicesNav';
import SwindonServiceAreas from '../../../components/SwindonServiceAreas';

import { businessInfo } from '../../../components/seo/businessInfo';

export const metadata = {
  title: 'Flat Roof Leaking in Swindon | SN6 Roof Care - Fast Leak Solutions',
  description: 'Expert flat roof leaking services in Swindon. Fast leak detection, emergency repairs, and long-lasting solutions. Free quotes and professional workmanship.',
  keywords: ['flat roof leaking Swindon', 'roof leak detection Swindon', 'emergency roof repair Swindon', 'professional leak repair Swindon'],
  alternates: {
    canonical: `${businessInfo.baseUrl}/swindon/flat-roof-leaking`,
  },
  openGraph: {
    title: 'Flat Roof Leaking in Swindon | SN6 Roof Care - Fast Leak Solutions',
    description: 'Expert flat roof leaking services in Swindon. Fast leak detection, emergency repairs, and long-lasting solutions. Free quotes and professional workmanship.',
    url: `${businessInfo.baseUrl}/swindon/flat-roof-leaking`,
  },
};

export default function SwindonFlatRoofLeaking() {
  const serviceSchema = {
    serviceType: 'Flat Roof Leaking',
    description: 'Professional flat roof leak detection and repair services in Swindon for permanent solutions',
  };

  const faqSchema = {
    questions: [
      {
        question: 'How do I know if my flat roof is leaking?',
        answer: 'Signs of a leaking flat roof include water stains on ceilings or walls, damp insulation, visible water dripping during rain, mold or mildew growth, musty odors, and visible damage to the roof surface. If you notice any of these signs, contact us for a professional assessment.'
      },
      {
        question: 'Can you find the source of a roof leak?',
        answer: 'Yes, our trained technicians use specialized techniques and equipment to accurately locate leak sources, even when the entry point is different from where water appears inside. We use moisture meters, infrared cameras, and electronic leak detection for precise identification.'
      },
      {
        question: 'How quickly should I address a roof leak?',
        answer: 'Roof leaks should be addressed as soon as possible to prevent further damage. Even small leaks can cause significant structural damage, mold growth, and increased repair costs if left untreated. We offer fast response times for leak repairs.'
      },
      {
        question: 'What causes flat roof leaks?',
        answer: 'Common causes include membrane punctures from foot traffic or debris, failed or deteriorated flashings, clogged or damaged drainage systems, seam failures in roofing membranes, cracked or damaged roof edges, ponding water causing membrane degradation, and age-related membrane deterioration.'
      },
      {
        question: 'Can a leaking roof be repaired or does it need replacement?',
        answer: 'Most leaking roofs can be repaired without full replacement. We assess the extent of damage and recommend the most cost-effective solution. Repairs are typically sufficient for localized damage, while replacement may be needed for extensive damage or very old roofs.'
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
          <h1>Flat Roof Leaking in Swindon</h1>
          <p>Expert leak detection and permanent repair solutions</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/request" className="btn btn-primary text-lg px-8 py-4">
              Emergency Leak Repair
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
            <h2>Expert Flat Roof Leak Detection and Repair</h2>
            <p>
              A leaking flat roof can cause significant damage to your property if 
              not addressed promptly. Our expert team provides professional leak detection 
              and repair services throughout Swindon, using advanced techniques to 
              accurately locate and permanently fix leaks before they cause extensive 
              damage.
            </p>
            
            <h3>Signs Your Flat Roof is Leaking:</h3>
            <ul>
              <li>Water stains on ceilings or walls</li>
              <li>Damp or wet insulation in the roof</li>
              <li>Visible water dripping during rain</li>
              <li>Mold or mildew growth</li>
              <li>Musty odors in the building</li>
              <li>Increased energy bills</li>
              <li>Visible damage to roof surface</li>
              <li>Ponding water on the roof</li>
            </ul>
            
            <h3>Our Leak Detection Process:</h3>
            <ol>
              <li><strong>Visual Inspection:</strong> Comprehensive examination of the roof surface</li>
              <li><strong>Moisture Testing:</strong> Using specialized equipment to detect hidden moisture</li>
              <li><strong>Infrared Thermography:</strong> Identifying temperature variations indicating moisture</li>
              <li><strong>Electronic Leak Detection:</strong> Precise location of leak sources</li>
              <li><strong>Water Testing:</strong> Controlled water testing to confirm leak locations</li>
              <li><strong>Interior Inspection:</strong> Checking for water damage inside the building</li>
              <li><strong>Report Generation:</strong> Detailed findings and repair recommendations</li>
            </ol>
            
            <h3>Advanced Leak Detection Methods:</h3>
            
            <h4>Moisture Meters</h4>
            <p>
              We use specialized moisture meters to detect hidden moisture in roof 
              systems. This non-invasive method helps identify areas of water intrusion 
              that may not be visible on the surface, allowing for targeted repairs 
              without unnecessary roof damage.
            </p>
            
            <h4>Infrared Thermography</h4>
            <p>
              Infrared cameras detect temperature variations that indicate moisture 
              presence. This advanced technology allows us to quickly scan large roof 
              areas and identify potential leak sources with high accuracy, even in 
              complex roofing systems.
            </p>
            
            <h4>Electronic Leak Detection</h4>
            <p>
              For precise leak location, we use electronic leak detection equipment 
              that can pinpoint exact leak sources, even in multi-layered roofing 
              systems. This ensures repairs are targeted and effective, minimizing 
              disruption to your roof.
            </p>
            
            <h4>Water Testing</h4>
            <p>
              In some cases, controlled water testing helps confirm leak locations. 
              We use careful, targeted water application to identify exactly where 
              water is entering the roof system, ensuring accurate repair placement.
            </p>
            
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">24/7 Leak Detection</h3>
              <p className="text-blue-700">
                Roof leaks can happen at any time. We offer 24/7 emergency leak detection 
                and repair services throughout Swindon. Call us immediately if you 
                discover a leak to prevent further damage.
              </p>
            </div>
            
            <h3>Common Leak Sources:</h3>
            <ul>
              <li><strong>Membrane Punctures:</strong> Holes or tears from foot traffic or debris</li>
              <li><strong>Failed Seams:</strong> Separated or deteriorated membrane seams</li>
              <li><strong>Damaged Flashings:</strong> Failed seals around roof edges and penetrations</li>
              <li><strong>Clogged Drains:</strong> Blocked drainage systems causing water backup</li>
              <li><strong>Ponding Water:</strong> Standing water that degrades the membrane</li>
              <li><strong>Roof Penetrations:</strong> Poorly sealed vents, pipes, or equipment mounts</li>
              <li><strong>Edge Damage:</strong> Cracked or deteriorated roof edges and perimeters</li>
              <li><strong>Age-Related Deterioration:</strong> General membrane degradation over time</li>
            </ul>
            
            <h3>Leak Repair Solutions:</h3>
            <ul>
              <li><strong>Membrane Patching:</strong> Repairing punctures and tears in roofing membranes</li>
              <li><strong>Seam Re-sealing:</strong> Re-sealing failed seams and joints</li>
              <li><strong>Flashing Replacement:</strong> Replacing damaged or deteriorated flashings</li>
              <li><strong>Drain Clearing:</strong> Clearing and repairing clogged or damaged drains</li>
              <li><strong>Edge Repair:</strong> Fixing damaged roof edges and perimeters</li>
              <li><strong>Penetration Sealing:</strong> Re-sealing around vents, pipes, and equipment</li>
              <li><strong>Temporary Protection:</strong> Emergency tarping for severe damage</li>
              <li><strong>Complete Repairs:</strong> Full repair solutions for extensive damage</li>
            </ul>
            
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
              <li>Regular cleaning to remove debris</li>
            </ul>
            
            <h3>Emergency Leak Services:</h3>
            <p>
              We provide 24/7 emergency services for urgent leak situations:
            </p>
            <ul>
              <li>Immediate response for active leaks</li>
              <li>Emergency tarping and temporary protection</li>
              <li>Fast leak detection and repair</li>
              <li>Coordination with insurance companies</li>
              <li>Damage assessment and documentation</li>
              <li>Permanent repair planning</li>
            </ul>
            
            <h3>Cost of Leak Repairs:</h3>
            <p>
              Leak repair costs vary based on several factors:
            </p>
            <ul>
              <li>Size and complexity of the repair</li>
              <li>Location of the leak</li>
              <li>Accessibility of the repair area</li>
              <li>Materials required for the repair</li>
              <li>Emergency service requirements</li>
              <li>Extent of water damage</li>
            </ul>
            
            <h3>Why Choose Our Leak Services:</h3>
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
          </div>
        </div>
      </section>

      <SwindonServicesNav />
      <SwindonServiceAreas />
    </>
  );
}