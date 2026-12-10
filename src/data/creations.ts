// Content for the "Nos dernières créations" page.
//
// VIDEOS: hosted on Mux. Add a new entry by pasting the Playback ID
// from your Mux dashboard. Poster is generated automatically from Mux.
//   → https://dashboard.mux.com/  → Assets → copy "Playback ID"
//
// PHOTOS: use a Lovable asset URL (from a .asset.json .url field)
// or any absolute https URL.

export type CreationVideo = {
  playbackId: string;
  title: string;
  /** "16/9" (default), "9/16", "1/1", "4/5"… */
  aspectRatio?: string;
};

export type CreationPhoto = {
  src: string;
  alt: string;
};

export const creationVideos: CreationVideo[] = [
  { playbackId: "6SaDw3RvkrTcXVxkArfP9UJlI5fWnhtYR01vvpzrWqmc", title: "Nouveau showroom Genesis", aspectRatio: "16/9" },
  { playbackId: "bSzIMkrK2HeNBebSpn9hJjmFNkv79UiweDY7EHkHyrE", title: "Showroom XPENG", aspectRatio: "16/9" },
  { playbackId: "vPpuOOoZ8igvYWw01EofqdneiavrhDBZEpXF3dXqTXgA", title: "Événement Xiaomi Ooredoo", aspectRatio: "16/9" },
  { playbackId: "TvsBeN02bWIY02O8XIohS3TlecXwFNWiLojt02CvpfDpz00", title: "Exposition ISEKI", aspectRatio: "16/9" },
  { playbackId: "2EOB1ojVewtjjK01ofwzuUiImE2EpVMaANgLQkfJ3DAU", title: "Exposition Pépinière Nour", aspectRatio: "16/9" },
  { playbackId: "XdRNZVdixqp41ZRbUKN7MsvhkSWJu2300cMH1UUR5kPM", title: "Intérieur du showroom XPENG", aspectRatio: "16/9" },
  { playbackId: "MYDp7Sih7wTa28JR9yBHOSBmKdC2gMszaFP85OiEZ02c", title: "Intérieur du showroom XPENG", aspectRatio: "16/9" },
  { playbackId: "IubgCpjF8jeYDGwuUPliCoHE8kgQpAyg7o0133g00pvC8", title: "Café U13C", aspectRatio: "16/9" },
  // Add more videos here as you upload them to Mux.
];

export const creationPhotos: CreationPhoto[] = [
  // Example:
  // { src: "/__l5e/assets-v1/…/photo.webp", alt: "Enseigne lumineuse restaurant" },
];
