'use client';

import Link from 'next/link';

const swindonServices = [
  { href: '/swindon/flat-roofing', title: 'Flat Roof Installation' },
  { href: '/swindon/flat-roof-repair', title: 'Flat Roof Repair' },
  { href: '/swindon/flat-roof-replacement', title: 'Flat Roof Replacement' },
  { href: '/swindon/commercial-flat-roofing', title: 'Commercial Flat Roofing' },
  { href: '/swindon/flat-roof-inspection', title: 'Flat Roof Inspection' },
  { href: '/swindon/flat-roof-leak-repair', title: 'Flat Roof Leak Repair' },
  { href: '/swindon/flat-roof-membranes', title: 'Flat Roof Membranes' },
  { href: '/swindon/flat-roof-drainage', title: 'Flat Roof Drainage' },
  { href: '/swindon/emergency-flat-roof-repair', title: 'Emergency Flat Roof Repair' },
  { href: '/swindon/flat-roof-replacement-cost', title: 'Flat Roof Replacement Cost' },
  { href: '/swindon/garage-flat-roof-repair', title: 'Garage Flat Roof Repair' },
  { href: '/swindon/flat-roof-leaking', title: 'Flat Roof Leaking' },
  { href: '/swindon/conservatory-flat-roof-replacement', title: 'Conservatory Flat Roof Replacement' },
];

export default function SwindonServicesNav() {
  return (
    <section className="bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Swindon Flat Roof Services
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {swindonServices.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="block p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200"
            >
              <h3 className="font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-sm text-gray-600">
                Professional {service.title.toLowerCase()} services in Swindon
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}