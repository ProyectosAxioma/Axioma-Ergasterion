import type { APIRoute } from 'astro';

const getRobotsTxt = (sitemapURL: URL) => `User-agent: *
Allow: /
Disallow: /keystatic
Disallow: /api/keystatic

Sitemap: ${sitemapURL.href}
`;

export const GET: APIRoute = ({ site, url }) => {
	const sitemapURL = new URL('sitemap-index.xml', site ?? url);
	return new Response(getRobotsTxt(sitemapURL), {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
};
