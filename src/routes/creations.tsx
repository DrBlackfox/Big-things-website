import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { MuxVideoCard } from "@/components/mux-video-card";
import { creationPhotos, creationVideos } from "@/data/creations";
import { abs } from "@/data/site";
import { useT } from "@/lib/i18n";
import { SEOHead } from "@/components/seo-head";
import { GalleryPhotoButton, PhotoGallery } from "@/components/photo-gallery";

export const Route = createFileRoute("/creations")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },

      { title: "Nos dernières créations — Big Things Decoration" },
      { name: "description", content: "Photos et vidéos de nos dernières réalisations : stands, enseignes lumineuses et projets événementiels." },
      { property: "og:title", content: "Nos dernières créations — Big Things Decoration" },
      { property: "og:description", content: "Photos et vidéos de nos dernières réalisations : stands, enseignes lumineuses et projets événementiels." },
      { property: "og:url", content: abs("/creations") },
    ],
    links: [{ rel: "canonical", href: abs("/creations") }],
  }),
  component: CreationsPage,
});

function CreationsPage() {
  const t = useT();
  const hasVideos = creationVideos.length > 0;
  const hasPhotos = creationPhotos.length > 0;
  const empty = !hasVideos && !hasPhotos;

  return (
    <PageShell background="dark">
      <SEOHead 
        title={t("Nos dernières créations — Big Things Decoration")} 
        description={t("Photos et vidéos de nos dernières réalisations : stands, enseignes lumineuses et projets événementiels.")} 
        canonical={abs("/creations")}
      />
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-10 text-center">
        <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-wider text-[color:var(--brand-orange)]">
          {t("Nos dernières créations")}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-neutral-300">
          {t("Un aperçu de nos projets récents : stands, enseignes lumineuses, habillages et productions événementielles.")}
        </p>
      </section>

      {hasVideos && (
        <section className="mx-auto max-w-6xl px-6 pb-16">
          <h2 className="mb-6 text-2xl font-semibold uppercase tracking-wider text-white">{t("Vidéos")}</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {creationVideos.map((v) => (
              <MuxVideoCard key={v.playbackId} video={v} />
            ))}
          </div>
        </section>
      )}

      {hasPhotos && (
        <section className="mx-auto max-w-6xl px-6 pb-24">
          <h2 className="mb-6 text-2xl font-semibold uppercase tracking-wider text-white">{t("Photos")}</h2>
          <PhotoGallery photos={creationPhotos}>
            {(openPhoto) => (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                {creationPhotos.map((photo, index) => (
                  <GalleryPhotoButton
                    key={photo.src}
                    photo={photo}
                    index={index}
                    onOpen={openPhoto}
                    className="block aspect-square w-full rounded-lg bg-neutral-100"
                    imageClassName="h-full w-full object-cover"
                  />
                ))}
              </div>
            )}
          </PhotoGallery>
        </section>
      )}

      {empty && (
        <section className="mx-auto max-w-2xl px-6 pb-24 text-center text-neutral-400">
          <p>{t("Le contenu arrive bientôt — ajoutez vos Playback IDs Mux et vos photos dans")} <code>src/data/creations.ts</code>.</p>
        </section>
      )}
    </PageShell>
  );
}
