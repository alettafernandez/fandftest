import { useState } from "react";


import Container from "../../ui/Container/Container";
import { SectionHeadingSplitAnimation } from "../../ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation";
import { getStrapiMedia } from "@/lib/strapi";

const LOCAL_HIGHLIGHTS = [
  {
    id: 1,
    title: "150+ Exotic Species",
    image: "/assets/images/about/highlights/150-exotic-species.jpg",
    description: "Meet a colorful array of rare birds and animals from around the world.",
  },
  {
    id: 2,
    title: "200+ Exotic Fruit Plants",
    image: "/assets/images/about/highlights/200-exotic-fruit-plants.jpg",
    description: "Explore our botanic garden of rare, tropical fruit trees.",
  },
  {
    id: 3,
    title: "Interactive Animal Experiences",
    image: "/assets/images/about/highlights/interactive-animal-experiences.png",
    description: "Enjoy hands-on, friendly encounters with resident animals.",
  },
  {
    id: 4,
    title: "Family & Kids Activities",
    image: "/assets/images/about/highlights/family-kids-experiences.jpg",
    description: "Fun attractions and play zones designed for families.",
  },
  {
    id: 5,
    title: "Tree House & Canopy Walk",
    image: "/assets/images/about/highlights/tree-house-canopy-walk.jpg",
    description: "Walk securely among treetops and enjoy panoramic views.",
  },
  {
    id: 6,
    title: "VR Adventure Zone",
    image: "/assets/images/about/highlights/vr-adventure-zone.jpg",
    description: "Experience virtual safari simulations and thrilling rides.",
  },
  {
    id: 7,
    title: "Honey Park",
    image: "/assets/images/about/highlights/honey-park.jpg",
    description: "See active hives and taste pure mountain forest honey.",
  },
  {
    id: 8,
    title: "EV Charging Station",
    image: "/assets/images/about/highlights/ev-charging-station.jpg",
    description: "Convenient green charging stations for electric vehicles.",
  },
];

export default function FloraHighlights({ solidText, italicText, highlights }) {
  const [activeId, setActiveId] = useState(null);

  const activeSolidText = solidText || "FLORA";
  const activeItalicText = italicText || "Highlights";

  const activeHighlightsList = highlights && highlights.length > 0
    ? highlights.map((item, idx) => ({
        id: item.id || idx + 1,
        title: item.title,
        description: item.description,
        image: getStrapiMedia(item.image?.url) || item.image?.url || LOCAL_HIGHLIGHTS[idx % LOCAL_HIGHLIGHTS.length].image,
      }))
    : LOCAL_HIGHLIGHTS;

  return (
    <section className="w-full pt-16 md:pt-[100px] pb-20 md:pb-[100px] bg-white">
      <Container size="wide">
        {/* Title */}
        <div className="text-center mb-12 md:mb-16">
          <SectionHeadingSplitAnimation
            solidText={activeSolidText}
            italicText={activeItalicText}
            align="center"
          />
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {activeHighlightsList.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveId(activeId === item.id ? null : item.id)}
              className="relative w-full aspect-square rounded-[12px] overflow-hidden group shadow-md transition-all duration-300 hover:shadow-xl cursor-pointer"
            >
              {item.image && (
                <img
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-full object-cover transition-transform duration-500 ${
                    activeId === item.id ? "scale-105" : "scale-100"
                  } group-hover:scale-105`}
                />
              )}

              {/* Linear Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 pointer-events-none" />

              {/* Glassmorphic overlay card that expands on hover / active tap */}
              <div className="absolute bottom-4 left-4 right-4 z-20">
                <div
                  className={`w-full backdrop-blur-md border rounded-[8px] p-4 flex flex-col justify-center items-center text-center transition-all duration-500 ease-in-out shadow-lg ${
                    activeId === item.id
                      ? "h-[calc(100%-32px)] bg-black/35 border-white/10"
                      : "h-[60px] bg-white/10 border-white/20"
                  } group-hover:h-[calc(100%-32px)] group-hover:bg-black/35 group-hover:border-white/10`}
                >
                  {/* Title */}
                  <h4 className="font-sans text-white text-[14px] sm:text-[15px] font-semibold leading-snug tracking-wide transition-all duration-500">
                    {item.title}
                  </h4>

                  {/* Description (fades/expands in on hover / active tap) */}
                  <p
                    className={`font-sans text-white/80 text-[12px] sm:text-[13px] leading-relaxed transition-all duration-500 ease-in-out overflow-hidden select-none ${
                      activeId === item.id
                        ? "max-h-[120px] opacity-100 mt-2"
                        : "max-h-0 opacity-0 mt-0"
                    } group-hover:max-h-[120px] group-hover:opacity-100 group-hover:mt-2`}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
