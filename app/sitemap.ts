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
  ]
}
