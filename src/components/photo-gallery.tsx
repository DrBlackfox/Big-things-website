import { lazy, Suspense, useState, type ReactNode } from "react";
import { useT } from "@/lib/i18n";

const PhotoLightboxViewer = lazy(() => import("@/components/photo-lightbox-viewer"));

export type GalleryPhoto = {
  src: string;
  alt: string;
  /** Optional full-resolution source; the thumbnail remains unchanged. */
  fullSrc?: string;
};

type PhotoGalleryProps = {
  photos: GalleryPhoto[];
  children: (openPhoto: (index: number) => void) => ReactNode;
};

/** Adds the same lazy-loaded lightbox behavior to any existing gallery layout. */
export function PhotoGallery({ photos, children }: PhotoGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(-1);

  return (
    <>
      {children(setCurrentIndex)}
      {currentIndex >= 0 && (
        <Suspense fallback={null}>
          <PhotoLightboxViewer
            photos={photos}
            index={currentIndex}
            onIndexChange={setCurrentIndex}
            onClose={() => setCurrentIndex(-1)}
          />
        </Suspense>
      )}
    </>
  );
}

type GalleryPhotoButtonProps = {
  photo: GalleryPhoto;
  index: number;
  onOpen: (index: number) => void;
  className?: string;
  imageClassName: string;
};

/** Accessible thumbnail button with a consistent affordance across galleries. */
export function GalleryPhotoButton({
  photo,
  index,
  onOpen,
  className = "",
  imageClassName,
}: GalleryPhotoButtonProps) {
  const t = useT();

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`${t("Ouvrir la photo")} ${index + 1}`}
      title={t("Ouvrir la photo")}
      className={`group cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-orange)] ${className}`}
    >
      <img
        src={photo.src}
        alt={photo.alt}
        decoding="async"
        loading="lazy"
        className={`transition-[transform,filter] duration-300 group-hover:scale-[1.02] group-hover:brightness-110 ${imageClassName}`}
      />
    </button>
  );
}
