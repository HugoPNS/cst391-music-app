// app/new/page.tsx
// Reuse the edit page for the /new route.
// Under /new there is no albumId in the URL, so AlbumEditor
// switches to "create" mode and uses POST instead of PUT.
export { default } from "../edit/[albumId]/page";
