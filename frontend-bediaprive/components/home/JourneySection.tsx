import Image from "next/image";

const STEPS = [
  {
    title: "Arrive",
    text: "A calm entrance with reserved seating in a setting prepared exclusively for you.",
    crop: "3%",
  },
  {
    title: "Unplug",
    text: "Disconnect from distractions and let time stand still for a while.",
    crop: "34%",
  },
  {
    title: "Create",
    text: "Beginner-friendly guidance with premium attention and gentle artistic coaching.",
    crop: "69%",
  },
  {
    title: "Celebrate",
    text: "A curated dining pause that feels elevated, minimal, and romantic.",
    crop: "99%",
  },
];

/** Four plaster steps, each holding a clay piece for one part of the evening. */
export default function JourneySection() {
  return (
    <section id="journey" className="relative bg-sand text-ink">
      <div className="page-wrapper pt-16 pb-7 md:absolute md:inset-x-0 md:top-0 md:z-10 md:pt-[5vw] md:pb-0">
        <h2 className="clay-h2 md:max-w-[8em]">One evening, four parts</h2>
      </div>

      <div className="relative hidden md:block">
        <Image
          src="/images/clay/steps.webp"
          alt="Four plaster steps rising to the right, holding goblets, a stone ring, a clay pot and a dinner setting"
          width={1920}
          height={1080}
          unoptimized
          className="w-full h-auto"
        />
        <div className="absolute inset-x-0 bottom-0 h-[12%] bg-gradient-to-b from-transparent to-sand" />
      </div>

      <ol className="grid grid-cols-2 gap-x-3.5 gap-y-8 px-5 pb-16 md:gap-0 md:px-0 md:pt-3 md:pb-[7vw] md:grid-cols-[26%_24%_23%_23%]">
        {STEPS.map((step) => (
          <li key={step.title} className="clay-step" style={{ "--crop": step.crop } as React.CSSProperties}>
            <h3 className="clay-h3">{step.title}</h3>
            <p className="mt-2 max-w-[19em] text-taupe">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
