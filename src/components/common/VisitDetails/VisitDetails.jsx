import { useEffect, useRef } from "react";
import gsap from "gsap";
import Container from "../../ui/Container/Container";
import { Clock, MapPin, ArrowUpRight } from "lucide-react";
import { SectionHeadingSplitAnimation } from "../../ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation";
import { revealSplitEntrance } from "@/lib/animations/scrollReveal";
import { getStrapiMedia } from "@/lib/strapi";

const CustomCalendarIcon = (props) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="3" y="5" width="18" height="15" rx="3.5" />
    <path d="M8 2v4M16 2v4M3 10h18" />
    <circle cx="8" cy="14" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="14" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="16" cy="14" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="8" cy="17.5" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="12" cy="17.5" r="1.1" fill="currentColor" stroke="none" />
    <circle cx="16" cy="17.5" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

const CustomDistanceIcon = (props) => (
  <svg
    viewBox="0 0 26 26"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path
      d="M4.57166 3.3584H16.965C17.7017 3.3584 18.6225 3.86757 19.0125 4.4959L23.5408 11.7326C23.9742 12.4367 23.9308 13.5417 23.4325 14.2026L17.8208 21.6776C17.42 22.2084 16.5533 22.6417 15.8925 22.6417H4.57166C2.67582 22.6417 1.52749 20.5617 2.52416 18.9476L5.52499 14.1484C5.92582 13.5092 5.92582 12.4692 5.52499 11.8301L2.52416 7.0309C1.52749 5.4384 2.68666 3.3584 4.57166 3.3584Z"
      strokeMiterlimit="10"
    />
  </svg>
);

export default function VisitDetails({ solidText, italicText, video, details }) {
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

  const iconMap = {
    Clock: Clock,
    MapPin: MapPin,
    CustomCalendarIcon: CustomCalendarIcon,
    CustomDistanceIcon: CustomDistanceIcon
  };

  const defaultDetails = [
    {
      id: 1,
      icon: Clock,
      iconBg: "bg-[#EEFDF4]",
      iconColor: "text-[#16A34A]",
      label: "Opening Hours",
      value: "9:00 AM – 6:00 PM, Daily",
      note: "Last entry at 5pm",
    },
    {
      id: 2,
      icon: MapPin,
      iconBg: "bg-[#FFF4F0]",
      iconColor: "text-[#EA580C]",
      label: "Location",
      value: "Adimaly, Munnar",
      note: "Near Munnar in Kerala, India - 685561",
    },
    {
      id: 4,
      icon: CustomDistanceIcon,
      iconBg: "bg-[#E0F2FE]",
      iconColor: "text-[#005288]",
      label: "Nearest Transport",
      value: "Aluva Railway Station - 80km",
      note: "Cab & auto available from adimaly town",
    },
  ];

  const activeDetails = details && details.length > 0
    ? details.map((item, i) => ({
        id: item.id || i,
        icon: iconMap[item.icon] || Clock,
        iconBg: item.icon === 'Clock' ? 'bg-[#EEFDF4]' : item.icon === 'MapPin' ? 'bg-[#FFF4F0]' : 'bg-[#E0F2FE]',
        iconColor: item.icon === 'Clock' ? 'text-[#16A34A]' : item.icon === 'MapPin' ? 'text-[#EA580C]' : 'text-[#005288]',
        label: item.label,
        value: item.value,
        note: item.note
      }))
    : defaultDetails;

  const activeSolidText = solidText || "PLAN";
  const activeItalicText = italicText || "Your Visit";
  const activeVideo = getStrapiMedia(video?.url) || video?.url || "/assets/videos/common/visit/visit-video.mp4";


  return (
    <section className="relative w-full z-10 -mt-12 md:-mt-16 rounded-t-[40px] md:rounded-t-[50px] bg-white pt-16 md:pt-24 pb-20 md:pb-28">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column: Plan Info */}
          <div ref={leftColRef} className="w-full">
            {/* Heading */}
            <SectionHeadingSplitAnimation
              as="h1"
              solidText={activeSolidText}
              italicText={activeItalicText}
              align="center"
              className="md:text-left"
            />

            {/* Details List */}
            <div className="mt-12 flex flex-col">
              {activeDetails.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.id}
                    className={`flex items-start gap-5 py-6 ${index > 0 ? "border-t border-zinc-100" : "pb-6 pt-0"
                      }`}
                  >
                    {/* Icon Box */}
                    <div
                      className={`w-12 h-12 rounded-[10px] flex items-center justify-center flex-shrink-0 ${item.iconBg} ${item.iconColor}`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>

                    {/* Text block */}
                    <div className="flex flex-col">
                      <span className="text-[14px] font-normal uppercase tracking-[-1%] leading-[22px] mb-1.5 text-[#3B3B3B]">
                        {item.label}
                      </span>
                      <span className="text-[18px] sm:text-[18px] font-semibold tracking-[-1%] leading-[22px] text-[#121212]">
                        {item.value}
                      </span>
                      <span className="text-[16px] sm:text-[16px] font-normal tracking-[-1%] leading-[22px] mt-1.5 text-[#3B3B3B]">
                        {item.note}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Google Maps Card */}
          <div ref={rightColRef} className="w-full">
            {/* Outer Container with 50-50 fluid width and fixed height */}
            <div className="relative w-full h-[400px] sm:h-[450px] lg:h-[636px] rounded-[16px] overflow-hidden shadow-md border border-zinc-200/10">
              <video
                src={activeVideo}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
                style={{ objectPosition: "center 70%" }}
              />

              {/* Bottom Light Blue Overlay Card (120px height) */}
              <div className="absolute bottom-0 left-0 right-0 h-[156px] bg-[#EEF8FF] z-10" />

              {/* Floating White Card Overlapping Both Video and Light Blue Card */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 h-[140px] sm:h-[180px] bg-white rounded-[12px] shadow-lg border border-zinc-100 flex items-center justify-center z-20">
                {/* Inner Container: w-[427px], h-[98px], gap-[54px] */}
                <div className="w-full max-w-[427px] h-auto flex items-center justify-between gap-4 sm:gap-6 lg:gap-[54px] px-4 sm:px-6">
                  {/* Brand Logo Image */}
                  <div className="flex-shrink-0">
                    <img
                      src="/logo.svg"
                      alt="Flora & Fauna Munnar Eco Park Logo"
                      className="h-10 sm:h-12 md:h-14 lg:h-[98px] w-auto object-contain"
                    />
                  </div>

                  {/* Google Maps Actions */}
                  <div className="flex flex-col items-center flex-shrink-0">
                    <a
                      href="https://maps.google.com/?q=Flora+and+Fauna+Eco+Park+Adimaly+Munnar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 sm:w-14 sm:h-14 lg:w-17 lg:h-17 rounded-full bg-[#127226] text-white flex items-center justify-center hover:bg-[#0D5F30] transition-colors shadow-sm cursor-pointer"
                      title="Open in Google Maps"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                    <a
                      href="https://maps.google.com/?q=Flora+and+Fauna+Eco+Park+Adimaly+Munnar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] sm:text-[11px] font-bold text-zinc-600 hover:text-[#0F6F39] underline mt-1 sm:mt-1.5 text-center leading-tight transition-colors max-w-[80px] sm:max-w-none"
                    >
                      Open in Google Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
