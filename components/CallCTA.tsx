import { Phone, MessageCircle } from 'lucide-react';
import { trackCallClick, trackWhatsAppClick } from '../lib/analytics';

interface CallCTAProps {
  variant?: 'hero' | 'inline' | 'footer';
  phone: string;
  whatsapp?: string;
  showLabels?: boolean;
}

export function CallCTA({ 
  variant = 'hero', 
  phone, 
  whatsapp, 
  showLabels = true 
}: CallCTAProps) {
  const isHero = variant === 'hero';
  const isFooter = variant === 'footer';
  
  const buttonClasses = {
    primary: isHero 
      ? 'bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 text-lg shadow-lg transform transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-300'
      : isFooter
      ? 'bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 text-base shadow-lg'
      : 'bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 text-base shadow-lg',
    secondary: isHero
      ? 'bg-white hover:bg-gray-50 text-red-600 font-bold py-4 px-8 text-lg shadow-lg border-2 border-red-600 transform transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-red-300'
      : isFooter
      ? 'bg-white hover:bg-gray-50 text-red-600 font-bold py-3 px-6 text-base shadow-lg border-2 border-red-600'
      : 'bg-white hover:bg-gray-50 text-red-600 font-bold py-3 px-6 text-base shadow-lg border-2 border-red-600'
  };

  return (
    <div className={`space-y-4 ${isHero ? 'text-center' : ''}`}>
      <div className={`flex ${isHero ? 'justify-center space-x-4' : 'flex-col sm:flex-row gap-3'}`}>
        <a
          href={`tel:${phone}`}
          aria-label={`Call ${phone} for flat roof services`}
          className={buttonClasses.primary}
        >
          <div className="flex items-center justify-center space-x-2">
            <Phone size={20} />
            <span>Call Now</span>
          </div>
        </a>
        
        {whatsapp && (
          <a
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Message us on WhatsApp`}
            className={buttonClasses.secondary}
          >
            <div className="flex items-center justify-center space-x-2">
              <MessageCircle size={20} />
              <span>WhatsApp</span>
            </div>
          </a>
        )}
      </div>
      
      {showLabels && (
        <p className={`text-sm ${isHero ? 'text-gray-600' : 'text-gray-500'} text-center`}>
          Free quote • Same-day slots • No obligation
        </p>
      )}
    </div>
  );
}