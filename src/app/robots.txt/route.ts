import { URL_BASE_PUBLICA } from "@/compartilhado/seo";

export const dynamic = "force-static";

export function GET() {
  return new Response(
    `User-agent: *
Content-Signal: search=yes, ai-train=no
Allow: /
Disallow: /reserva/
Disallow: /painel/
Disallow: /api/

Sitemap: ${URL_BASE_PUBLICA}/sitemap.xml
`,
    { headers: { "Content-Type": "text/plain; charset=utf-8" } },
  );
}
