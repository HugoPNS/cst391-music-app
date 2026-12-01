// app/page.tsx
// Home route ("/"). Replaces App.js from the React app.
// Uses hooks, so it is a Client Component.
"use client";

import { useEffect, useState } from "react";
import { get } from "@/lib/apiClient";
import { Album } from "@/lib/types";
import SearchAlbum from "./components/SearchAlbum";

// GET URL used to load the albums.
// DEMO: change to "/albums-broken" to show the error state, then change it back.
const ALBUMS_URL = "/albums";

export default function Page() {
  const [searchPhrase, setSearchPhrase] = useState("");
  const [albumList, setAlbumList] = useState<Album[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load albums once when the page mounts (relative path via apiClient).
  useEffect(() => {
    let active = true;
    get<Album[]>(ALBUMS_URL)
      .then((data) => {
        if (!active) return;
        setAlbumList(data);
        setError(null);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Unknown error");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const updateSearchResults = (phrase: string) => {
    setSearchPhrase(phrase);
  };

  // Filter by description (same rule as the React app).
  const renderedList = albumList.filter((album) =>
    (album.description ?? "").toLowerCase().includes(searchPhrase.toLowerCase())
  );

  if (loading) {
    return (
      <main className="container py-4">
        <p>Loading albums...</p>
      </main>
    );
  }

  // Error state replaces the album list.
  if (error) {
    return (
      <main className="container py-4">
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Could not load albums</h4>
          <p className="mb-0">
            The request to <code>/api{ALBUMS_URL}</code> failed: {error}
          </p>
        </div>
      </main>
    );
  }

  return (
    <main>
      <SearchAlbum updateSearchResults={updateSearchResults} albumList={renderedList} />
    </main>
  );
}
