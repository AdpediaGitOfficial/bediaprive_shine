type ContentProps = {
  children: React.ReactNode
  className?: string
}

export default function Content({ children, className = '' }: ContentProps) {
  return (
    <div
      className={`
        font-euclid
        font-light
        text-base
        md:text-[20px]
        leading-[120%]
        tracking-[0%]
        text-white
        ${className}
      `}
    >
      {children}
    </div>
  )
}
