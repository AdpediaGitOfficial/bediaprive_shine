import { Content } from "../ui";

type Props = {
  index: string;
  title: string;
  description: string;
};

export default function JourneyItem({ index, title, description }: Props) {
  return (
    <div className="flex items-center gap-12">
 <div
  className={`
    flex-none 
    font-viaoda 
    text-5xl
    md:text-6xl
    lg:text-[80px] 
    leading-none 
    tracking-normal 
    uppercase 
    text-white
  `}
>
  {index}
</div>
      <div className="flex-1">
     <h3
  className={`
    font-viaoda 
    font-normal 
    text-3xl
    md:text-4xl
    lg:text-[40px] 
    leading-none 
    tracking-normal 
    text-white 
    mb-7
  `}
>
  {title}
</h3>
        <Content>{description}</Content>
      </div>
    </div>
  );
}
