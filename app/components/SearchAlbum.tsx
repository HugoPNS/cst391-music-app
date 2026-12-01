// app/components/SearchAlbum.tsx
// Combines the search box and the album list -- the heart of the app.
"use client";

import { Album } from "@/lib/types";
import AlbumList from "./AlbumList";
import SearchForm from "./SearchForm";

interface SearchAlbumProps {
  updateSearchResults: (phrase: string) => void;
  albumList: Album[];
}

export default function SearchAlbum({ updateSearchResults, albumList }: SearchAlbumProps) {
  return (
    <div className="container py-3">
      <SearchForm onSubmit={updateSearchResults} />
      <AlbumList albumList={albumList} />
    </div>
  );
}
