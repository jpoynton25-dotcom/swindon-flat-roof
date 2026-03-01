import SeoSchema from '../../../components/SeoSchema';
import SwindonServicesNav from '../../../components/SwindonServicesNav';
import SwindonServiceAreas from '../../../components/SwindonServiceAreas';

import { businessInfo } from '../../../components/seo/businessInfo';

export const metadata = {
  title: 'Flat Roof Drainage in Swindon | SN6 Roof Care - Drainage Solutions',
  description: 'Expert flat roof drainage services in Swindon. Drain installation, maintenance, repairs, and ponding water solutions. Free quotes and professional service.',
  keywords: ['flat roof drainage Swindon', 'roof drains Swindon', 'gutter cleaning Swindon', 'drain installation Swindon', 'ponding water solutions Swindon'],
  alternates: {
    canonical: `${businessInfo.baseUrl}/swindon/flat-roof-drainage`,
  },
  openGraph: {
    title: 'Flat Roof Drainage in Swindon | SN6 Roof Care - Drainage Solutions',
    description: 'Expert flat roof drainage services in Swindon. Drain installation, maintenance, repairs, and ponding water solutions. Free quotes and professional service.',
    url: `${businessInfo.baseUrl}/swindon/flat-roof-drainage`,
  },
};

export default function SwindonFlatRoofDrainage() {
  const serviceSchema = {
    serviceType: 'Flat Roof Drainage',
    description: 'Professional flat roof drainage services in Swindon for drain installation, repair, and maintenance',
  };

  const faqSchema = {
    questions: [
      {
        question: 'How many drains does a flat roof need?',
        answer: 'The number of drains needed depends on the roof size, shape, and local building codes. Generally, flat roofs should have adequate drainage to prevent water pooling, with drains placed at low points and spaced appropriately for the roof area.'
      },
      {
        question: 'What types of flat roof drains are available?',
        answer: 'Common flat roof drain types include internal drains, scuppers (edge drains), and siphonic drainage systems. The best type depends on your roof design, building structure, and local climate conditions.'
      },
      {
        question: 'How much does flat roof drainage cost in Swindon?',
        answer: 'Flat roof drainage costs in Swindon typically range from £200 to £2,000 depending on the type of system, number of drains needed, and complexity of installation. We provide free quotes with transparent pricing.'
      },
      {
        question: 'Can you fix clogged roof drains?',
        answer: 'Yes, we can clear clogged roof drains and repair any damage. Regular maintenance helps prevent clogs, but we can address blockages caused by debris, leaves, or ice buildup.'
      },
      {
        question: 'What is the best drainage system for flat roofs?',
        answer: 'The best drainage system depends on your specific roof and building requirements. Internal drains are common for commercial buildings, while scuppers work well for many residential applications. We can recommend the best solution for your needs.'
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
          <h1>Flat Roof Drainage in Swindon</h1>
          <p>Professional drain installation, repair, and maintenance services</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/request" className="btn btn-primary text-lg px-8 py-4">
              Get Drainage Quote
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
            <h2>Expert Flat Roof Drainage Solutions</h2>
            <p>
              Proper drainage is critical for flat roof performance and longevity. 
              Our expert team provides comprehensive flat roof drainage services throughout 
              Swindon, ensuring your roof effectively manages water and prevents damage. 
              We install, repair, and maintain various drainage systems to keep your 
              property protected.
            </p>
            
            <h3>Types of Flat Roof Drainage Systems:</h3>
            
            <h4>Internal Drainage Systems</h4>
            <p>
              Internal drains are installed through the roof membrane and connect to 
              internal piping that carries water away from the building. These systems 
              are commonly used in commercial buildings and provide effective water 
              management without visible external components.
            </p>
            <p><strong>Benefits:</strong> Clean appearance, effective water removal, suitable for large roofs</p>
            
            <h4>Scupper Drainage Systems</h4>
            <p>
              Scuppers are edge drains that allow water to flow off the roof edge into 
              downspouts or drainage channels. They are commonly used on parapet walls 
              and building edges, providing a simple and effective drainage solution.
            </p>
            <p><strong>Benefits:</strong> Simple design, cost-effective, easy maintenance</p>
            
            <h4>Siphonic Drainage Systems</h4>
            <p>
              Siphonic systems use the siphon effect to efficiently remove water from 
              flat roofs. These systems can handle large volumes of water with smaller 
              pipe diameters, making them ideal for large commercial roofs or areas with 
              heavy rainfall.
            </p>
            <p><strong>Benefits:</strong> High capacity, smaller pipes, efficient water removal</p>
            
            <h4>Gutter and Downspout Systems</h4>
            <p>
              Traditional gutter systems collect water from the roof edge and channel 
              it away from the building through downspouts. These systems are commonly 
              used in residential applications and smaller commercial buildings.
            </p>
            <p><strong>Benefits:</strong> Proven technology, cost-effective, easy to maintain</p>
            
            <h3>Drainage System Installation:</h3>
            <ol>
              <li><strong>Site Assessment:</strong> Evaluating roof size, slope, and water flow patterns</li>
              <li><strong>System Design:</strong> Designing appropriate drainage layout and capacity</li>
              <li><strong>Material Selection:</strong> Choosing suitable drain types and materials</li>
              <li><strong>Installation:</strong> Professional installation with proper sealing</li>
              <li><strong>Testing:</strong> Ensuring proper water flow and no leaks</li>
              <li><strong>Inspection:</strong> Final inspection and system verification</li>
            </ol>
            
            <h3>Common Drainage Problems:</h3>
            <ul>
              <li>Clogged drains from debris, leaves, or ice</li>
              <li>Improper roof slope causing water pooling</li>
              <li>Insufficient number of drains for roof size</li>
              <li>Failed seals around drain penetrations</li>
              <li>Corroded or damaged drain components</li>
              <li>Improperly sized drainage systems</li>
              <li>Blocked downspouts or drainage channels</li>
            </ul>
            
            <h3>Drainage Maintenance Services:</h3>
            <p>
              Regular maintenance prevents drainage problems:
            </p>
            <ul>
              <li>Drain cleaning and unclogging</li>
              <li>Inspecting and repairing damaged components</li>
              <li>Clearing gutters and downspouts</li>
              <li>Checking seals and flashings around drains</li>
              <li>Verifying proper water flow</li>
              <li>Winterizing systems to prevent ice damage</li>
            </ul>
            
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Drainage System Assessment</h3>
              <p className="text-blue-700">
                We offer free assessments to evaluate your roof's drainage needs and 
                recommend the best solution for your property. Contact us for a consultation.
              </p>
            </div>
            
            <h3>Signs of Drainage Problems:</h3>
            <ul>
              <li>Water pooling on the roof surface</li>
              <li>Overflowing gutters or downspouts</li>
              <li>Water stains on ceilings or walls</li>
              <li>Visible damage around drain areas</li>
              <li>Ice dams in winter months</li>
              <li>Debris accumulation in drains</li>
              <li>Slow water drainage after rain</li>
            </ul>
            
            <h3>Emergency Drainage Services:</h3>
            <p>
              We provide emergency services for urgent drainage issues:
            </p>
            <ul>
              <li>Emergency drain clearing</li>
              <li>Repairing damaged drainage components</li>
              <li>Addressing water backup situations</li>
              <li>Winter ice dam removal</li>
              <li>Storm damage drainage repair</li>
            </ul>
            
            <h3>Drainage System Benefits:</h3>
            <ul>
              <li>Prevents water damage to roof and building</li>
              <li>Extends roof lifespan by preventing water pooling</li>
              <li>Reduces risk of structural damage</li>
              <li>Prevents mold and mildew growth</li>
              <li>Improves overall roof performance</li>
              <li>Protects building foundation from water damage</li>
            </ul>
            
            <h3>Cost Considerations:</h3>
            <p>
              Drainage system costs vary based on several factors:
            </p>
            <ul>
              <li><strong>System Type:</strong> Different drainage systems have varying costs</li>
              <li><strong>Number of Drains:</strong> More drains increase installation costs</li>
              <li><strong>Roof Size:</strong> Larger roofs require more extensive systems</li>
              <li><strong>Accessibility:</strong> Difficult access can increase labor costs</li>
              <li><strong>Materials:</strong> Quality of materials affects overall cost</li>
              <li><strong>Maintenance:</strong> Ongoing maintenance requirements</li>
            </ul>
            
            <h3>Building Code Compliance:</h3>
            <p>
              All our drainage installations comply with current building regulations:
            </p>
            <ul>
              <li>Proper roof slope requirements</li>
              <li>Adequate drainage capacity calculations</li>
              <li>Appropriate materials and installation methods</li>
              <li>Local building code requirements</li>
              <li>Environmental and runoff considerations</li>
            </ul>
            
            <h3>Preventive Measures:</h3>
            <p>
              Prevent drainage problems with these measures:
            </p>
            <ul>
              <li>Regular drain cleaning and inspection</li>
              <li>Installing leaf guards or screens</li>
              <li>Proper roof maintenance</li>
              <li>Addressing minor issues promptly</li>
              <li>Scheduling professional maintenance visits</li>
              <li>Winter preparation for ice and snow</li>
            </ul>
          </div>
        </div>
      </section>

      <SwindonServicesNav />
      <SwindonServiceAreas />
    </>
  );
}