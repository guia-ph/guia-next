import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://guia.team';
  const lastModified = new Date();

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/book`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...['services', 'standard', 'process', 'sectors', 'faq', 'calculator', 'contact'].map((anchor) => ({
      url: `${baseUrl}/#${anchor}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ];
}
