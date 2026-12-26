type SubtitleProps = {
  children: React.ReactNode
  className?: string
}

export default function Subtitle({
  children,
  className = '',
}: SubtitleProps) {
 

  return (
 <p
  className={`
    font-viaoda
    font-normal
    text-[18px] md:text-[20px] 
    leading-[100%]
    tracking-[0.3em]
    uppercase
    text-white
    ${className}
  `}
>
  {children}
</p>

  )
}
