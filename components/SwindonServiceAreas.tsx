'use client';

import Link from 'next/link';

const swindonAreas = [
  { name: 'Old Town', description: 'Flat roof services in Old Town, Swindon' },
  { name: 'Wroughton', description: 'Flat roof services in Wroughton, Swindon' },
  { name: 'Stratton', description: 'Flat roof services in Stratton, Swindon' },
  { name: 'West Swindon', description: 'Flat roof services in West Swindon' },
  { name: 'Highworth', description: 'Flat roof services in Highworth' },
  { name: 'Haydon Wick', description: 'Flat roof services in Haydon Wick, Swindon' },
];

export default function SwindonServiceAreas() {
  return (
    <section className="bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Areas We Serve in Swindon
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {swindonAreas.map((area) => (
            <div
              key={area.name}
              className="p-4 bg-white rounded-lg shadow-sm border border-gray-200"
            >
              <h3 className="font-semibold text-gray-800 mb-2">{area.name}</h3>
              <p className="text-sm text-gray-600 mb-3">{area.description}</p>
              <Link
                href="/swindon/flat-roofing"
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Get a quote for {area.name} →
              </Link>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <p className="text-gray-600">
            We serve all areas of Swindon and the surrounding Wiltshire region. 
            <Link href="/request" className="text-blue-600 hover:text-blue-800 font-medium">
              Contact us for a free quote
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}