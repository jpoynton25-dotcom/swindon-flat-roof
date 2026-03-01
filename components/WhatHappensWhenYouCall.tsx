import { Phone, MessageCircle, Clock, FileText } from 'lucide-react';

interface WhatHappensWhenYouCallProps {
  title?: string;
}

export function WhatHappensWhenYouCall({ 
  title = "What happens when you call us?" 
}: WhatHappensWhenYouCallProps) {
  const steps = [
    {
      icon: <Phone size={24} />,
      title: "Quick Questions + Photos",
      description: "We'll ask a few quick questions about your roof issue and request photos to understand the problem."
    },
    {
      icon: <Clock size={24} />,
      title: "Same-Day Inspection",
      description: "If needed, we'll schedule a same-day inspection at your convenience. No pressure, just a professional assessment."
    },
    {
      icon: <FileText size={24} />,
      title: "Fixed Price Quote + Repair",
      description: "You'll receive a clear, fixed-price quote with no hidden fees. If you approve, we can often start the repair immediately."
    }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 md:p-8 mt-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">{title}</h2>
      
      <div className="grid md:grid-cols-3 gap-6">
        {steps.map((step, index) => (
          <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-white/50">
            <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-full mb-4 mx-auto">
              <div className="text-red-600">{step.icon}</div>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">
              Step {index + 1}: {step.title}
            </h3>
            <p className="text-gray-600 text-center text-sm leading-relaxed">
              {step.description}
            </p>
          </div>
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-sm text-gray-600">
          <strong>Response time:</strong> We usually answer in under 2 minutes (8am–6pm)
        </p>
      </div>
    </div>
  );
}