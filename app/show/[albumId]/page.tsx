// app/show/[albumId]/page.tsx
// Route "/show/[albumId]": detail view of one album (replaces OneAlbum).
// Reuses AlbumEditor in read-only mode, showing only a Home button.
import { Suspense } from "react";
import AlbumEditor from "../../components/AlbumEditor";

export default function ShowAlbumPage() {
  return (
    <Suspense fallback={<p className="container py-4">Loading...</p>}>
      <AlbumEditor readOnly />
    </Suspense>
  );
}
