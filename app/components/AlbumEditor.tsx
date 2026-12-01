// app/components/AlbumEditor.tsx
// Reusable client component (port of EditAlbum + OneAlbum). Used by three routes:
//   /edit/[albumId]  -> edit mode   (PUT)
//   /new             -> create mode (POST)  -- no albumId in the URL
//   /show/[albumId]  -> read-only view (readOnly prop) with only a Home button
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { get, post, put } from "@/lib/apiClient";
import { Album, Track } from "@/lib/types";

const defaultAlbum: Album = {
  id: 0,
  title: "",
  artist: "",
  description: "",
  year: new Date().getFullYear(),
  image: "",
  tracks: [] as Track[],
};

type AlbumField = "title" | "artist" | "description" | "year" | "image";

interface AlbumEditorProps {
  // true on /show/[albumId]: display only, no form
  readOnly?: boolean;
}

export default function AlbumEditor({ readOnly = false }: AlbumEditorProps) {
  const router = useRouter();

  // Next.js params hook replaces useParams from react-router
  const params = useParams<{ albumId?: string }>();
  const albumId = params?.albumId; // undefined under /new

  // Type-safe state, initialized from defaultAlbum
  const [album, setAlbum] = useState<Album>(defaultAlbum);
  const [loading, setLoading] = useState<boolean>(Boolean(albumId));
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Load album only when editing or viewing.
  // GET /api/albums?albumId=X returns an array with one album.
  useEffect(() => {
    if (!albumId) return; // creation mode
    let active = true;
    get<Album[]>(`/albums?albumId=${albumId}`)
      .then((data) => {
        if (!active) return;
        if (data.length === 0) {
          setError(`Album ${albumId} was not found.`);
        } else {
          setAlbum(data[0]);
        }
      })
      .catch((err: unknown) => {
        if (active) setError(err instanceof Error ? err.message : "Unknown error");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [albumId]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      if (albumId) {
        // The API's PUT lives at /api/albums and expects albumId in the body.
        await put<{ message: string }, Album & { albumId: number }>("/albums", {
          ...album,
          albumId: album.id,
        });
      } else {
        await post<{ id: number }, Omit<Album, "id">>("/albums", {
          title: album.title,
          artist: album.artist,
          year: album.year,
          description: album.description,
          image: album.image,
          tracks: album.tracks,
        });
      }
      // Next.js keeps visited pages alive in the background,
      // so clear the form before leaving (next visit to /new starts empty).
      setAlbum(defaultAlbum);
      setSaving(false);
      router.push("/");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setSaving(false);
    }
  };

  const onChange =
    (key: AlbumField) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = key === "year" ? Number(e.target.value) : e.target.value;
      setAlbum((prev) => ({ ...prev, [key]: value }));
    };

  if (loading) {
    return (
      <main className="container py-4">
        <p>Loading album...</p>
      </main>
    );
  }

  // ---------- Read-only view (replaces OneAlbum) ----------
  if (readOnly) {
    return (
      <main className="container py-4">
        {error ? (
          <div className="alert alert-danger">{error}</div>
        ) : (
          <div className="row g-4">
            <div className="col-md-4">
              <Image
                src={album.image || "/album-placeholder.svg"}
                alt={album.title}
                width={400}
                height={400}
                className="img-fluid rounded"
                unoptimized
              />
            </div>
            <div className="col-md-8">
              <h1>{album.title}</h1>
              <h4 className="text-muted">
                {album.artist} ({album.year})
              </h4>
              <p>{album.description}</p>
              <h5>Tracks</h5>
              {album.tracks && album.tracks.length > 0 ? (
                <ol className="list-group list-group-numbered mb-3">
                  {album.tracks.map((t) => (
                    <li key={t.id ?? t.number} className="list-group-item">
                      {t.title}
                      {t.video && (
                        <a href={t.video} target="_blank" rel="noopener noreferrer" className="ms-2">
                          (video)
                        </a>
                      )}
                    </li>
                  ))}
                </ol>
              ) : (
                <p className="text-muted">No tracks listed.</p>
              )}
            </div>
          </div>
        )}
        <button className="btn btn-primary mt-3" onClick={() => router.push("/")}>
          Home
        </button>
      </main>
    );
  }

  // ---------- Create / Edit form ----------
  return (
    <main className="container py-4" style={{ maxWidth: 720 }}>
      <h1>{albumId ? "Edit Album" : "Create Album"}</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="albumTitle" className="form-label">Album Title</label>
          <input id="albumTitle" className="form-control" required
            placeholder="Enter album title" value={album.title} onChange={onChange("title")} />
        </div>
        <div className="mb-3">
          <label htmlFor="albumArtist" className="form-label">Artist</label>
          <input id="albumArtist" className="form-control" required
            placeholder="Enter artist" value={album.artist} onChange={onChange("artist")} />
        </div>
        <div className="mb-3">
          <label htmlFor="albumYear" className="form-label">Year</label>
          <input id="albumYear" type="number" className="form-control" required
            value={album.year} onChange={onChange("year")} />
        </div>
        <div className="mb-3">
          <label htmlFor="albumDescription" className="form-label">Description</label>
          <textarea id="albumDescription" className="form-control" rows={3}
            placeholder="Enter description" value={album.description ?? ""}
            onChange={onChange("description")} />
        </div>
        <div className="mb-3">
          <label htmlFor="albumImage" className="form-label">Image URL</label>
          <input id="albumImage" className="form-control"
            placeholder="https://..." value={album.image ?? ""} onChange={onChange("image")} />
        </div>
        <button type="submit" className="btn btn-primary me-2" disabled={saving}>
          {saving ? "Saving..." : albumId ? "Update" : "Save"}
        </button>
        <button
          type="button"
          className="btn btn-light"
          onClick={() => {
            setAlbum(defaultAlbum);
            router.push("/");
          }}
        >
          Cancel
        </button>
      </form>
    </main>
  );
}
