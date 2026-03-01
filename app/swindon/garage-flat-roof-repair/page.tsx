import SeoSchema from '../../../components/SeoSchema';
import SwindonServicesNav from '../../../components/SwindonServicesNav';
import SwindonServiceAreas from '../../../components/SwindonServiceAreas';

import { businessInfo } from '../../../components/seo/businessInfo';

export const metadata = {
  title: 'Garage Flat Roof Repair in Swindon | SN6 Roof Care - Fast, Reliable Service',
  description: 'Expert garage flat roof repair services in Swindon. Fast response, leak detection, and professional repairs for garage roofs. Free quotes and local expertise.',
  keywords: ['garage flat roof repair Swindon', 'garage roof leak Swindon', 'garage roof maintenance Swindon', 'professional garage roof repair Swindon'],
  alternates: {
    canonical: `${businessInfo.baseUrl}/swindon/garage-flat-roof-repair`,
  },
  openGraph: {
    title: 'Garage Flat Roof Repair in Swindon | SN6 Roof Care - Fast, Reliable Service',
    description: 'Expert garage flat roof repair services in Swindon. Fast response, leak detection, and professional repairs for garage roofs. Free quotes and local expertise.',
    url: `${businessInfo.baseUrl}/swindon/garage-flat-roof-repair`,
  },
};

