import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/page-shell";
import { abs } from "@/data/site";
import { signaletiqueProducts } from "@/data/signaletique-products";
import { useT } from "@/lib/i18n";
import { SEOHead } from "@/components/seo-head";
import { GalleryPhotoButton, PhotoGallery } from "@/components/photo-gallery";

export const Route = createFileRoute("/communication/signaletique/$product")({
  loader: ({ params }) => {
    const product = signaletiqueProducts.find((p) => p.slug === params.product);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Produit introuvable" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.product.title} — Big Things Decoration`;
    const url = abs(`/communication/signaletique/${params.product}`);
    return {
      meta: [
        { name: "twitter:card", content: "summary_large_image" },

        { title },
        { name: "description", content: loaderData.product.subtitle },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.product.subtitle },
        { property: "og:url", content: url },
        { property: "og:type", content: "product" },
        ...(loaderData.product.image.startsWith("https://") ? [
          { property: "og:image", content: loaderData.product.image },
          { name: "twitter:image", content: loaderData.product.image },
        ] : []),
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  notFoundComponent: SignaletiqueProductNotFound,
  component: SignaletiqueProductPage,
});

function SignaletiqueProductNotFound() {
  const t = useT();
  return (
    <PageShell>
      <div className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h1 className="text-4xl font-bold text-[color:var(--brand-charcoal)]">{t("Produit introuvable")}</h1>
        <Link
          to="/communication/signaletique"
          className="mt-8 inline-block text-[color:var(--brand-orange)] font-semibold uppercase text-sm tracking-wide"
        >
          {t("← Retour à la signalétique")}
        </Link>
      </div>
    </PageShell>
  );
}

function SignaletiqueProductPage() {
  const { product } = Route.useLoaderData();
  const t = useT();

  return (
    <PageShell background="dark">
      <SEOHead 
        title={t(`${product.title} — Big Things Decoration`)} 
        description={t(product.subtitle)} 
        canonical={abs(`/communication/signaletique/${product.slug}`)}
        ogImage={product.image}
        ogType="product"
      />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
          <Link
            to="/communication/signaletique"
            className="text-xs uppercase tracking-[0.25em] text-white/60 hover:text-[color:var(--brand-orange)]"
          >
            {t("← Signalétique")}
          </Link>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            <div className="w-full aspect-[4/3] bg-neutral-100 overflow-hidden">
              <img
                src={product.image}
                alt={t(product.title)}
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-[color:var(--brand-orange)] uppercase tracking-tight">
                {t(product.title)}
              </h1>
              <p className="mt-3 text-white/80 uppercase tracking-widest text-xs font-semibold">
                {t(product.subtitle)}
              </p>

              <div className="mt-6 h-px w-16 bg-[color:var(--brand-orange)]" />

              <p className="mt-6 text-white/75 leading-relaxed">{t(product.description)}</p>

              <Link
                to="/contact"
                className="mt-10 inline-flex items-center border border-white text-white uppercase tracking-[0.3em] text-xs px-10 py-4 hover:bg-[color:var(--brand-orange)] hover:border-[color:var(--brand-orange)] hover:text-white transition-colors"
              >
                {t("Obtenir un devis gratuit")}
              </Link>
            </div>
          </div>

          {product.gallery.length > 0 && (
            <div className="mt-16">
              <h2 className="text-xl md:text-2xl font-bold uppercase tracking-wide text-[color:var(--brand-orange)]">
                {t("Galerie")}
              </h2>
              <PhotoGallery
                photos={product.gallery.map((src, i) => ({
                  src,
                  alt: `${t(product.title)} — ${i + 1}`,
                }))}
              >
                {(openPhoto) => (
                  <div className="mt-4 columns-2 md:columns-3 gap-5 [column-fill:_balance]">
                    {product.gallery.map((src, i) => (
                      <GalleryPhotoButton
                        key={`${src}-${i}`}
                        photo={{ src, alt: `${t(product.title)} — ${i + 1}` }}
                        index={i}
                        onOpen={openPhoto}
                        className="mb-5 block w-full break-inside-avoid text-left"
                        imageClassName="block h-auto w-full"
                      />
                    ))}
                  </div>
                )}
              </PhotoGallery>
            </div>
          )}
        </div>
    </PageShell>
  );
}
