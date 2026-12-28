import Image from "next/image";

/** The studio itself, with the journey photo from the dashboard in front of it. */
export default function StudioSection({ imageSrc }: { imageSrc?: string }) {
  return (
    <section id="studio" className="bg-pale text-ink py-16 md:py-28 grid lg:grid-cols-[7fr_5fr] gap-12 lg:gap-[6vw] items-center overflow-hidden">
      <div className="relative mr-5 md:mr-10 lg:mr-0 pb-[12%]">
        <div className="relative aspect-[7/5] overflow-hidden rounded-[0_46%_40%_0/0_52%_48%_0]">
          <Image
            src="/images/clay/studio.webp"
            alt="The Bedia Privé studio with potter's wheels, a dining table and shelves of ceramics"
            fill
            unoptimized
            className="object-cover"
          />
        </div>
        <div className="absolute right-[2%] bottom-0 w-[34%] aspect-[4/5] overflow-hidden border-[6px] md:border-[10px] border-pale rounded-[48%_52%_44%_56%/36%_42%_40%_38%]">
          <Image
            src={imageSrc || "/images/journey/1.png"}
            alt="Candle-lit dining table"
            fill
            sizes="(min-width: 1024px) 20vw, 34vw"
            className="object-cover"
          />
        </div>
      </div>
      <div className="px-5 md:px-10 lg:pl-0 lg:pr-[60px]">
        <h2 className="clay-h2">Where time stands still</h2>
        <p className="mt-6 max-w-[30em] text-taupe leading-relaxed">
          Experience a thoughtfully curated journey, inviting you to escape the chaos of daily life. From the
          instant you arrive, you are encouraged to disconnect from distractions and immerse yourself in a world
          of mindful creation. Enjoy leisurely moments filled with expression, connection, and celebration, where
          every detail is crafted to feel intentional, personal, and unforgettable.
        </p>
        <a href="#packages" className="btn-clay mt-8">
          See packages
        </a>
      </div>
    </section>
  );
}
