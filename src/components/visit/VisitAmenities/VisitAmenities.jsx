import { useEffect, useState } from "react";
import Container from "../../ui/Container/Container";
import { SectionHeadingSplitAnimation } from "../../ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation";
import { revealUp } from "@/lib/animations/scrollReveal";
import { getStrapiMedia } from "@/lib/strapi";

const LOCAL_AMENITIES = [
  {
    id: 1,
    title: "Parking area",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
    image: "/assets/images/visit/amenities/parking.png",
  },
  {
    id: 2,
    title: "Restrooms",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
    image: "/assets/images/about/eco-initiatives/natural-waste-management.jpg",
  },
  {
    id: 3,
    title: "Restaurant",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
    image: "/assets/images/visit/amenities/restaurant.png",
  },
  {
    id: 4,
    title: "Juice bar",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
    image: "/assets/images/visit/amenities/juice-bar.png",
  },
  {
    id: 5,
    title: "Kids play zone",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
    image: "/assets/images/visit/amenities/kids-zone.JPG",
  },
  {
    id: 6,
    title: "EV charging station",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
    image: "/assets/images/visit/amenities/ev-charging.png",
  },
  {
    id: 7,
    title: "First Aid Support",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
    image: "/assets/images/about/eco-initiatives/reduced-plastic-usage.jpg",
  },
  {
    id: 8,
    title: "Photography spots",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
    image: "/assets/images/visit/amenities/photography-spot.png",
  },
  {
    id: 9,
    title: "VR",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
    image: "/assets/images/visit/amenities/vr-experience.webp",
  },
  {
    id: 10,
    title: "Live Honey Shop",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
    image: "/assets/images/visit/amenities/honey-shop.png",
  },
  {
    id: 11,
    title: "Fruit Picking",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
    image: "/assets/images/visit/amenities/fruit-picking.png",
  },
  {
    id: 12,
    title: "Gift Shop",
    description: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
    image: "/assets/images/visit/amenities/gift-shop.jpg",
  },
];

export default function VisitAmenities({ solidText, italicText, amenities }) {
  const [activeId, setActiveId] = useState(null);
  useEffect(() => {
    revealUp(".amenity-card", {
      stagger: 0.08,
      delay: 0.2,
      start: "top 90%",
    });
  }, []);

  const activeSolidText = solidText || "VISITOR";
  const activeItalicText = italicText || "Amenities";

  const activeAmenitiesList = amenities && amenities.length > 0
    ? amenities.map((item, idx) => ({
        id: item.id || idx + 1,
        title: item.title,
        description: item.description,
        image: getStrapiMedia(item.image?.url) || item.image?.url || LOCAL_AMENITIES[idx % LOCAL_AMENITIES.length].image,
      }))
    : LOCAL_AMENITIES;

  return (
    <section className="relative w-full bg-[#EFF8FF] py-20 md:py-28">
      {/* Decorative Squirrel (Absolute Positioned Left Edge Overlapping Two Sections) */}
      <div className="absolute -top-[75px] -left-[70px] w-[140px] md:w-[180px] hidden lg:block select-none pointer-events-none z-30">
        <img
          src="/assets/images/visit/squirell.png"
          alt="Squirrel decoration"
          className="w-full h-auto object-contain"
        />
      </div>

      <Container className="relative z-20">
        {/* Centered Heading */}
        <SectionHeadingSplitAnimation
          as="h2"
          solidText={activeSolidText}
          italicText={activeItalicText}
          align="center"
        />

        {/* Grid of Cards */}
        <div className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {activeAmenitiesList.map((item) => {
            const isActive = activeId === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setActiveId(isActive ? null : item.id)}
                className="amenity-card group relative bg-white rounded-[16px] p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-500 flex flex-col items-center border border-zinc-100/10 overflow-hidden min-h-[220px] cursor-pointer"
              >
                {/* Hover/Tap Background Image with Zoom & Overlay */}
                <div
                  className={`absolute inset-0 z-0 bg-cover bg-center transition-all duration-500 scale-100 ${
                    isActive
                      ? "opacity-100 scale-105"
                      : "opacity-0 group-hover:opacity-100 group-hover:scale-105"
                  }`}
                  style={{ backgroundImage: `url(${item.image})` }}
                />
                <div
                  className={`absolute inset-0 z-0 bg-black/60 transition-opacity duration-500 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                />

                {/* Content Container (Sits above backgrounds) */}
                <div className="relative z-10 flex flex-col items-center h-full w-full pointer-events-none">
                  {/* Centered Circular Icon Container with Leaf Logo */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mb-5 flex-shrink-0 transition-all duration-300 ${
                      isActive
                        ? "bg-white/15 backdrop-blur-md"
                        : "bg-[#EFF6FF] group-hover:bg-white/15 group-hover:backdrop-blur-md"
                    }`}
                  >
                    <img
                      src="/assets/icons/visit/leaf.svg"
                      alt="Leaf Icon"
                      className={`w-5 h-5 object-contain transition-all duration-300 ${
                        isActive
                          ? "brightness-0 invert"
                          : "group-hover:brightness-0 group-hover:invert"
                      }`}
                    />
                  </div>

                  {/* Title */}
                  <h3
                    className={`text-[18px] sm:text-[18px] font-bold text-center mb-3 transition-colors duration-300 ${
                      isActive ? "text-white" : "text-[#000000] group-hover:text-white"
                    }`}
                  >
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p
                    className={`text-[13px] sm:text-[14px] text-center leading-relaxed transition-colors duration-300 ${
                      isActive ? "text-white/90" : "text-[#666666] group-hover:text-white/90"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
