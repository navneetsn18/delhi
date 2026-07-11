import React from "react"

interface PillProps {
  category: 'food' | 'move' | 'rest' | 'optional' | 'default' | string
}

export default function Pill({ category }: PillProps) {
  const getStyles = () => {
    switch (category) {
      case "food":
        return "border-[#e8b44c]/30 text-[#e8b44c] bg-[#e8b44c]/5"
      case "move":
        return "border-[#9fd0c9]/30 text-[#9fd0c9] bg-[#9fd0c9]/5"
      case "rest":
        return "border-[#c9a7e0]/30 text-[#c9a7e0] bg-[#c9a7e0]/5"
      case "optional":
      default:
        return "border-[#8b90a6]/30 text-[#8b90a6] bg-[#8b90a6]/5"
    }
  }

  return (
    <span
      className={`inline-block px-2.5 py-0.5 text-[9px] font-mono tracking-[0.25em] uppercase border rounded-full font-medium ${getStyles()}`}
    >
      {category}
    </span>
  )
}
