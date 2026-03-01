import { X, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

interface UrgencyBannerProps {
  message?: string;
  dismissKey?: string;
  duration?: number;
}

export function UrgencyBanner({ 
  message = "Swindon: Same-day leak inspections available — Call now", 
  dismissKey = "urgency-banner-dismissed",
  duration = 24 
}: UrgencyBannerProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const dismissedAt = localStorage.getItem(dismissKey);
    if (dismissedAt) {
      const now = Date.now();
      const hoursSinceDismissed = (now - parseInt(dismissedAt)) / (1000 * 60 * 60);
      
      if (hoursSinceDismissed < duration) {
        setIsVisible(false);
      }
    }
  }, [dismissKey, duration]);

  const handleDismiss = () => {
    localStorage.setItem(dismissKey, Date.now().toString());
    setIsVisible(false);
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="bg-red-600 text-white py-2 px-4 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Clock size={16} />
          <span className="text-sm font-medium">{message}</span>
        </div>
        <button
          onClick={handleDismiss}
          aria-label="Dismiss banner"
          className="text-white hover:text-gray-200 transition-colors"
        >
          <X size={20} />
        </button>
      </div>
    </div>
  );
}