import React from 'react';

interface CaseStudy {
  title: string;
  location: string;
  description: string;
  service: string;
}

const caseStudies: CaseStudy[] = [
  {
    title: 'Residential Repair - Old Town',
    location: 'Old Town, Swindon',
    description: 'Emergency leak repair for a detached house with EPDM membrane damage. Completed within 4 hours of call.',
    service: 'Leak Repair'
  },
  {
    title: 'Commercial Replacement - West Swindon',
    location: 'West Swindon',
    description: 'Complete flat roof replacement for office building with GRP fiberglass system. 15-year warranty provided.',
    service: 'Roof Replacement'
  },
  {
    title: 'Conservatory Installation - Stratton',
    location: 'Stratton, Swindon',
    description: 'New conservatory flat roof installation with insulated GRP system. Perfect integration with existing property.',
    service: 'Roof Installation'
  }
];

export default function SwindonCaseStudies() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Recent Swindon Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {caseStudies.map((study, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h3 className="font-semibold text-gray-800 mb-2 text-lg">{study.title}</h3>
              <div className="text-sm text-gray-600 mb-3">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                  {study.location}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-4">{study.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{study.service}</span>
                <span className="text-xs text-gray-400">Completed</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}