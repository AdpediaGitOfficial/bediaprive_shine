"use client";

import React from "react";
import {  Experience } from "@/types";
import { Title, Subtitle, Content } from "@/components/ui";
import BookingForm from "../reservation/BookingForm";
import DepthPicture from "@/components/three-d/DepthPicture";
import { bottomToTop, fadeInLeft, fadeInRight } from "@/lib/animations";
import { motion } from "framer-motion";
 interface ReservationCTAProps {
  experience: Experience;
}
const ReservationCTA = React.forwardRef<HTMLElement, ReservationCTAProps>(
  ({ experience, }, ref) => {
    return (
      <section id="booking" ref={ref} className="py-16 md:py-24 bg-black text-white">
      <div className="page-wrapper">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center md:mb-20 mb-8">
           <motion.div
            initial="hidden"
            variants={bottomToTop}
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
          <Subtitle className="text-sm tracking-widest mb-4">Book Now</Subtitle>
          <Title
            bordered="true"
            borderColor="white"
            className=""
          >
            Reserve Your Experience
          </Title>
          <Content className=" mt-5 pb-5">
            Select your preferred date, time, and package
          </Content>
          </motion.div>
        </div>

       <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:items-stretch">

  {/* Image */}
     <motion.div
                initial="hidden"
                variants={fadeInLeft}
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
               className="relative lg:h-full">
    <DepthPicture
      src={experience.journeyImage?.[1] || "/images/packages/booking.png"}
      alt="Smoked drink served at the table"
      className="w-full aspect-[4/5] lg:aspect-auto lg:h-full [--rest-ry:7deg]"
    />
  </motion.div>

  {/* Form */}
    <motion.div
                initial="hidden"
                custom={typeof window !== "undefined" && window.innerWidth < 768}
                variants={fadeInRight}
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
               className="relative lg:h-full">
    <BookingForm experience={experience} />
  </motion.div>

</div>
      </div>
    </section>
  );
  }
);

ReservationCTA.displayName = "ReservationCTA";
export default ReservationCTA;
