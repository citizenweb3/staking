import { CONFIG_REPO } from '@/app/config';

const REVALIDATE_SECONDS = 300;

const error = (status: number, message: string) =>
  new Response(JSON.stringify({ error: message }), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*',
    },
  });

export async function GET() {
  try {
    const res = await fetch(`${CONFIG_REPO}/global/cosmos-registry.json`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return error(502, `upstream responded with ${res.status}`);

    const body = await res.text();
    const parsed = JSON.parse(body);
    if (!parsed || typeof parsed !== 'object' || !parsed.manifest_version) {
      return error(502, 'manifest_version is missing');
    }
    if (!Array.isArray(parsed.chains) || parsed.chains.length === 0) {
      return error(502, 'chains is missing or empty');
    }

    return new Response(body, {
      status: 200,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': `public, max-age=${REVALIDATE_SECONDS}`,
        'Access-Control-Allow-Origin': '*',
      },
    });
  } catch {
    return error(502, 'manifest is unavailable or invalid');
  }
}
