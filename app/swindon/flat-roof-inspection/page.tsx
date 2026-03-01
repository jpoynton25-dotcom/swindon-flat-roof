import SeoSchema from '../../../components/SeoSchema';
import SwindonServicesNav from '../../../components/SwindonServicesNav';
import SwindonServiceAreas from '../../../components/SwindonServiceAreas';

import { businessInfo } from '../../../components/seo/businessInfo';

export const metadata = {
  title: 'Flat Roof Inspection in Swindon | SN6 Roof Care - Professional Roof Assessments',
  description: 'Expert flat roof inspection services in Swindon. Comprehensive roof assessments, maintenance plans, and preventive care. Free quotes and professional evaluations.',
  keywords: ['flat roof inspection Swindon', 'roof assessment Swindon', 'roof maintenance Swindon', 'professional roof inspection Swindon'],
  alternates: {
    canonical: `${businessInfo.baseUrl}/swindon/flat-roof-inspection`,
  },
  openGraph: {
    title: 'Flat Roof Inspection in Swindon | SN6 Roof Care - Professional Roof Assessments',
    description: 'Expert flat roof inspection services in Swindon. Comprehensive roof assessments, maintenance plans, and preventive care. Free quotes and professional evaluations.',
    url: `${businessInfo.baseUrl}/swindon/flat-roof-inspection`,
  },
};

