'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CallCTA } from './CallCTA';
import { businessInfo } from './seo/businessInfo';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Link href="/" className="text-2xl font-bold text-gray-800 hover:text-blue-600 transition-colors">
              Swindon Flat Roof
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              <Link href="/swindon/flat-roofing" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                Services
              </Link>
              <Link href="/areas" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                Areas
              </Link>
              <Link href="/how-it-works" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                How It Works
              </Link>
              <Link href="/faq" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                FAQ
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
                Contact
              </Link>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            {/* Primary CTA */}
            <Link 
              href="/request" 
              className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors font-semibold shadow-md"
            >
              Get Free Quote
            </Link>

            {/* Call CTA */}
            <div className="hidden lg:flex">
              <CallCTA 
                variant="inline" 
                phone={businessInfo.phone} 
                whatsapp={businessInfo.whatsapp}
                showLabels={false}
              />
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md hover:bg-gray-100"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3 pb-4">
              <Link 
                href="/swindon/flat-roofing" 
                className="text-gray-600 hover:text-blue-600 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              <Link 
                href="/areas" 
                className="text-gray-600 hover:text-blue-600 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Areas
              </Link>
              <Link 
                href="/how-it-works" 
                className="text-gray-600 hover:text-blue-600 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                How It Works
              </Link>
              <Link 
                href="/faq" 
                className="text-gray-600 hover:text-blue-600 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                FAQ
              </Link>
              <Link 
                href="/contact" 
                className="text-gray-600 hover:text-blue-600 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
            
            <div className="border-t border-gray-200 pt-4">
              <CallCTA 
                variant="inline" 
                phone={businessInfo.phone} 
                whatsapp={businessInfo.whatsapp}
                showLabels={false}
              />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}