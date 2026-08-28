import { getStrapiMedia } from "@/lib/strapi";

export default function VisitHero({ image }) {
  const activeImage = getStrapiMedia(image?.url) || image?.url || "/assets/images/visit/hero-image.jpg";

  return (
    <section className="relative w-full h-[400px] md:h-[630px] overflow-hidden bg-zinc-900">
      {/* Background Hero Image */}
      {activeImage && (
        <img
          src={activeImage}
          alt="Plan Your Visit - Hero Background"
          className="w-full h-full object-cover object-center"
        />
      )}
    </section>
  );
}
