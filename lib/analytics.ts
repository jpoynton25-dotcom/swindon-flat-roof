export interface TrackEventOptions {
  category?: string;
  label?: string;
  value?: number;
}

export function trackEvent(name: string, options: TrackEventOptions = {}) {
  // Log to console for development - ready to plug into GA later
  console.log('Event tracked:', {
    name,
    ...options,
    timestamp: new Date().toISOString()
  });

  // Ready for Google Analytics integration
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', name, {
      event_category: options.category || 'conversion',
      event_label: options.label,
      value: options.value
    });
  }
}

export function trackCallClick(phone: string) {
  trackEvent('call_click', {
    category: 'conversion',
    label: phone,
    value: 1
  });
}

export function trackWhatsAppClick() {
  trackEvent('whatsapp_click', {
    category: 'conversion',
    label: 'whatsapp',
    value: 1
  });
}