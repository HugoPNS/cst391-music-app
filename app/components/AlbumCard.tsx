// app/components/AlbumCard.tsx
// A component to display individual album info, not included in Next.js routing.
// Port of the React <Card> component.
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Album } from "@/lib/types";

// Define the shape of props expected by the AlbumCard component.
// This interface acts as a contract: any use of AlbumCard
// must provide exactly these props with the correct types.
interface AlbumCardProps {
  // The `album` prop must be an object of type Album (lib/types.ts).
  album: Album;
}

// In React, the card needed an onClick callback from the parent to navigate.
// In Next.js, useRouter() is available in every client component,
// so the card navigates on its own -- no routing callbacks through props.
export default function AlbumCard({ album }: AlbumCardProps) {
  const router = useRouter();

  return (
    <div className="card h-100" style={{ width: "18rem" }}>
      <Image
        src={album.image || "/album-placeholder.svg"}
        className="card-img-top album-card-img"
        alt={album.title}
        width={288}
        height={220}
        unoptimized
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{album.title}</h5>
        <h6 className="card-subtitle mb-2 text-muted">
          {album.artist} ({album.year})
        </h6>
        <p className="card-text">{album.description}</p>
        <div className="mt-auto">
          <button
            className="btn btn-primary me-2"
            onClick={() => router.push(`/show/${album.id}`)}
          >
            View
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => router.push(`/edit/${album.id}`)}
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}
