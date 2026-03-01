'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Swindon Flat Roof</h3>
            <p className="text-gray-400 mb-4">
              Professional flat roof services in Swindon and surrounding areas. 
              Fast, reliable, and affordable solutions for all your flat roof needs.
            </p>
            <div className="space-y-2">
              <p className="text-gray-400">📞 01793 123456</p>
              <p className="text-gray-400">📧 info@swindonflatroof.co.uk</p>
              <p className="text-gray-400">📍 Swindon, SN6</p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/swindon/flat-roofing" className="hover:text-white transition-colors">Flat Roof Installation</Link></li>
              <li><Link href="/swindon/flat-roof-repair" className="hover:text-white transition-colors">Flat Roof Repair</Link></li>
              <li><Link href="/swindon/flat-roof-replacement" className="hover:text-white transition-colors">Flat Roof Replacement</Link></li>
              <li><Link href="/swindon/commercial-flat-roofing" className="hover:text-white transition-colors">Commercial Roofing</Link></li>
              <li><Link href="/swindon/flat-roof-inspection" className="hover:text-white transition-colors">Roof Inspections</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/request" className="hover:text-white transition-colors">Get Free Quote</Link></li>
              <li><Link href="/how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="/areas" className="hover:text-white transition-colors">Service Areas</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Swindon Flat Roof. All rights reserved.
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white transition-colors text-sm">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}