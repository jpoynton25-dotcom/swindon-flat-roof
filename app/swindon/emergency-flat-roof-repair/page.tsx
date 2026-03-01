import SeoSchema from '../../../components/SeoSchema';
import SwindonServicesNav from '../../../components/SwindonServicesNav';
import SwindonServiceAreas from '../../../components/SwindonServiceAreas';

import { businessInfo } from '../../../components/seo/businessInfo';

export const metadata = {
  title: 'Emergency Flat Roof Repair in Swindon | SN6 Roof Care - 24/7 Service',
  description: 'Expert emergency flat roof repair services in Swindon. 24/7 fast response, leak detection, and emergency repairs. Free quotes and professional service.',
  keywords: ['emergency flat roof repair Swindon', '24/7 roof repair Swindon', 'emergency roof leak Swindon', 'urgent roof repair Swindon'],
  alternates: {
    canonical: `${businessInfo.baseUrl}/swindon/emergency-flat-roof-repair`,
  },
  openGraph: {
    title: 'Emergency Flat Roof Repair in Swindon | SN6 Roof Care - 24/7 Service',
    description: 'Expert emergency flat roof repair services in Swindon. 24/7 fast response, leak detection, and emergency repairs. Free quotes and professional service.',
    url: `${businessInfo.baseUrl}/swindon/emergency-flat-roof-repair`,
  },
};

