-- Milestone 4: mood feature schema (PostgreSQL). Safe to run more than once.

CREATE TABLE IF NOT EXISTS moods (
  id   SERIAL PRIMARY KEY,
  name VARCHAR(30) NOT NULL UNIQUE
);

-- Admin-chosen default mood for each album (optional).
ALTER TABLE albums
  ADD COLUMN IF NOT EXISTS default_mood_id INTEGER
  REFERENCES moods(id) ON DELETE SET NULL;

-- One personal mood per user per album.
-- user_id has no foreign key yet because a users table does not exist.
-- When it does: ALTER TABLE user_album_moods
--   ADD CONSTRAINT fk_uam_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
CREATE TABLE IF NOT EXISTS user_album_moods (
  user_id    INTEGER NOT NULL,
  album_id   INTEGER NOT NULL REFERENCES albums(id) ON DELETE CASCADE,
  mood_id    INTEGER NOT NULL REFERENCES moods(id),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, album_id)
);

CREATE INDEX IF NOT EXISTS idx_user_album_moods_mood ON user_album_moods (user_id, mood_id);

INSERT INTO moods (name) VALUES ('Happy'),('Sad'),('Relaxed'),('Angry'),('Hopeful')
ON CONFLICT (name) DO NOTHING;
