
import Container from "../../ui/Container/Container";
import { SectionHeadingSplitAnimation } from "../../ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation";
import { getStrapiMedia } from "@/lib/strapi";

const LOCAL_TEAM = [
  {
    name: "Abraham Jhonson",
    role: "Founder & Managing Director",
    description:
      "Passionate about nature conservation and eco tourism, Dr. Akhila leads Flora & Fauna with a vision to create meaningful wildlife and family experiences connected to nature.",
    image: "/assets/images/about/people-behind-success/abraham-jhonson.jpg",
  },
  {
    name: "Sreeraj Gopi",
    role: "Chief Executive Officer (CEO)",
    description:
      "With expertise in hospitality and experiential tourism, Sreeraj focuses on building innovative visitor experiences while maintaining sustainable and eco-friendly operations.",
    image: "/assets/images/about/people-behind-success/sreeraj-gopi.jpg",
  },
  {
    name: "Arjun Menon",
    role: "Director – Wildlife & Guest Experience",
    description:
      "Arjun oversees animal care, visitor engagement, and interactive attractions, ensuring every guest enjoys a safe, educational, & memorable experience at Flora",
    image: "/assets/images/about/people-behind-success/arjun-menon.jpg",
  },
];

export default function PeopleBehind({ solidText, italicText, team }) {
  const activeSolidText = solidText || "PEOPLE BEHIND";
  const activeItalicText = italicText || "The Success";

  const activeTeamList = team && team.length > 0
    ? team.map((member, idx) => ({
        name: member.name,
        role: member.role,
        description: member.description,
        image: getStrapiMedia(member.image?.url) || member.image?.url || LOCAL_TEAM[idx % LOCAL_TEAM.length].image,
      }))
    : LOCAL_TEAM;

  return (
    <section className="w-full pt-16 md:pt-[100px] pb-20 md:pb-[100px] bg-white border-t border-zinc-100">
      <Container size="wide">
        {/* Title */}
        <div className="text-center mb-16">
          <SectionHeadingSplitAnimation
            solidText={activeSolidText}
            italicText={activeItalicText}
            align="center"
            breakItalic
          />
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-0 lg:divide-x lg:divide-zinc-200">
          {activeTeamList.map((member) => (
            <div
              key={member.name}
              className="flex flex-col h-full w-full md:max-w-[480px] md:mx-auto lg:max-w-none lg:mx-0 lg:px-6 xl:px-8"
            >
              {/* Image Wrapper with hover zoom */}
              <div className="overflow-hidden rounded-[20px] aspect-square mb-6 shadow-sm">
                {member.image && (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                )}
              </div>

              {/* Text Info */}
              <div className="flex flex-col flex-1">
                <h3 className="text-[18px] md:text-[18px] font-semibold tracking-[-1%] leading-[100%] text-[#121212] font-sans">
                  {member.name}
                </h3>
                <div className="md:min-h-[40px] flex items-start mt-4 mb-1">
                  <p className="text-[13px] md:text-[14px] text-[#3B3B3B] font-normal font-sans tracking-[-1%] leading-[22px]">
                    {member.role}
                  </p>
                </div>
                <p className="text-[14px] md:text-[16px] text-[#3B3B3B] font-normal font-sans tracking-[-1%] leading-[22px] text-left">
                  {member.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
