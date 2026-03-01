import Link from 'next/link';
import SeoSchema from '../components/SeoSchema';

export const metadata = {
  title: 'Page Not Found - SN6 Roof Care',
  description: 'The page you are looking for does not exist. Return to our homepage for flat roof services in Swindon.',
  alternates: {
    canonical: '/404',
  },
};

export default function NotFound() {
  return (
    <>
      <SeoSchema 
        type="LocalBusiness" 
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: '404 - Page Not Found',
          description: 'The page you are looking for does not exist.',
          url: 'https://sn6roofcare.co.uk/404',
        }} 
      />
      
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Page Not Found</h2>
            <p className="text-gray-600 mb-8">
              The page you are looking for doesn't exist or has been moved.
            </p>
            
            <div className="space-y-4">
              <Link 
                href="/" 
                className="btn btn-primary inline-block w-full"
              >
                Return to Homepage
              </Link>
              <Link 
                href="/swindon/flat-roofing" 
                className="btn btn-secondary inline-block w-full"
              >
                View Our Services
              </Link>
              <Link 
                href="/contact" 
                className="text-blue-600 hover:text-blue-800 inline-block w-full"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}