import { NextRequest } from 'next/server';

export type Role = 'admin' | 'customer' | 'guest';

export function toId(value: unknown): number | null {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : null;
}

// Users and roles are not implemented yet, so the caller identifies itself with headers.
// Nothing is enforced in this milestone; the values are read so the routes are ready for real auth.
export function getActor(request: NextRequest): { userId: number | null; role: Role } {
  const role = request.headers.get('x-user-role');
  return {
    userId: toId(request.headers.get('x-user-id')),
    role: role === 'admin' || role === 'customer' ? role : 'guest',
  };
}

// Album joined with its default mood, the caller's personal mood, and the effective mood.
// Effective mood = personal mood if the user set one, otherwise the admin default.
export const ALBUM_WITH_MOOD_SQL = `
  SELECT a.id, a.title, a.artist, a.year, a.default_mood_id,
         dm.name AS default_mood,
         uam.mood_id AS personal_mood_id,
         COALESCE(uam.mood_id, a.default_mood_id) AS effective_mood_id,
         em.name AS effective_mood,
         CASE WHEN uam.mood_id IS NOT NULL THEN 'personal'
              WHEN a.default_mood_id IS NOT NULL THEN 'default'
              ELSE 'none' END AS source
  FROM albums a
  LEFT JOIN moods dm ON dm.id = a.default_mood_id
  LEFT JOIN user_album_moods uam ON uam.album_id = a.id AND uam.user_id = $1
  LEFT JOIN moods em ON em.id = COALESCE(uam.mood_id, a.default_mood_id)`;

export function dbErrorCode(err: unknown): string | undefined {
  return typeof err === 'object' && err !== null && 'code' in err
    ? String((err as { code: unknown }).code)
    : undefined;
}
