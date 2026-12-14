import { useEffect } from "react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Counter from "yet-another-react-lightbox/plugins/counter";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/counter.css";
import type { GalleryPhoto } from "@/components/photo-gallery";
import { useT } from "@/lib/i18n";

type PhotoLightboxViewerProps = {
  photos: GalleryPhoto[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

export default function PhotoLightboxViewer({
  photos,
  index,
  onIndexChange,
  onClose,
}: PhotoLightboxViewerProps) {
  const t = useT();

  useEffect(() => {
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const portal = document.querySelector<HTMLElement>(".yarl__portal");
      if (!portal) return;
      const controls = Array.from(
        portal.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0);
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", trapFocus, true);
    return () => document.removeEventListener("keydown", trapFocus, true);
  }, []);

  const slides = photos.map((photo) => ({
    src: photo.fullSrc ?? photo.src,
    alt: photo.alt,
  }));

  return (
    <Lightbox
      open
      close={onClose}
      index={index}
      slides={slides}
      plugins={[Zoom, Counter]}
      className="bigthings-lightbox"
      labels={{
        Previous: t("Précédent"),
        Next: t("Suivant"),
        Close: t("Fermer"),
        "Zoom in": t("Agrandir"),
        "Zoom out": t("Réduire"),
        Lightbox: t("Galerie"),
        "Photo gallery": t("Galerie"),
        "{index} of {total}": "{index} / {total}",
      }}
      toolbar={{ buttons: ["zoom", "close"] }}
      carousel={{ finite: false, preload: 1, padding: "16px", imageFit: "contain" }}
      animation={{ fade: 250, swipe: 300, navigation: 250 }}
      controller={{ closeOnBackdropClick: true, closeOnEscape: true }}
      zoom={{
        maxZoomPixelRatio: 4,
        zoomInMultiplier: 2,
        doubleClickMaxStops: 2,
        scrollToZoom: true,
        pinchZoomV4: true,
      }}
      counter={{ separator: " / " }}
      on={{ view: ({ index: nextIndex }) => onIndexChange(nextIndex) }}
    />
  );
}
