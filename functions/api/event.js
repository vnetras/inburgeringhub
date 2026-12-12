// InburgeringHub — Cookieless First-Party Analytics Ingestion (Cloudflare Pages Function + D1)
// Privacy guarantees: no cookies, no IP addresses stored, no User-Agent stored, no user text/PII.

const MAX_BODY_BYTES = 2048;
const ALLOWED_ORIGINS = new Set(["https://inburgeringhub.com"]);
const ALLOWED_EVENTS = new Set([
  "page_view",
  "scroll_50",
  "exam_start",
  "exam_complete",
  "pdf_download",
  "ai_grade_submit",
  "outbound_click",
  "guide_cta_click",
]);
const BOT_UA_RE = /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|gtmetrix|pingdom|uptime|bingpreview|facebookexternalhit|whatsapp|telegrambot|discordbot|curl|wget|python|httpclient|bytespider|gptbot|claudebot|perplexity|semrush|ahrefs|mj12|dotbot|yandex|petalbot|playwright|puppeteer|selenium|phantomjs|dataforseo|censys|zgrab|go-http-client|axios|node-fetch|aiohttp|scrapy|okhttp|libwww|lwp-trivial|barkrowler|blexbot|sogou|applebot|amazonbot|meta-externalagent|oai-searchbot|chatgpt-user|claude-user|anthropic-ai|ccbot/i;

const HOST_RE = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/;
const VARIANT_RE = /^[a-zA-Z0-9._-]{1,64}$/;
const UTM_RE = /^[a-z0-9_-]{1,40}$/;
const PAGE_ID_RE = /^[a-zA-Z0-9_-]{1,16}$/;
const RETENTION_MS = 90 * 24 * 60 * 60 * 1000;

function formatAmsterdamDay(tsMs) {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Amsterdam",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(tsMs);
  } catch {
    return new Date(tsMs).toISOString().slice(0, 10);
  }
}

function cleanStr(val, maxLen) {
  if (val === undefined || val === null) return "";
  return String(val).replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, maxLen);
}

function cleanPath(val, maxLen) {
  const s = cleanStr(val, maxLen);
  if (!s) return "/";
  return s.startsWith("/") ? s : "/" + s;
}

function emptyResp(status) {
  return new Response(null, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

export async function handleEventRequest(request, env) {
  if (request.method === "OPTIONS") {
    return emptyResp(204);
  }
  if (request.method !== "POST") {
    return emptyResp(405);
  }

  const origin = request.headers.get("Origin") || "";
  const secFetchSite = request.headers.get("Sec-Fetch-Site") || "";
  const originOk = ALLOWED_ORIGINS.has(origin) || (env?.ALLOW_DEV_ORIGIN === "1" && /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?$/.test(origin));
  if (!originOk && secFetchSite !== "same-origin") {
    return emptyResp(403);
  }

  const ua = request.headers.get("User-Agent") || "";
  if (!ua || BOT_UA_RE.test(ua)) {
    return emptyResp(204);
  }

  const clHeader = Number(request.headers.get("Content-Length") || 0);
  if (Number.isFinite(clHeader) && clHeader > MAX_BODY_BYTES) {
    return emptyResp(413);
  }

  let raw = "";
  try {
    raw = await request.text();
  } catch {
    return emptyResp(400);
  }
  if (!raw || raw.length > MAX_BODY_BYTES) {
    return emptyResp(raw ? 413 : 400);
  }

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return emptyResp(400);
  }
  if (!body || typeof body !== "object") {
    return emptyResp(400);
  }

  const event = cleanStr(body.event, 32);
  if (!ALLOWED_EVENTS.has(event)) {
    return emptyResp(400);
  }

  const path = cleanPath(body.path, 120);
  const lang = body.lang === "ru" ? "ru" : "en";
  const rawVariant = cleanStr(body.variant, 64);
  const variant = VARIANT_RE.test(rawVariant) ? rawVariant : "";
  const rawRefHost = cleanStr(body.ref_host, 80).toLowerCase();
  const refHost = HOST_RE.test(rawRefHost) ? rawRefHost : "";
  const refPath = refHost === "inburgeringhub.com" ? cleanPath(body.ref_path, 120) : "";
  const rawUtm = cleanStr(body.utm_source, 40).toLowerCase();
  const utmSource = UTM_RE.test(rawUtm) ? rawUtm : "";
  const device = body.device === "mobile" ? "mobile" : "desktop";
  const rawPageId = cleanStr(body.page_id, 16);
  const pageId = PAGE_ID_RE.test(rawPageId) ? rawPageId : "";

  let meta = "";
  if (body.meta && typeof body.meta === "object") {
    const safeMeta = {};
    for (const k of ["exam_type", "mode", "task_id", "task_type", "has_photo", "status", "score_pct", "correct_count", "graded_count", "question_count", "duration_sec"]) {
      const v = body.meta[k];
      if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
        safeMeta[k] = typeof v === "string" ? cleanStr(v, 32) : v;
      }
    }
    const serialized = JSON.stringify(safeMeta);
    if (serialized !== "{}") meta = serialized.slice(0, 160);
  }

  const now = Date.now();
  const day = formatAmsterdamDay(now);
  const country = cleanStr(request.cf?.country || "", 4).toUpperCase();

  if (env?.ANALYTICS_DB) {
    try {
      await env.ANALYTICS_DB.prepare(
        "INSERT INTO events (ts, day, event, path, lang, variant, meta, ref_host, ref_path, utm_source, country, device, page_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
      )
        .bind(now, day, event, path, lang, variant, meta, refHost, refPath, utmSource, country, device, pageId)
        .run();
      // Opportunistic 90-day retention cleanup (~1% of writes, indexed on ts)
      if (Math.random() < 0.01) {
        await env.ANALYTICS_DB.prepare("DELETE FROM events WHERE ts < ?")
          .bind(now - RETENTION_MS)
          .run();
      }
    } catch {
      return emptyResp(500);
    }
  }

  return emptyResp(204);
}

export async function onRequestPost(context) {
  return handleEventRequest(context.request, context.env);
}

export async function onRequestOptions(context) {
  return handleEventRequest(context.request, context.env);
}
