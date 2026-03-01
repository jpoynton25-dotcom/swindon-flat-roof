import { Shield, Award, CreditCard, Camera, UserCheck, MapPin } from 'lucide-react';

interface WhyChooseUsProps {
  title?: string;
  items?: string[];
}

export function WhyChooseUs({ 
  title = "Why homeowners choose us",
  items 
}: WhyChooseUsProps) {
  const defaultItems = [
    'Fully insured for your protection',
    '5★ rated service from satisfied customers',
    'Clear, upfront pricing with no hidden fees',
    'Before & after photos of every repair',
    'No pressure sales - just honest advice',
    'Local Swindon team, serving our community'
  ];

  const whyItems = items || defaultItems;

  const icons = [
    <Shield key="shield" className="text-green-600" />,
    <Award key="award" className="text-yellow-500" />,
    <CreditCard key="credit-card" className="text-blue-600" />,
    <Camera key="camera" className="text-purple-600" />,
    <UserCheck key="user-check" className="text-orange-500" />,
    <MapPin key="map-pin" className="text-red-600" />
  ];

  return (
    <div className="bg-white rounded-xl p-6 md:p-8 mt-8 shadow-sm border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">{title}</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {whyItems.map((item, index) => (
          <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
            <div className="flex-shrink-0 w-6 h-6">
              {icons[index % icons.length]}
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">{item}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          <strong>Ready to get started?</strong> Call us today for a free, no-obligation quote.
        </p>
      </div>
    </div>
  );
}