import { Phone, MessageCircle } from 'lucide-react';
import { trackCallClick, trackWhatsAppClick } from '../lib/analytics';

interface StickyCallBarProps {
  phone: string;
  whatsapp?: string;
}

export function StickyCallBar({ phone, whatsapp }: StickyCallBarProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50 md:hidden">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">
              Need urgent help? Call now for same-day service
            </p>
            <p className="text-xs text-gray-500">
              Free quote • No obligation
            </p>
          </div>
          <div className="flex space-x-2">
            <a
              href={`tel:${phone}`}
              aria-label={`Call ${phone} for flat roof services`}
              className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-red-700 transition-colors"
            >
              <Phone size={16} />
              <span>Call Now</span>
            </a>
            {whatsapp && (
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Message us on WhatsApp`}
                className="flex items-center space-x-2 bg-white text-red-600 border-2 border-red-600 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-red-50 transition-colors"
              >
                <MessageCircle size={16} />
                <span>WhatsApp</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}