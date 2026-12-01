// app/edit/[albumId]/page.tsx
// Route "/edit/[albumId]". The page itself is a server component;
// the interactive form is the client component AlbumEditor.
// <Suspense> is required because AlbumEditor reads the URL (useParams),
// which is only known at request time.
import { Suspense } from "react";
import AlbumEditor from "../../components/AlbumEditor";

export default function EditAlbumPage() {
  return (
    <Suspense fallback={<p className="container py-4">Loading...</p>}>
      <AlbumEditor />
    </Suspense>
  );
}
