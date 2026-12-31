export const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || 'https://haruhayakawa.vercel.app'

export default async function sitemap() {
  // Blog は noindex（app/blog/layout.tsx）なので、サイトマップには載せない
  let routes = [
    '',
    '/activity',
    '/activity/research',
    '/activity/career',
    '/activity/outreach',
    '/projects',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))

  return routes
}
