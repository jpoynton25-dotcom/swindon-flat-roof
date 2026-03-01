import { PoundSterling, AlertCircle } from 'lucide-react';

interface PriceGuidanceProps {
  title?: string;
  ranges?: Array<{
    service: string;
    price: string;
    description?: string;
  }>;
}

export function PriceGuidance({ 
  title = "Price Guidance",
  ranges = [
    {
      service: "Small Flat Roof Repair",
      price: "From £150",
      description: "Minor leaks, small punctures, or damaged seams"
    },
    {
      service: "Medium Flat Roof Repair", 
      price: "From £300",
      description: "Larger damaged areas, multiple leaks, or membrane issues"
    },
    {
      service: "Full Flat Roof Replacement",
      price: "From £800",
      description: "Complete membrane replacement with new materials"
    }
  ]
}: PriceGuidanceProps) {
  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 md:p-8 mt-8">
      <div className="flex items-center space-x-3 mb-4">
        <PoundSterling size={24} className="text-green-600" />
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
      </div>
      
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {ranges.map((range, index) => (
          <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-white/50">
            <h3 className="font-semibold text-gray-900 mb-2">{range.service}</h3>
            <div className="text-2xl font-bold text-green-600 mb-2">{range.price}</div>
            {range.description && (
              <p className="text-sm text-gray-600">{range.description}</p>
            )}
          </div>
        ))}
      </div>
      
      <div className="flex items-start space-x-3 bg-white rounded-lg p-4 border border-green-200">
        <AlertCircle size={20} className="text-green-600 mt-0.5 flex-shrink-0" />
        <div>
          <p className="text-sm font-medium text-gray-900 mb-1">Important Note:</p>
          <p className="text-sm text-gray-600">
            Most repairs are quoted after we see photos of your roof. Prices shown are typical starting ranges. 
            Your exact quote will be provided after our inspection, with no hidden fees or surprises.
          </p>
        </div>
      </div>
    </div>
  );
}