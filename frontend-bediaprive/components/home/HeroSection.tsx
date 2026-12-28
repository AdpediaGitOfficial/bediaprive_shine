"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Title, Content, Subtitle } from "@/components/ui";
import Image from "next/image";
import { bottomToTop, fadeInUp } from "@/lib/animations";
import { motion } from "framer-motion";
import HeroVessel from "@/components/three-d/HeroVessel";

interface HeroSectionProps {
  title: string;
  subtitle: string;
  description: string;
  shortDescription: string;
  buttonLink?: string;
  bannerUrl?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({
  subtitle,
  description,
  shortDescription,
  buttonLink,
  bannerUrl,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tryPlay = async () => {
      try {
        video.muted = true;
        video.playsInline = true;
        await video.play();
      } catch (e) {
        console.log("Video autoplay blocked");
      }
    };

    // play when video ready
    video.addEventListener("loadeddata", tryPlay);
    video.addEventListener("canplay", tryPlay);

    // also try immediately
    tryPlay();

    return () => {
      video.removeEventListener("loadeddata", tryPlay);
      video.removeEventListener("canplay", tryPlay);
    };
  }, []);

  // The success and failure pages pass a link and keep the plain, centred hero.
  const is3D = !buttonLink;

  return (
    <section
      className={`relative md:h-screen flex overflow-hidden bg-black ${
        is3D
          ? "min-h-screen flex-col lg:flex-row lg:items-center"
          : "h-[calc(100vh-64px)] justify-center items-center"
      }`}
    >
      {bannerUrl && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={bannerUrl} type="video/mp4" />
        </video>
      )}

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000000_100%)]" />

      {is3D && (
        <div className="absolute inset-0 bg-black/45 lg:bg-[linear-gradient(90deg,rgba(0,0,0,0.75)_0%,rgba(0,0,0,0.35)_60%,rgba(0,0,0,0.5)_100%)]" />
      )}

      {is3D && (
        <HeroVessel className="relative z-[5] order-last flex-1 min-h-[38vh] w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-[52%] lg:min-h-0" />
      )}

      <div
        className={`relative z-10 text-center text-white px-4 md:px-8 ${
          is3D ? "pt-16 lg:pt-0 lg:w-[54%] lg:pl-[60px]" : ""
        }`}
      >
        <motion.div
          initial="hidden"
          variants={fadeInUp}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex items-center justify-center"
        >
       <Image
  src="/logo.svg"
  alt="Bedia Pottery Logo"
  width={290}
  height={31}
  className="w-[140px] md:w-[220px] lg:w-[290px] h-auto mx-auto"
/>
        </motion.div>

        <motion.div
          initial="hidden"
          variants={bottomToTop}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
      {description && (
          <div className="relative">
            <p
              className="
      font-euclid
      font-medium
      lg:text-[26px]
      md:text-[22px]
      text-[17px]
      leading-[100%]
      tracking-[0%]
      text-center
      text-gray-200
      mt-5
      pb-5


    "
            >
              {shortDescription}
            </p>
            <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-48 h-[1px] bg-white"></span>
          </div>
        )}

          <Content className="leading-[120%] mt-6 md:mt-10">{description}</Content>

          <div className="flex justify-center">
            <div className="md:mt-10 md:px-8 px-4 py-3 mt-6 md:py-6 dash border-white/20 border-[0.5px]">
              {buttonLink ? (
                <Link href={buttonLink}>
                  <Content className="uppercase text-center">
                    {subtitle}
                  </Content>
                </Link>
              ) : (
                <Subtitle className="">{subtitle}</Subtitle>
              )}
            </div>
          </div>
          {!buttonLink && (
          <div className="md:flex hidden justify-center mt-10 ">
            {" "}
           <Content className="uppercase px-5 border-r border-white/30 md:text-base text-[12px]">
              {" "}
              Limited Availability{" "}
            </Content>{" "}
           <Content className="uppercase px-5 border-r border-white/30 md:text-base text-[12px]">
              {" "}
              Invitation{" "}
            </Content>{" "}
            <Content className="uppercase px-5 md:text-base text-[12px]"> Only Experience </Content>
          </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
