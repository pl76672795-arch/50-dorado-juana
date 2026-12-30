export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://juana-50-years.vercel.app';
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
