import { useEffect, useRef } from "react";
import gsap from "gsap";
import Container from "../../ui/Container/Container";
import { UserCheck, Bird, Clock } from "lucide-react";
import { SectionHeadingSplitAnimation } from "../../ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation";
import { revealSplitEntrance } from "@/lib/animations/scrollReveal";
import { getStrapiMedia } from "@/lib/strapi";

const iconMap = {
  UserCheck: UserCheck,
  Bird: Bird,
  Clock: Clock,
};

export default function VisitGuidelines({ solidText, italicText, subheading, guidelines, largeImage, smallImage }) {
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealSplitEntrance(leftColRef.current, rightColRef.current, {
        delay: 0.2,
        start: "top 85%",
      });
    });
    return () => ctx.revert();
  }, []);

  const defaultGuidelines = [
    {
      id: 1,
      icon: UserCheck,
      iconBg: "bg-[#E8FDF0]",
      iconColor: "text-[#15803D]",
      text: "Follow staff instructions during animal interactions.",
    },
    {
      id: 2,
      icon: Bird,
      iconBg: "bg-[#FFF2EB]",
      iconColor: "text-[#EA580C]",
      text: "Do not feed animals without supervision.",
    },
    {
      id: 3,
      icon: Clock,
      iconBg: "bg-[#FEFCE8]",
      iconColor: "text-[#CA8A04]",
      text: "Maintain cleanliness inside the park.",
    },
    {
      id: 4,
      icon: Clock,
      iconBg: "bg-[#DCF1FF]",
      iconColor: "text-[#005283]",
      text: "Respect nature and wildlife.",
    },
  ];

  const activeSolidText = solidText || "VISITOR";
  const activeItalicText = italicText || "Guidelines";
  const activeSubheading = subheading || "Important Information for Visitors";

  const activeGuidelines = guidelines && guidelines.length > 0
    ? guidelines.map((item, i) => {
      const rawIconName = item.icon || "UserCheck";
      let mappedIconName = rawIconName;
      if (rawIconName.startsWith("lucide-")) {
        mappedIconName = rawIconName.slice(7);
      }
      mappedIconName = mappedIconName
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join("");

      const colors = [
        { bg: "bg-[#E8FDF0]", text: "text-[#15803D]" },
        { bg: "bg-[#FFF2EB]", text: "text-[#EA580C]" },
        { bg: "bg-[#FEFCE8]", text: "text-[#CA8A04]" },
        { bg: "bg-[#DCF1FF]", text: "text-[#005283]" },
      ];
      const colorSet = colors[i % colors.length];

      return {
        id: item.id || i + 1,
        icon: iconMap[mappedIconName] || UserCheck,
        iconBg: colorSet.bg,
        iconColor: colorSet.text,
        text: item.text,
      };
    })
    : defaultGuidelines;

  const activeLargeImage = getStrapiMedia(largeImage?.url) || largeImage?.url || "/assets/images/visit/guidelines-large.jpg";
  const activeSmallImage = getStrapiMedia(smallImage?.url) || smallImage?.url || "/assets/images/visit/guidelines-small.jpg";

  return (
    <section className="w-full bg-[#F5F5F5] py-16 md:py-24 lg:py-0 lg:h-[775px] lg:flex lg:items-center">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left Column: Guidelines Info */}
          <div ref={leftColRef} className="w-full">
            {/* Heading */}
            <SectionHeadingSplitAnimation
              as="h2"
              solidText={activeSolidText}
              italicText={activeItalicText}
              align="left"
              className="visitor-guidelines-heading"
            />

            {/* Subheading */}
            <p className="mt-6 text-[28px] leading-[38px] tracking-[-1%] text-[#121212] font-normal">
              {activeSubheading}
            </p>

            {/* Guidelines List */}
            <div className="mt-10 border-t border-[rgba(0,0,0,0.12)]">
              {activeGuidelines.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.id}
                    className={`flex items-center gap-6 py-6 ${index < activeGuidelines.length - 1 ? "border-b border-[rgba(0,0,0,0.12)]" : ""
                      }`}
                  >
                    {/* Icon Box */}
                    <div
                      className={`w-12 h-12 rounded-[12px] flex items-center justify-center flex-shrink-0 ${item.iconBg} ${item.iconColor}`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>

                    {/* Text block */}
                    <span className="text-[16px] sm:text-[16px] text-[#3B3B3B] font-normal leading-[22px] tracking-[0%]">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Overlapping Images */}
          <div ref={rightColRef} className="w-full relative h-[400px] sm:h-[480px] lg:h-[575px] mt-8 lg:mt-0">
            {/* Large background image */}
            {activeLargeImage && (
              <div className="absolute top-0 right-0 w-[72%] lg:w-[420px] h-[320px] sm:h-[380px] lg:h-[464px] rounded-[24px] overflow-hidden shadow-md">
                <img
                  src={activeLargeImage}
                  alt="Visitors in nature"
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Small overlapping image */}
            {activeSmallImage && (
              <div className="absolute bottom-0 left-[5%] lg:left-[40px] w-[50%] lg:w-[280px] h-[220px] sm:h-[260px] lg:h-[297px] rounded-[24px] overflow-hidden border-2 border-white shadow-xl z-10">
                <img
                  src={activeSmallImage}
                  alt="Visitor animal interaction"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