export default function SwindonEmergencyFlatRoofRepair() {
  const serviceSchema = {
    serviceType: 'Emergency Flat Roof Repair',
    description: '24/7 emergency flat roof repair services in Swindon for immediate response and protection',
  };

  const faqSchema = {
    questions: [
      {
        question: 'How quickly can you respond to emergency roof repairs in Swindon?',
        answer: 'We offer 24/7 emergency response with typical arrival times of 2-4 hours for urgent situations. For life-threatening emergencies, we prioritize immediate response.'
      },
      {
        question: 'What constitutes a roof emergency?',
        answer: 'Roof emergencies include active water leaks during rain, significant structural damage, storm damage, fallen trees on the roof, or any situation where immediate action is needed to prevent further damage to your property.'
      },
      {
        question: 'Do you provide temporary roof protection?',
        answer: 'Yes, we provide emergency tarping and temporary protection to prevent further water damage until permanent repairs can be made. This is often crucial for protecting your property and contents.'
      },
      {
        question: 'Are emergency services more expensive?',
        answer: 'Emergency services may include after-hours premiums, but we provide transparent pricing and work with you to find the most cost-effective solution. Many emergency fees can be credited toward permanent repairs.'
      },
      {
        question: 'Can you work with insurance companies?',
        answer: 'Yes, we work directly with insurance companies and can provide detailed documentation, photos, and estimates to support your insurance claim for storm or emergency damage.'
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
          <h1>Emergency Flat Roof Repair in Swindon</h1>
          <p>24/7 fast response for urgent roof problems</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/request" className="btn btn-primary text-lg px-8 py-4">
              Emergency Service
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
            <h2>24/7 Emergency Flat Roof Repair Services</h2>
            <p>
              Roof emergencies don't wait for business hours, and neither do we. Our 
              expert team provides 24/7 emergency flat roof repair services throughout 
              Swindon and the surrounding areas. Whether it's storm damage, sudden leaks, 
              or structural issues, we're here to protect your property and provide 
              immediate solutions.
            </p>
            
            <h3>Emergency Roof Situations We Handle:</h3>
            <ul>
              <li><strong>Active Water Leaks:</strong> Immediate response to prevent water damage</li>
              <li><strong>Storm Damage:</strong> Wind, hail, or debris damage requiring urgent attention</li>
              <li><strong>Structural Damage:</strong> Sagging, collapse, or compromised roof integrity</li>
              <li><strong>Tree Damage:</strong> Fallen trees or branches on the roof</li>
              <li><strong>Severe Membrane Damage:</strong> Large tears, punctures, or membrane failure</li>
              <li><strong>Drainage Emergencies:</strong> Clogged drains causing immediate water backup</li>
              <li><strong>Fire Damage:</strong> Emergency repairs following fire damage</li>
              <li><strong>Ice Dams:</strong> Winter emergencies caused by ice buildup</li>
            </ul>
            
            <h3>Our Emergency Response Process:</h3>
            <ol>
              <li><strong>Immediate Assessment:</strong> Rapid evaluation of the emergency situation</li>
              <li><strong>Safety First:</strong> Ensuring the safety of occupants and property</li>
              <li><strong>Temporary Protection:</strong> Installing emergency tarping or covers</li>
              <li><strong>Damage Documentation:</strong> Photographing and documenting the damage</li>
              <li><strong>Emergency Repairs:</strong> Making immediate repairs to stop leaks or damage</li>
              <li><strong>Permanent Solution Planning:</strong> Planning for complete repairs</li>
              <li><strong>Follow-up Service:</strong> Scheduling permanent repairs as needed</li>
            </ol>
            
            <h3>Emergency Tarping Services:</h3>
            <p>
              Emergency tarping is often the first line of defense against further 
              damage:
            </p>
            <ul>
              <li>Professional-grade tarps for maximum protection</li>
              <li>Secure installation to withstand wind and weather</li>
              <li>Custom fitting for your specific roof configuration</li>
              <li>Temporary but reliable protection until permanent repairs</li>
              <li>Insurance company approved installation methods</li>
            </ul>
            
            <h3>Storm Damage Response:</h3>
            <p>
              After severe weather, we provide comprehensive storm damage services:
            </p>
            <ul>
              <li>Immediate damage assessment and safety evaluation</li>
              <li>Emergency repairs to prevent further damage</li>
              <li>Complete roof inspection for hidden damage</li>
              <li>Insurance claim documentation and support</li>
              <li>Coordination with insurance adjusters</li>
              <li>Permanent repair planning and execution</li>
            </ul>
            
            <div className="mt-8 p-6 bg-red-50 rounded-lg border-l-4 border-red-500">
              <h3 className="text-xl font-semibold text-red-800 mb-2">24/7 Emergency Response</h3>
              <p className="text-red-700">
                Roof emergencies can happen at any time. We offer 24/7 emergency response 
                throughout Swindon. Call us immediately if you have a roof emergency 
                to prevent further damage to your property.
              </p>
            </div>
            
            <h3>What to Do in a Roof Emergency:</h3>
            <ol>
              <li><strong>Ensure Safety:</strong> Evacuate the area if there's structural danger</li>
              <li><strong>Contain Water:</strong> Use buckets, towels, or containers to catch leaks</li>
              <li><strong>Protect Belongings:</strong> Move valuables away from leak areas</li>
              <li><strong>Document Damage:</strong> Take photos for insurance purposes</li>
              <li><strong>Call for Help:</strong> Contact us immediately for emergency assistance</li>
              <li><strong>Stay Safe:</strong> Avoid walking on damaged areas</li>
            </ol>
            
            <h3>Insurance Claim Assistance:</h3>
            <p>
              We work with all major insurance companies to help with your claim:
            </p>
            <ul>
              <li>Detailed damage documentation with photos</li>
              <li>Professional estimates for repairs</li>
              <li>Coordination with insurance adjusters</li>
              <li>Direct billing to insurance companies when possible</li>
              <li>Advocacy during the claims process</li>
              <li>Quality repairs that meet insurance requirements</li>
            </ul>
            
            <h3>After-Hours Service Areas:</h3>
            <p>
              Our emergency services cover Swindon and surrounding areas:
            </p>
            <ul>
              <li>Swindon town center and all districts</li>
              <li>Old Town, Wroughton, Stratton</li>
              <li>West Swindon, Highworth, Haydon Wick</li>
              <li>Surrounding Wiltshire areas</li>
              <li>Commercial and industrial areas</li>
              <li>Residential neighborhoods</li>
            </ul>
            
            <h3>Emergency vs. Scheduled Repairs:</h3>
            <p>
              Understanding the difference helps you know when to call:
            </p>
            <ul>
              <li><strong>Emergency:</strong> Active leaks, structural damage, storm damage</li>
              <li><strong>Scheduled:</strong> Routine maintenance, minor repairs, planned replacements</li>
              <li><strong>Urgent:</strong> Significant damage that should be addressed within 24-48 hours</li>
            </ul>
            
            <h3>Cost of Emergency Services:</h3>
            <p>
              Emergency service costs vary based on:
            </p>
            <ul>
              <li>Time of day (after-hours premiums)</li>
              <li>Severity of the emergency</li>
              <li>Required materials and labor</li>
              <li>Accessibility of the damage</li>
              <li>Need for temporary vs. permanent repairs</li>
            </ul>
            
            <h3>Preventing Roof Emergencies:</h3>
            <p>
              While emergencies can't always be prevented, these steps help:
            </p>
            <ul>
              <li>Regular roof inspections and maintenance</li>
              <li>Keeping gutters and drains clear</li>
              <li>Addressing minor issues promptly</li>
              <li>Trimming trees near your roof</li>
              <li>Winter preparation for ice and snow</li>
              <li>Storm preparedness planning</li>
            </ul>
            
            <h3>Our Emergency Guarantee:</h3>
            <p>
              When you call us for an emergency, you can expect:
            </p>
            <ul>
              <li>Fast response times</li>
              <li>Professional assessment and care</li>
              <li>Transparent pricing</li>
              <li>Quality temporary and permanent repairs</li>
              <li>Insurance claim support</li>
              <li>Follow-up to ensure your satisfaction</li>
            </ul>
          </div>
        </div>
      </section>

      <SwindonServicesNav />
      <SwindonServiceAreas />
    </>
  );
}