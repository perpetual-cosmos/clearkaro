import { MetadataRoute } from 'next';
import { cities } from '@/lib/constants/cities';
import { courses } from '@/lib/constants/courses';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://clearkaro.in';

  // Static pages
  const staticPages = [
    '',
    '/book-demo',
    '/locations',
    '/tuition',
    '/coding',
    '/about',
    '/pricing',
    '/resources',
    '/reviews',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // City pages
  const cityPages = cities.map((city) => ({
    url: `${baseUrl}/locations/${city.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // Tuition pages
  const tuitionPages = courses
    .filter(c => c.category === 'tuition')
    .map((course) => ({
      url: `${baseUrl}/tuition/${course.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));

  // Coding pages
  const codingPages = courses
    .filter(c => c.category === 'coding')
    .map((course) => ({
      url: `${baseUrl}/coding/${course.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    }));

  return [...staticPages, ...cityPages, ...tuitionPages, ...codingPages];
}
