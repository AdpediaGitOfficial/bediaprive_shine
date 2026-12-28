import React from "react";
import Image from "next/image";
import { Experience } from "@/types";
import BookingForm from "../reservation/BookingForm";

interface ReservationCTAProps {
  experience: Experience;
}

const ReservationCTA: React.FC<ReservationCTAProps> = ({ experience }) => (
  <section id="booking" className="bg-sand text-ink py-16 md:py-28">
    <div className="page-wrapper grid lg:grid-cols-[5fr_7fr] gap-10 lg:gap-[5vw] items-start">
      <div className="lg:sticky lg:top-10">
        <h2 className="clay-h2">Reserve your experience</h2>
        <p className="mt-5 text-lg text-taupe">Select your preferred date, time, and package</p>
        <div className="relative mt-12 hidden lg:block aspect-[4/5] w-[86%] overflow-hidden rounded-[54%_46%_52%_48%/42%_36%_38%_42%]">
          <Image
            src={experience.journeyImage?.[1] || "/images/packages/booking.png"}
            alt="Smoked drink served at the table"
            fill
            sizes="36vw"
            className="object-cover"
          />
        </div>
      </div>
      <BookingForm experience={experience} />
    </div>
  </section>
);

export default ReservationCTA;
