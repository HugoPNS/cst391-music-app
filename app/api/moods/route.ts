import { NextRequest, NextResponse } from 'next/server';
import { getPool } from '@/lib/db';
import { dbErrorCode } from '@/lib/mood';

// GET /api/moods - list moods (guest, customer, admin)
export async function GET() {
  try {
    const res = await getPool().query('SELECT id, name FROM moods ORDER BY id');
    return NextResponse.json(res.rows);
  } catch (error) {
    console.error('GET /api/moods error:', error);
    return NextResponse.json({ error: 'Failed to fetch moods' }, { status: 500 });
  }
}

// POST /api/moods - create a mood (admin)
export async function POST(request: NextRequest) {
  let body: { name?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  if (!name || name.length > 30) {
    return NextResponse.json({ error: 'name is required (1-30 characters)' }, { status: 400 });
  }
  try {
    const res = await getPool().query('INSERT INTO moods (name) VALUES ($1) RETURNING id, name', [name]);
    return NextResponse.json(res.rows[0], { status: 201 });
  } catch (error) {
    if (dbErrorCode(error) === '23505') {
      return NextResponse.json({ error: 'That mood already exists' }, { status: 409 });
    }
    console.error('POST /api/moods error:', error);
    return NextResponse.json({ error: 'Failed to create mood' }, { status: 500 });
  }
}
