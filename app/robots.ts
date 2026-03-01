import { MetadataRoute } from 'next'
import { businessInfo } from '../components/seo/businessInfo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${businessInfo.baseUrl}/sitemap.xml`,
  }
}