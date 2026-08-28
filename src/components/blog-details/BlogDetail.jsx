"use client";

import Container from "@/components/ui/Container/Container";
import { SectionHeadingSplitAnimation } from "@/components/ui/SectionHeadingSplitAnimation/SectionHeadingSplitAnimation";

export default function BlogDetailHeader({ title, description }) {
    let solidText = "OUR";
    let italicText = "Blogs";
    
    if (title) {
      const words = title.split(" ");
      if (words.length > 1) {
        italicText = words.pop();
        solidText = words.join(" ");
      } else {
        solidText = title;
        italicText = "";
      }
    }

    const activeDescription = description || "Discover immersive attractions, wildlife interactions, eco adventures, and family-friendly experiences designed for all age groups. From exotic animals to adventure zones and relaxing nature trails, every experience at Flora & Fauna is created to inspire excitement, curiosity, and connection with nature.";

    return (
        <section className="w-full pt-12 md:pt-20 pb-4 md:pb-6 bg-[#ffffff] overflow-x-hidden relative flex flex-col items-center">
            {/* Title & Description Container */}
            <Container className="!max-w-[900px] text-center flex flex-col gap-[20px] mb-4 md:mb-1">
                <SectionHeadingSplitAnimation
                    as="h1"
                    solidText={solidText}
                    italicText={italicText}
                    align="center"
                />
                <p className="text-[#3B3B3B] text-center text-[14px] sm:text-[15px] md:text-[16px] leading-[22px] tracking-[-1%] font-sans">
                    {activeDescription}
                </p>
            </Container>
        </section>
    );
}
