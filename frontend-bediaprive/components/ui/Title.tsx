type TitleProps = {
  children: React.ReactNode;
  className?: string;
  padding?: string;
  bordered?: string;
  borderColor?: string | "white" | "black" ;
};

export default function Title({ children, className = "", padding, bordered, borderColor }: TitleProps) {
  return (
    <div className={`relative  pb-9 ${padding}`}>
    <h6
      className={`
   
    font-carla
    leading-[100%]
    tracking-[0%]
    text-center
    font-normal
    capitalize
    text-white
   
    text-4xl md:text-5xl lg:text-[90px] leadingnone 
    
    ${className}
  `}
    >
      {children}
    </h6>
    {bordered && <span className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 md:w-48 h-[1px] bg-${borderColor || 'white'}`}></span>}
          </div>
  );
}
