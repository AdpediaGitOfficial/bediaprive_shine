import Image from "next/image";
import Tilt from "./Tilt";

interface DepthPictureProps {
  src: string;
  alt: string;
  className?: string;
}

/** One photo shown as a deep frame: a dim copy at the back, the sharp print in front. */
export default function DepthPicture({ src, alt, className = "" }: DepthPictureProps) {
  const sizes = "(min-width: 1024px) 45vw, 100vw";
  return (
    <Tilt max={10} className={className}>
      <div className="depth-layer absolute inset-0 overflow-hidden" style={{ "--z": "-70px" } as React.CSSProperties}>
        <Image src={src} alt="" fill sizes="30vw" className="object-cover scale-110 blur-md brightness-[0.45]" />
      </div>
      <div
        className="depth-layer absolute inset-[4%] border border-white/40"
        style={{ "--z": "-20px" } as React.CSSProperties}
      />
      <div
        className="depth-layer absolute inset-[9%] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.65)]"
        style={{ "--z": "45px" } as React.CSSProperties}
      >
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      </div>
    </Tilt>
  );
}
