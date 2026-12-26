"use client"
import { useEffect, useRef, useState } from "react"

export const useEqualHeight = <T extends HTMLElement>() => {
  const refs = useRef<(T | null)[]>([])
  const [maxHeight, setMaxHeight] = useState(0)

  useEffect(() => {
    const calculateHeight = () => {
      const heights = refs.current.map((el) => el?.offsetHeight || 0)
      setMaxHeight(Math.max(...heights))
    }

    calculateHeight()

    window.addEventListener("resize", calculateHeight)
    return () => window.removeEventListener("resize", calculateHeight)
  }, [])

  return { refs, maxHeight }
}