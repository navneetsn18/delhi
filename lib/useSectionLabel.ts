"use client"

import { useEffect, useState } from "react"

export function useActiveSection(sectionIds: string[], threshold: number = 0.2) {
  const [activeSection, setActiveSection] = useState<string>("hero")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      {
        rootMargin: "-30% 0px -40% 0px", // triggers when section is in middle of viewport
        threshold
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      sectionIds.forEach((id) => {
        const el = document.getElementById(id)
        if (el) observer.unobserve(el)
      })
    }
  }, [sectionIds, threshold])

  return activeSection
}
