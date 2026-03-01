/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable experimental features if needed
  experimental: {
    // Enable server components if using App Router
  },
  
  // Output for static export (GitHub Pages)
  output: 'export',
  images: {
    unoptimized: true,
  },
  
  // Redirects for legacy URLs
  async redirects() {
    return [
      // Legacy Swindon routes
      {
        source: '/swindon-flat-roof',
        destination: '/swindon/flat-roofing',
        permanent: true,
      },
      {
        source: '/swindon-commercial-flat-roof',
        destination: '/swindon/commercial-flat-roofing',
        permanent: true,
      },
      {
        source: '/swindon-flat-roof-repairs',
        destination: '/swindon/flat-roof-repair',
        permanent: true,
      },
      {
        source: '/swindon-flat-roof-replacement',
        destination: '/swindon/flat-roof-replacement',
        permanent: true,
      },
      {
        source: '/swindon-flat-roof-inspections',
        destination: '/swindon/flat-roof-inspection',
        permanent: true,
      },
      {
        source: '/swindon-flat-roof-leak-repair',
        destination: '/swindon/flat-roof-leak-repair',
        permanent: true,
      },
      
      // Services hub redirect
      {
        source: '/services',
        destination: '/swindon/flat-roofing',
        permanent: true,
      },
      
      // Service pages legacy routes
      {
        source: '/services/flat-roof-repair-sw',
        destination: '/swindon/flat-roof-repair',
        permanent: true,
      },
      {
        source: '/services/flat-roof-replacement-sw',
        destination: '/swindon/flat-roof-replacement',
        permanent: true,
      },
      {
        source: '/services/commercial-flat-roof-sw',
        destination: '/swindon/commercial-flat-roofing',
        permanent: true,
      },
      {
        source: '/services/flat-roof-inspection-sw',
        destination: '/swindon/flat-roof-inspection',
        permanent: true,
      },
      {
        source: '/services/flat-roof-leak-repair-sw',
        destination: '/swindon/flat-roof-leak-repair',
        permanent: true,
      },
      {
        source: '/services/flat-roof-membrane-sw',
        destination: '/swindon/flat-roof-membranes',
        permanent: true,
      },
      {
        source: '/services/flat-roof-drainage-sw',
        destination: '/swindon/flat-roof-drainage',
        permanent: true,
      },
    ];
  },
  
  // Headers for security and performance
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
  
  // Image optimization settings
  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  
  // Compression settings
  compress: true,
  
  // Development settings
  devIndicators: {
    buildActivity: true,
    buildActivityPosition: 'bottom-right',
  },
};

export default nextConfig;
