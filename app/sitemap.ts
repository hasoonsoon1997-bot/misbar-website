import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date().toISOString()

  return [
    {
      url: 'https://misbar.de',
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: 'https://misbar.de/preise',
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ]
}
