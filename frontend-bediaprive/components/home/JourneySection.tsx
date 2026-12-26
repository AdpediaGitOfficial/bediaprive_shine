"use client";
import Image from "next/image";
import { Content, Subtitle, Title } from "../ui";
import JourneyItem from "./JourneyItem";
import { motion } from "framer-motion";
import { bottomToTop, fadeInLeft, fadeInRight } from "@/lib/animations";
type Props = {
  imageSrc?: string;
};

export default function JourneySection({ imageSrc }: Props) {
  return (
    <section className="py-16 md:py-24 bg-black text-white">
      <div className="page-wrapper">
        <div className="text-center md:mb-28 mb-20">
          <motion.div
            initial="hidden"
            variants={bottomToTop}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <Subtitle className="md:mb-10 mb-6 !text-xl">THE JOURNEY</Subtitle>
            <Title
              bordered="true"
              className="text-4xl md:text-5xl lg:text-[90px] leading-tight"
            >
              Arrive. Unplug. Create. Celebrate.
            </Title>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 items-start">
        
               <motion.div
            initial="hidden"
            variants={fadeInLeft}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-1 h-full"
          >
            <Image
              src={imageSrc || "/journey.jpg"}
              alt="journey"
              width={1020}
              height={1020}
              className="w-full h-full object-cover "
            />
            </motion.div>

          <div className="lg:col-span-2 space-y-20">
              <motion.div
            initial="hidden"
            variants={fadeInRight}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }} className="grid grid-cols-1 md:grid-cols-2 md:gap-8 gap-12">
              <JourneyItem
                index="01"
                title="Private welcome"
                description="A calm entrance with reserved seating in a setting prepared exclusively for you."
              />
              <JourneyItem
                index="02"
                title="Guided clay session"
                description="Beginner-friendly guidance with premium attention and gentle artistic coaching."
              />
              <JourneyItem
                index="03"
                title="Luxury dine moment"
                description="A curated dining pause that feels elevated, minimal, and romantic."
              />
              <JourneyItem
                index="04"
                title="Your one-of-one artwork"
                description="Your handmade piece is ready for collection as per timelines."
              />
           </motion.div>

             <motion.div
            initial="hidden"
            variants={bottomToTop}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="border  border-white/20 md:px-12 px-6 md:py-16 py-8 ">
              <Content className="leading-[140%]">
                Experience a thoughtfully curated journey where time seems to
                stand still, inviting you to escape the chaos of daily life.
                From the instant you arrive, you are encouraged to disconnect
                from distractions and immerse yourself in a world of mindful
                creation. Enjoy leisurely moments filled with expression,
                connection, and celebration, where every detail is crafted to
                feel intentional, personal, and unforgettable.
              </Content>
            </div>
              </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
