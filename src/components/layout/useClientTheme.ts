import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

export function useClientTheme() {
  const { resolvedTheme, ...rest } = useTheme()
  const [ theme, setClientTheme ] = useState("light");

  useEffect(() => {
    if (resolvedTheme) {
      setClientTheme(resolvedTheme)
    }
  }, [resolvedTheme])

  return { ...rest, theme }
}