import { NextResponse, connection } from 'next/server';
import { getPool } from '@/lib/db';
import { Album } from '@/lib/types';


export async function GET() {
  // Run at request time (not cached at build) so new artists always show up.
  await connection();
  try {
    const pool = getPool();
    const res = await pool.query('SELECT DISTINCT artist FROM albums ORDER BY artist');
    const artists = res.rows.map((r: Album) => r.artist);
    return NextResponse.json(artists);
  } catch (error) {
    console.error('GET /api/artists error:', error);
    return NextResponse.json({ error: 'Failed to fetch artists' }, { status: 500 });
  }
}
