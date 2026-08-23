import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Matches the AI crawlers explicitly allowed in app/robots.ts, plus the
// major assistant-browsing referrers. Logs a structured line per request so
// AI-crawler traffic is greppable from platform logs — see SEO-PLAN.md
// Phase 5. This never blocks or alters a response, only observes it.
const AI_CRAWLER_UA_PATTERN =
  /GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|PerplexityBot|Perplexity-User|Google-Extended|Applebot-Extended|CCBot|Amazonbot|meta-externalagent|Bytespider/i;

const ASSISTANT_REFERRER_PATTERN = /chatgpt\.com|perplexity\.ai|claude\.ai|copilot\.microsoft\.com/i;

export function proxy(request: NextRequest) {
  const userAgent = request.headers.get("user-agent") ?? "";
  const referer = request.headers.get("referer") ?? "";

  const crawlerMatch = userAgent.match(AI_CRAWLER_UA_PATTERN)?.[0];
  const assistantReferrer = referer.match(ASSISTANT_REFERRER_PATTERN)?.[0];

  if (crawlerMatch || assistantReferrer) {
    console.log(
      JSON.stringify({
        event: crawlerMatch ? "ai_crawler_request" : "assistant_referral",
        path: request.nextUrl.pathname,
        agent: crawlerMatch ?? undefined,
        referrer: assistantReferrer ?? undefined,
        timestamp: new Date().toISOString(),
      }),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Skip static assets and Next internals — no signal there, and
     * running on every asset request would be pure overhead.
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|ico|css|js)$).*)",
  ],
};
