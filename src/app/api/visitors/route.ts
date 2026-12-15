import { NextResponse } from "next/server";

declare global {
  var __portfolioVisitorCount: number | undefined;
}

const REDIS_KEY = "manish_portfolio:visitors";

async function upstashCommand(command: string, ...args: string[]) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  try {
    const res = await fetch(`${url}/${command}/${args.map(encodeURIComponent).join("/")}`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: number | string | null };
    const n = Number(json.result);
    return Number.isFinite(n) ? n : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const redisCount = await upstashCommand("get", REDIS_KEY);
  if (redisCount !== null) {
    return NextResponse.json({ count: Math.max(1, redisCount) });
  }

  if (!globalThis.__portfolioVisitorCount) {
    globalThis.__portfolioVisitorCount = 1;
  }
  return NextResponse.json({ count: globalThis.__portfolioVisitorCount });
}

export async function POST() {
  const redisCount = await upstashCommand("incr", REDIS_KEY);
  if (redisCount !== null) {
    return NextResponse.json({ count: Math.max(1, redisCount) });
  }

  globalThis.__portfolioVisitorCount =
    (globalThis.__portfolioVisitorCount ?? 0) + 1;
  return NextResponse.json({ count: globalThis.__portfolioVisitorCount });
}
