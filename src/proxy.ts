import { clerkMiddleware } from "@clerk/nextjs/server";
import type { NextFetchEvent, NextRequest } from "next/server";
import { HOME_MARKDOWN, prefereMarkdown } from "@/compartilhado/home-markdown";

const proxyClerk = clerkMiddleware({
  contentSecurityPolicy: {
    strict: true,
    reportOnly: false,
    directives: {
      "default-src": ["'self'"],
      "base-uri": ["'self'"],
      "form-action": ["'self'"],
      "frame-ancestors": ["'none'"],
      "object-src": ["'none'"],
      "style-src": ["'self'", "'unsafe-inline'"],
      "script-src": [
        "'self'",
        "https://challenges.cloudflare.com",
        "https://www.googletagmanager.com",
        "https://*.clarity.ms",
        "https://www.clarity.ms",
      ],
      "img-src": ["'self'", "blob:", "data:", "https:"],
      "font-src": ["'self'", "data:"],
      "connect-src": [
        "'self'",
        "https://api.mercadopago.com",
        "https://*.mercadopago.com",
        "https://challenges.cloudflare.com",
        "https://*.sentry.io",
        "https://*.google-analytics.com",
        "https://*.analytics.google.com",
        "https://*.googletagmanager.com",
        "https://*.clarity.ms",
        "https://c.bing.com",
      ],
      "frame-src": [
        "'self'",
        "https://www.mercadopago.com",
        "https://*.mercadopago.com",
        "https://challenges.cloudflare.com",
      ],
    },
  },
});

export default function proxy(request: NextRequest, event: NextFetchEvent) {
  if (
    request.nextUrl.pathname === "/" &&
    (request.method === "GET" || request.method === "HEAD") &&
    !request.headers.has("rsc") &&
    prefereMarkdown(request.headers.get("accept") ?? "")
  ) {
    return new Response(request.method === "HEAD" ? null : HOME_MARKDOWN, {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Content-Language": "pt-BR",
        "Cache-Control": "no-store",
        Vary: "Accept, RSC",
      },
    });
  }

  return proxyClerk(request, event);
}

export const config = {
  matcher: [
    // O webhook WhatsApp autentica o segredo da instância na própria rota.
    // Evita executar Clerk e gerar CSP para cada mensagem recebida.
    // Robots e as duas rotas MCP servem apenas informações públicas.
    "/((?!api/webhooks/whatsapp/?$|robots\\.txt/?$|mcp/?$|\\.well-known/mcp/server-card\\.json/?$|_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Preserva as demais APIs e o auto-proxy do Clerk.
    "/api/((?!webhooks/whatsapp/?$).*)",
    "/trpc(.*)",
    "/__clerk/:path*",
  ],
};
