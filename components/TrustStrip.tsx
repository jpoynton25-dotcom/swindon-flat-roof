import { Shield, Star, Clock, FileText, Award, MapPin } from 'lucide-react';

interface TrustStripProps {
  items?: string[];
}

export function TrustStrip({ items }: TrustStripProps) {
  const defaultItems = [
    'Fully insured',
    '5★ rated',
    'Same-day inspections',
    'Written quote',
    'Warranty included',
    'Local Swindon team'
  ];

  const trustItems = items || defaultItems;

  return (
    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 mt-6">
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
        {trustItems.map((item, index) => {
          const icons = [
            <Shield key="shield" size={20} className="text-green-600" />,
            <Star key="star" size={20} className="text-yellow-500" />,
            <Clock key="clock" size={20} className="text-blue-600" />,
            <FileText key="file" size={20} className="text-purple-600" />,
            <Award key="award" size={20} className="text-orange-500" />,
            <MapPin key="map" size={20} className="text-red-600" />
          ];
          
          return (
            <div key={index} className="flex items-center space-x-2 text-sm text-gray-700">
              {icons[index % icons.length]}
              <span>{item}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}