export default function SwindonGarageFlatRoofRepair() {
  const serviceSchema = {
    serviceType: 'Garage Flat Roof Repair',
    description: 'Professional garage flat roof repair services in Swindon for detached and attached garages',
  };

  const faqSchema = {
    questions: [
      {
        question: 'How much does garage roof repair cost in Swindon?',
        answer: 'Garage roof repair costs in Swindon typically range from £150 to £800 depending on the size of the garage, extent of damage, and materials needed. Small repairs start around £150, while larger repairs can range from £400-£800.'
      },
      {
        question: 'Can you repair a garage roof without replacing it?',
        answer: 'Yes, most garage roof issues can be repaired without full replacement. Common repairs include patching leaks, replacing damaged sections, repairing flashings, and addressing drainage issues. We\'ll assess your roof and recommend the most cost-effective solution.'
      },
      {
        question: 'How long does garage roof repair take?',
        answer: 'Most garage roof repairs take 1-2 days depending on the extent of damage. Small repairs can often be completed in a few hours, while larger repairs may require a full day. We work efficiently to minimize disruption to your use of the garage.'
      },
      {
        question: 'Do I need planning permission for garage roof repair?',
        answer: 'Most garage roof repairs don\'t require planning permission as they\'re considered maintenance. However, if you\'re making structural changes or significantly altering the roof design, you may need approval. We can advise on your specific situation.'
      },
      {
        question: 'What causes garage roof leaks?',
        answer: 'Common causes include membrane damage from foot traffic or debris, failed flashings around edges and penetrations, clogged or damaged drainage systems, ponding water, age-related deterioration, and poor initial installation.'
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
          <h1>Garage Flat Roof Repair in Swindon</h1>
          <p>Fast, affordable repairs for detached and attached garages</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/request" className="btn btn-primary text-lg px-8 py-4">
              Get Garage Quote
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
            <h2>Expert Garage Flat Roof Repair Services</h2>
            <p>
              Your garage protects your vehicle and valuable belongings, so a leaking 
              or damaged roof can cause significant problems. Our expert team provides 
              professional garage flat roof repair services throughout Swindon, offering 
              fast, affordable solutions to keep your garage watertight and secure.
            </p>
            
            <h3>Types of Garage Roof Repairs We Provide:</h3>
            <ul>
              <li><strong>Leak Repairs:</strong> Patching holes, tears, and membrane damage</li>
              <li><strong>Flashing Repairs:</strong> Fixing damaged or deteriorated flashings</li>
              <li><strong>Drainage Repairs:</strong> Clearing and repairing clogged or damaged drains</li>
              <li><strong>Edge Repairs:</strong> Repairing damaged roof edges and perimeters</li>
              <li><strong>Membrane Repairs:</strong> Replacing damaged sections of roofing membrane</li>
              <li><strong>Structural Repairs:</strong> Addressing underlying structural issues</li>
            </ul>
            
            <h3>Common Garage Roof Problems:</h3>
            <ul>
              <li>Water leaks during rain</li>
              <li>Membrane punctures from foot traffic or debris</li>
              <li>Failed or deteriorated flashings</li>
              <li>Clogged or damaged drainage systems</li>
              <li>Ponding water on the roof surface</li>
              <li>Cracked or damaged roof edges</li>
              <li>Age-related membrane deterioration</li>
              <li>Poor initial installation</li>
            </ul>
            
            <h3>Garage Roof Repair Process:</h3>
            <ol>
              <li><strong>Inspection:</strong> Thorough assessment of the roof condition</li>
              <li><strong>Problem Identification:</strong> Locating the source of leaks or damage</li>
              <li><strong>Repair Planning:</strong> Determining the best repair method</li>
              <li><strong>Surface Preparation:</strong> Cleaning and preparing the repair area</li>
              <li><strong>Repair Execution:</strong> Applying appropriate repair materials</li>
              <li><strong>Testing:</strong> Ensuring the repair is watertight</li>
              <li><strong>Cleanup:</strong> Leaving your garage clean and tidy</li>
            </ol>
            
            <h3>Repair vs. Replacement:</h3>
            <p>
              In most cases, garage roof repairs are more cost-effective than replacement:
            </p>
            <ul>
              <li><strong>Minor Damage:</strong> Small punctures, tears, or localized damage</li>
              <li><strong>Failed Flashings:</strong> Damaged edges or penetrations</li>
              <li><strong>Drainage Issues:</strong> Clogged or damaged drainage systems</li>
              <li><strong>Age 10-15 Years:</strong> Roofs in fair condition with specific problems</li>
            </ul>
            <p>
              Replacement may be recommended for:
            </p>
            <ul>
              <li>Extensive membrane damage</li>
              <li>Multiple leaks that can't be effectively repaired</li>
              <li>Roofs over 15-20 years old</li>
              <li>Structural issues requiring major repairs</li>
            </ul>
            
            <div className="mt-8 p-6 bg-blue-50 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-800 mb-2">Free Garage Roof Assessment</h3>
              <p className="text-blue-700">
                We offer free assessments to evaluate your garage roof's condition 
                and provide accurate repair quotes. Contact us to schedule your inspection.
              </p>
            </div>
            
            <h3>Garage Roof Materials We Work With:</h3>
            <ul>
              <li><strong>Bituminous Felt:</strong> Traditional roofing felt systems</li>
              <li><strong>EPDM Rubber:</strong> Modern rubber membrane systems</li>
              <li><strong>GRP Fiberglass:</strong> Glass-reinforced plastic systems</li>
              <li><strong>PVC Membranes:</strong> Polyvinyl chloride systems</li>
              <li><strong>Torch-on Systems:</strong> Modified bitumen systems</li>
            </ul>
            
            <h3>Preventing Future Garage Roof Problems:</h3>
            <p>
              Regular maintenance helps extend your garage roof's life:
            </p>
            <ul>
              <li>Regular inspections (at least twice a year)</li>
              <li>Keeping gutters and drains clear</li>
              <li>Removing debris and standing water</li>
              <li>Checking flashings and edges for damage</li>
              <li>Addressing minor issues promptly</li>
              <li>Avoiding unnecessary foot traffic on the roof</li>
            </ul>
            
            <h3>Cost Considerations:</h3>
            <p>
              Garage roof repair costs vary based on several factors:
            </p>
            <ul>
              <li><strong>Size of Garage:</strong> Larger garages require more materials</li>
              <li><strong>Extent of Damage:</strong> More extensive damage increases costs</li>
              <li><strong>Roof Material:</strong> Different materials have varying repair costs</li>
              <li><strong>Accessibility:</strong> Easy access reduces labor costs</li>
              <li><strong>Additional Work:</strong> Structural repairs or drainage improvements</li>
            </ul>
            
            <h3>Signs You Need Garage Roof Repair:</h3>
            <ul>
              <li>Visible water stains on garage walls or floor</li>
              <li>Damp or wet insulation in the roof</li>
              <li>Visible damage to the roof surface</li>
              <li>Mold or mildew growth</li>
              <li>Musty odors in the garage</li>
              <li>Ponding water on the roof</li>
              <li>Cracked or damaged roof edges</li>
              <li>Failed or deteriorated flashings</li>
            </ul>
            
            <h3>Benefits of Professional Garage Roof Repair:</h3>
            <ul>
              <li>Prevents further water damage to your garage</li>
              <li>Protects your vehicle and stored belongings</li>
              <li>Extends the life of your garage roof</li>
              <li>More cost-effective than replacement in most cases</li>
              <li>Professional workmanship with warranties</li>
              <li>Quick turnaround time</li>
              <li>Peace of mind knowing your garage is protected</li>
            </ul>
            
            <h3>Warranty and Guarantees:</h3>
            <p>
              Our garage roof repairs come with comprehensive warranties covering 
              both materials and workmanship. Most repairs include 1-3 year guarantees, 
              providing peace of mind about the quality of our work.
            </p>
            
            <h3>Scheduling Your Repair:</h3>
            <p>
              We offer flexible scheduling to accommodate your needs. Most garage 
              roof repairs can be completed in 1-2 days, and we work efficiently 
              to minimize disruption to your use of the garage. We'll coordinate 
              with you to find the best time for your repair.
            </p>
          </div>
        </div>
      </section>

      <SwindonServicesNav />
      <SwindonServiceAreas />
    </>
  );
}