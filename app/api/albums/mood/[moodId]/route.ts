import { NextRequest, NextResponse } from 'next/server';
import { getPool } from '@/lib/db';
import { ALBUM_WITH_MOOD_SQL, getActor, toId } from '@/lib/mood';

// GET /api/albums/mood/:moodId - albums whose effective mood matches (guest, customer, admin)
// Send X-User-Id to use that user's personal moods; otherwise default moods are used.
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ moodId: string }> }
) {
  const moodId = toId((await context.params).moodId);
  if (!moodId) {
    return NextResponse.json({ error: 'moodId must be a positive integer' }, { status: 400 });
  }
  try {
    const { userId } = getActor(request);
    const res = await getPool().query(
      `${ALBUM_WITH_MOOD_SQL} WHERE COALESCE(uam.mood_id, a.default_mood_id) = $2 ORDER BY a.id`,
      [userId, moodId]
    );
    return NextResponse.json(res.rows);
  } catch (error) {
    console.error('GET /api/albums/mood error:', error);
    return NextResponse.json({ error: 'Failed to fetch albums by mood' }, { status: 500 });
  }
}
