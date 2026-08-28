import { useState } from "react";
import Container from "../../ui/Container/Container";
import { getStrapiMedia } from "@/lib/strapi";

const LOCAL_EXPERIENCES = [
  {
    title: "Exotic Pets & Birds Experience",
    image: "/assets/images/experience/exotic-pets-birds-experience.jpg",
    description: "Experience close interactions with exotic birds, reptiles, rabbits, iguanas, parrots, and other fascinating species in a safe and engaging environment.",
    bullets: [
      "Interactive pet zones",
      "Reptile encounters",
      "Exotic bird aviaries"
    ]
  },
  {
    title: "Family & Kids Experience",
    image: "/assets/images/experience/family-kids-experience.jpg",
    description: "Flora & Fauna offers exciting attractions designed especially for children and families to relax, explore, and create unforgettable memories together.",
    bullets: [
      "Kids Play Area",
      "VR Adventure Zone",
      "Horse Cart Rides"
    ]
  },
  {
    title: "Nature & Garden Experience",
    image: "/assets/images/experience/nature-garden-experience.jpg",
    description: "Flora & Fauna offers exciting attractions designed especially for children and families to relax, explore, and create unforgettable memories together.",
    bullets: [
      "Butterfly Gardens",
      "Exotic Fruit Plantations",
      "Flower Gardens"
    ]
  },
  {
    title: "Tree House & Canopy Walk",
    image: "/assets/images/experience/tree-house-canopy-walk.jpg",
    description: "Flora & Fauna offers exciting attractions designed especially for children and families to relax, explore, and create unforgettable memories together.",
    bullets: [
      "Elevated Canopy Pathway",
      "Scenic Photography Spots",
      "Tree-top Nature Views"
    ]
  },
  {
    title: "Vortex Tunnel Experience",
    image: "/assets/images/experience/vortex-tunnel-experience.jpg",
    description: "Flora & Fauna offers exciting attractions designed especially for children and families to relax, explore, and create unforgettable memories together.",
    bullets: [
      "Elevated Canopy Pathway",
      "Scenic Photography Spots",
      "Tree-top Nature Views"
    ]
  },
  {
    title: "Virtual Reality Zone",
    image: "/assets/images/experience/virtual-reality-zone.jpg",
    description: "Flora & Fauna offers exciting attractions designed especially for children and families to relax, explore, and create unforgettable memories together.",
    bullets: [
      "Virtual Roller Coaster Rides",
      "Adventure Simulations",
      "Underwater Experiences"
    ]
  },
  {
    title: "Honey Park Experience",
    image: "/assets/images/experience/honey-park-experience.jpg",
    description: "Flora & Fauna offers exciting attractions designed especially for children and families to relax, explore, and create unforgettable memories together.",
  },
  {
    title: "Food & Refreshment Experience",
    image: "/assets/images/experience/food-refreshment-experience.jpg",
    description: "Flora & Fauna offers exciting attractions designed especially for children and families to relax, explore, and create unforgettable memories together.",
  },
  {
    title: "EV Charging Station",
    image: "/assets/images/experience/ev-charging-station.jpg",
    description: "Flora & Fauna offers exciting attractions designed especially for children and families to relax, explore, and create unforgettable memories together.",
  },
];

export default function ExperiencesGrid({ title, experiences }) {
  const [activeTitle, setActiveTitle] = useState(null);

  const activeExperiencesList = experiences && experiences.length > 0
    ? experiences.map((exp, idx) => ({
        title: exp.title,
        description: exp.description,
        image: getStrapiMedia(exp.image?.url) || exp.image?.url || LOCAL_EXPERIENCES[idx % LOCAL_EXPERIENCES.length].image,
        bullets: exp.bullets && exp.bullets.length > 0 ? exp.bullets.map(b => b.text) : []
      }))
    : LOCAL_EXPERIENCES;

  return (
    <section className="relative w-full bg-[#F5F5F5] pt-20 md:pt-28 pb-20 md:pb-28 border-t border-zinc-100 z-10">
      {/* Overlapping Static Kingfisher Bird */}
      <div className="absolute -top-16 sm:-top-24 md:-top-32 right-0 w-32 h-32 sm:w-44 sm:h-44 md:w-[220px] md:h-[220px] z-20 select-none pointer-events-none">
        <div className="relative w-full h-full">
          <img
            src="/assets/images/experience/kingfisher-side-image.png"
            alt="Kingfisher Bird"
            className="w-full h-full object-contain"
          />
          {/* White blur gradient overlay to completely hide the branch edge and blend smoothly */}
          <div className="absolute bottom-[-40px] left-1/2 -translate-x-1/2 w-[80%] h-[55%] bg-gradient-to-t from-white via-white to-transparent blur-[10px] pointer-events-none" />
        </div>
      </div>

      <Container size="wide" className="relative z-10">
        {/* Responsive Grid centering the cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 justify-items-center">
          {activeExperiencesList.map((exp) => {
            const hasBullets = exp.bullets && exp.bullets.length > 0;
            const isActive = activeTitle === exp.title;

            return (
              <div
                key={exp.title}
                onClick={() => setActiveTitle(isActive ? null : exp.title)}
                className="bg-white rounded-[10px] p-[20px] border border-zinc-100/50 w-full max-w-[382px] h-auto min-h-[438px] group select-none overflow-hidden flex flex-col shadow-xs hover:shadow-md transition-[box-shadow] duration-300 cursor-pointer"
              >
                {/* Image Container (Shrinks on hover if card has bullets) */}
                <div
                  className={`relative w-full rounded-[8px] overflow-hidden flex-shrink-0 transition-all duration-300 ease-in-out ${
                    hasBullets
                      ? isActive
                        ? "h-[170px]"
                        : "h-[260px] group-hover:h-[170px]"
                      : "h-[260px]"
                  }`}
                >
                  {exp.image && (
                    <img
                      src={exp.image}
                      alt={exp.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>

                {/* Content Block (Naturally flows, keeping titles aligned) */}
                <div className="flex flex-col flex-1 min-h-0 mt-[12px]">
                  {/* Text Content Block */}
                  <div className="flex flex-col gap-[6px]">
                    <h3 className="font-sans font-semibold text-zinc-900 text-[18px] leading-snug">
                      {exp.title}
                    </h3>
                    <p className="font-sans text-[#5a5a5a] text-[14px] leading-relaxed text-justify">
                      {exp.description}
                    </p>
                  </div>

                  {/* Bullet Points Container (Transitions max-height and opacity) */}
                  {hasBullets && (
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out flex-shrink-0 ${
                        isActive
                          ? "max-h-[120px] opacity-100 mt-[12px]"
                          : "max-h-0 opacity-0 group-hover:max-h-[120px] group-hover:opacity-100 mt-[12px]"
                      }`}
                    >
                      {/* Divider Line */}
                      <div className="border-t border-zinc-200/60 pt-[12px]" />

                      {/* Bullet Points List */}
                      <ul className="flex flex-col gap-1.5 pl-1 font-sans text-zinc-700 text-[14px]">
                        {exp.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-zinc-900 flex-shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