export default function SwindonFlatRoofInspection() {
  const serviceSchema = {
    serviceType: 'Flat Roof Inspection',
    description: 'Professional flat roof inspection services in Swindon for comprehensive roof assessments and maintenance recommendations',
  };

  const faqSchema = {
    questions: [
      {
        question: 'How often should I get my flat roof inspected in Swindon?',
        answer: 'We recommend flat roof inspections twice a year - once in spring and once in autumn. Additionally, inspections should be scheduled after severe weather events or if you notice any signs of damage or leaks.'
      },
      {
        question: 'What does a flat roof inspection include?',
        answer: 'Our comprehensive inspection includes checking for membrane damage, drainage issues, flashing integrity, ponding water, structural concerns, and potential leak sources. We provide a detailed report with recommendations.'
      },
      {
        question: 'How much does flat roof inspection cost in Swindon?',
        answer: 'Flat roof inspection costs in Swindon typically range from £80 to £200 depending on the size and complexity of your roof. Many inspection fees can be credited toward repair work if needed.'
      },
      {
        question: 'Can you detect leaks during an inspection?',
        answer: 'Yes, our trained inspectors can identify potential leak sources and areas of concern. For hidden leaks, we may use specialized equipment like moisture meters or infrared cameras for accurate detection.'
      },
      {
        question: 'What should I look for before scheduling an inspection?',
        answer: 'Look for signs like water stains on ceilings, damp spots, visible membrane damage, ponding water, cracked flashings, or increased energy bills. These can indicate roof issues that need professional assessment.'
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
          <h1>Flat Roof Inspection in Swindon</h1>
          <p>Comprehensive roof assessments and maintenance recommendations</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/request" className="btn btn-primary text-lg px-8 py-4">
              Schedule Inspection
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
            <h2>Professional Flat Roof Inspection Services</h2>
            <p>
              Regular flat roof inspections are essential for maintaining the integrity 
              and longevity of your roof system. Our expert inspectors provide comprehensive 
              assessments throughout Swindon and the surrounding areas, identifying potential 
              issues before they become costly problems.
            </p>
            
            <h3>Why Regular Inspections Are Important:</h3>
            <ul>
              <li><strong>Early Problem Detection:</strong> Catch issues before they escalate into major repairs</li>
              <li><strong>Preventative Maintenance:</strong> Identify maintenance needs to extend roof life</li>
              <li><strong>Warranty Compliance:</strong> Many roof warranties require regular professional inspections</li>
              <li><strong>Insurance Requirements:</strong> Some insurance policies require documented roof maintenance</li>
              <li><strong>Energy Efficiency:</strong> Properly maintained roofs perform better thermally</li>
              <li><strong>Property Protection:</strong> Prevent water damage to your building and contents</li>
            </ul>
            
            <h3>Our Comprehensive Inspection Process:</h3>
            <ol>
              <li><strong>Visual Assessment:</strong> Complete visual examination of the roof surface</li>
              <li><strong>Membrane Inspection:</strong> Check for tears, punctures, blistering, and deterioration</li>
              <li><strong>Drainage Evaluation:</strong> Assess drainage systems and identify ponding water</li>
              <li><strong>Flashing Inspection:</strong> Examine all flashings, edges, and penetrations</li>
              <li><strong>Structural Check:</strong> Look for signs of structural issues or sagging</li>
              <li><strong>Interior Inspection:</strong> Check for water stains or damage inside the building</li>
              <li><strong>Report Generation:</strong> Detailed report with findings and recommendations</li>
            </ol>
            
            <h3>What We Look For During Inspections:</h3>
            
            <h4>Membrane Condition</h4>
            <p>
              We examine the roofing membrane for signs of wear, damage, or deterioration. 
              This includes checking for punctures, tears, blistering, cracking, and UV 
              damage. Early detection of membrane issues allows for timely repairs that 
              can extend the roof's lifespan significantly.
            </p>
            
            <h4>Drainage Systems</h4>
            <p>
              Proper drainage is crucial for flat roof performance. We inspect all drains, 
              scuppers, and gutters for blockages, damage, or improper installation. We 
              also check for ponding water, which can indicate drainage problems or structural 
              issues that need attention.
            </p>
            
            <h4>Flashings and Edges</h4>
            <p>
              Flashings are critical for preventing water intrusion at roof edges, 
              penetrations, and transitions. We check all flashings for proper installation, 
              sealant integrity, and signs of damage or deterioration that could lead 
              to leaks.
            </p>
            
            <h4>Roof Penetrations</h4>
            <p>
              We inspect all roof penetrations including vents, pipes, and equipment 
              mounts. These areas are common sources of leaks and require proper sealing 
              and maintenance to remain watertight.
            </p>
            
            <h3>Signs You Need an Inspection:</h3>
            <ul>
              <li>Visible damage to the roof surface</li>
              <li>Water stains on ceilings or walls</li>
              <li>Ponding water on the roof</li>
              <li>Increased energy bills</li>
              <li>Recent severe weather events</li>
              <li>Roof is 5+ years old</li>
              <li>Previous roof repairs</li>
              <li>Planning to sell your property</li>
            </ul>
            
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Free Inspection Quote</h3>
              <p className="text-blue-700">
                We offer free quotes for roof inspections and can often credit the inspection 
                fee toward any necessary repairs. Contact us to schedule your assessment.
              </p>
            </div>
            
            <h3>Advanced Inspection Techniques:</h3>
            <p>
              For comprehensive assessments, we use advanced techniques and equipment:
            </p>
            <ul>
              <li><strong>Moisture Meters:</strong> Detect hidden moisture in roof systems</li>
              <li><strong>Infrared Thermography:</strong> Identify temperature variations indicating moisture</li>
              <li><strong>Electronic Leak Detection:</strong> Pinpoint exact leak locations</li>
              <li><strong>Drone Inspections:</strong> For hard-to-reach or large roof areas</li>
            </ul>
            
            <h3>Inspection Frequency Recommendations:</h3>
            <p>
              The frequency of inspections depends on several factors:
            </p>
            <ul>
              <li><strong>New Roofs:</strong> Annual inspection for the first 2-3 years</li>
              <li><strong>Mature Roofs:</strong> Bi-annual inspections (spring and autumn)</li>
              <li><strong>Commercial Roofs:</strong> Quarterly inspections due to higher usage</li>
              <li><strong>After Severe Weather:</strong> Immediate inspection following storms</li>
              <li><strong>Before Winter:</strong> Essential for seasonal preparation</li>
            </ul>
            
            <h3>What You Receive:</h3>
            <p>
              After each inspection, you'll receive:
            </p>
            <ul>
              <li>Detailed written report with findings</li>
              <li>Photographic documentation of issues</li>
              <li>Priority-based repair recommendations</li>
              <li>Estimated costs for necessary repairs</li>
              <li>Maintenance schedule suggestions</li>
              <li>Warranty compliance documentation</li>
            </ul>
            
            <h3>Benefits of Professional Inspections:</h3>
            <ul>
              <li>Extended roof lifespan through preventative maintenance</li>
              <li>Reduced emergency repair costs</li>
              <li>Improved energy efficiency</li>
              <li>Protection against water damage</li>
              <li>Peace of mind knowing your roof's condition</li>
              <li>Documentation for insurance and warranty purposes</li>
            </ul>
            
            <h3>Scheduling Your Inspection:</h3>
            <p>
              We offer flexible scheduling to accommodate your needs. Inspections typically 
              take 1-3 hours depending on the size and complexity of your roof. We'll work 
              with you to find a convenient time that minimizes disruption to your daily 
              activities.
            </p>
          </div>
        </div>
      </section>

      <SwindonServicesNav />
      <SwindonServiceAreas />
    </>
  );
}