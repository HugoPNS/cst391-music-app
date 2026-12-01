import { NextRequest, NextResponse } from 'next/server';
import { getPool } from '@/lib/db';
import { ALBUM_WITH_MOOD_SQL, dbErrorCode, getActor, toId } from '@/lib/mood';

type Ctx = { params: Promise<{ slug: string }> };

// PUT /api/albums/:albumId/personal-mood - create or change the caller's personal mood (customer)
// Requires header X-User-Id. Body: { "mood_id": 2 }
export async function PUT(request: NextRequest, context: Ctx) {
  const albumId = toId((await context.params).slug);
  const { userId } = getActor(request);
  if (!userId) {
    return NextResponse.json({ error: 'X-User-Id header is required' }, { status: 400 });
  }
  if (!albumId) {
    return NextResponse.json({ error: 'albumId must be a positive integer' }, { status: 400 });
  }
  let body: { mood_id?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }
  const moodId = toId(body.mood_id);
  if (!moodId) {
    return NextResponse.json({ error: 'mood_id must be a positive integer' }, { status: 400 });
  }
  try {
    const pool = getPool();
    const album = await pool.query('SELECT id FROM albums WHERE id = $1', [albumId]);
    if (album.rowCount === 0) {
      return NextResponse.json({ error: 'Album not found' }, { status: 404 });
    }
    await pool.query(
      `INSERT INTO user_album_moods (user_id, album_id, mood_id) VALUES ($1, $2, $3)
       ON CONFLICT (user_id, album_id) DO UPDATE SET mood_id = EXCLUDED.mood_id, updated_at = now()`,
      [userId, albumId, moodId]
    );
    const res = await pool.query(`${ALBUM_WITH_MOOD_SQL} WHERE a.id = $2`, [userId, albumId]);
    return NextResponse.json(res.rows[0]);
  } catch (error) {
    if (dbErrorCode(error) === '23503') {
      return NextResponse.json({ error: 'That mood does not exist' }, { status: 400 });
    }
    console.error('PUT /api/albums/:id/personal-mood error:', error);
    return NextResponse.json({ error: 'Failed to save personal mood' }, { status: 500 });
  }
}

// DELETE /api/albums/:albumId/personal-mood - remove the caller's override (customer)
// Afterwards the album's default mood applies again.
export async function DELETE(request: NextRequest, context: Ctx) {
  const albumId = toId((await context.params).slug);
  const { userId } = getActor(request);
  if (!userId) {
    return NextResponse.json({ error: 'X-User-Id header is required' }, { status: 400 });
  }
  if (!albumId) {
    return NextResponse.json({ error: 'albumId must be a positive integer' }, { status: 400 });
  }
  try {
    const pool = getPool();
    const del = await pool.query('DELETE FROM user_album_moods WHERE user_id = $1 AND album_id = $2', [userId, albumId]);
    if (del.rowCount === 0) {
      return NextResponse.json({ error: 'No personal mood set for this album' }, { status: 404 });
    }
    const res = await pool.query(`${ALBUM_WITH_MOOD_SQL} WHERE a.id = $2`, [userId, albumId]);
    return NextResponse.json(res.rows[0]);
  } catch (error) {
    console.error('DELETE /api/albums/:id/personal-mood error:', error);
    return NextResponse.json({ error: 'Failed to remove personal mood' }, { status: 500 });
  }
}
