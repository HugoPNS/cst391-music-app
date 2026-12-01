import { NextRequest, NextResponse } from 'next/server';
import { getPool } from '@/lib/db';
import { ALBUM_WITH_MOOD_SQL, dbErrorCode, getActor, toId } from '@/lib/mood';

type Ctx = { params: Promise<{ slug: string }> };

// GET /api/albums/:albumId/mood - effective mood for the current user (guest, customer, admin)
export async function GET(request: NextRequest, context: Ctx) {
  const albumId = toId((await context.params).slug);
  if (!albumId) {
    return NextResponse.json({ error: 'albumId must be a positive integer' }, { status: 400 });
  }
  try {
    const { userId } = getActor(request);
    const res = await getPool().query(`${ALBUM_WITH_MOOD_SQL} WHERE a.id = $2`, [userId, albumId]);
    if (res.rowCount === 0) {
      return NextResponse.json({ error: 'Album not found' }, { status: 404 });
    }
    const a = res.rows[0];
    return NextResponse.json({
      album_id: a.id,
      effective_mood_id: a.effective_mood_id,
      effective_mood: a.effective_mood,
      source: a.source,
    });
  } catch (error) {
    console.error('GET /api/albums/:id/mood error:', error);
    return NextResponse.json({ error: 'Failed to fetch mood' }, { status: 500 });
  }
}

// PUT /api/albums/:albumId/mood - set the album's default mood (admin)
// Body: { "mood_id": 3 }, or { "mood_id": null } to clear it.
export async function PUT(request: NextRequest, context: Ctx) {
  const albumId = toId((await context.params).slug);
  if (!albumId) {
    return NextResponse.json({ error: 'albumId must be a positive integer' }, { status: 400 });
  }
  let body: { mood_id?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }
  const moodId = body.mood_id === null ? null : toId(body.mood_id);
  if (body.mood_id !== null && !moodId) {
    return NextResponse.json({ error: 'mood_id must be a positive integer or null' }, { status: 400 });
  }
  try {
    const upd = await getPool().query('UPDATE albums SET default_mood_id = $1 WHERE id = $2 RETURNING id', [moodId, albumId]);
    if (upd.rowCount === 0) {
      return NextResponse.json({ error: 'Album not found' }, { status: 404 });
    }
    const { userId } = getActor(request);
    const res = await getPool().query(`${ALBUM_WITH_MOOD_SQL} WHERE a.id = $2`, [userId, albumId]);
    return NextResponse.json(res.rows[0]);
  } catch (error) {
    if (dbErrorCode(error) === '23503') {
      return NextResponse.json({ error: 'That mood does not exist' }, { status: 400 });
    }
    console.error('PUT /api/albums/:id/mood error:', error);
    return NextResponse.json({ error: 'Failed to update default mood' }, { status: 500 });
  }
}
