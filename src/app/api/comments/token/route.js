import { signTimestamp } from '../../../../lib/commentsDb';

export const dynamic = 'force-dynamic';

/** GET /api/comments/token → { ts, token } for the comment form's time-trap.
 *  Must never be cached (the token encodes when the form loaded) and must not
 *  query the database, so loading a post page doesn't wake Neon. */
export async function GET() {
  const ts = Date.now();
  return Response.json(
    { ts, token: signTimestamp(ts) },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}
