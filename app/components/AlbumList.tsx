// app/components/AlbumList.tsx
// Reusable component: renders one AlbumCard per album.
// AlbumList is the container; AlbumCard is the reusable item it repeats.
"use client";

import { Album } from "@/lib/types";
import AlbumCard from "./AlbumCard";

interface AlbumListProps {
  albumList: Album[];
}

export default function AlbumList({ albumList }: AlbumListProps) {
  if (albumList.length === 0) {
    return <p className="text-muted">No albums match your search.</p>;
  }

  return (
    <div className="d-flex flex-wrap gap-3">
      {albumList.map((album) => (
        <AlbumCard key={album.id} album={album} />
      ))}
    </div>
  );
}
