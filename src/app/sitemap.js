export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://juana-50-years.vercel.app';
  return [
    {
      url: baseUrl,
      lastModified: new Date('2026-12-29T21:00:00-05:00'),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
