import { MetadataRoute } from 'next';
import { seoData } from '@/data/seo';
 
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ['', '/projects', '/skills', '/about', '/contact'].map(
    (route) => ({
      url: `${seoData.url}${route}`,
      lastModified: new Date().toISOString().split('T')[0],
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1 : 0.8,
    })
  );
 
  return routes;
}
