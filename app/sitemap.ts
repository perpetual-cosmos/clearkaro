import { MetadataRoute } from 'next';
import { cities } from '@/lib/constants/cities';
import { courses } from '@/lib/constants/courses';
import { blogPosts } from '@/lib/constants/blog-posts';
import { SITE_URL } from '@/lib/constants/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;

  // Static pages
  const staticPages = [
    { route: '', priority: 1.0 },
    { route: '/tuition', priority: 0.95 },
    { route: '/coding', priority: 0.95 },
    { route: '/interview-prep', priority: 0.9 },
    { route: '/blog', priority: 0.9 },
    { route: '/about', priority: 0.85 },
    { route: '/pricing', priority: 0.85 },
    { route: '/book-demo', priority: 0.85 },
    { route: '/locations', priority: 0.8 },
  ].map(({ route, priority }) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority,
  }));

  // City pages (15 locations)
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
      priority: 0.85,
    }));

  // Coding pages
  const codingPages = courses
    .filter(c => c.category === 'coding')
    .map((course) => ({
      url: `${baseUrl}/coding/${course.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    }));

  // Blog post pages (5 published posts)
  const blogPostPages = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [...staticPages, ...cityPages, ...tuitionPages, ...codingPages, ...blogPostPages];
}
