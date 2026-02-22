"use client"

import type { EmailBlock, HeaderProps, HeroProps, TextProps, ImageProps, FooterProps } from "@/lib/email-builder-types"
import { HeaderBlock, HeroBlock, TextBlock, ImageBlock, FooterBlock } from "@/components/email-blocks"

/**
 * Simulates dark mode email client color inversion.
 * Light backgrounds become dark, light text stays light, dark backgrounds lighten slightly.
 */
function invertColor(hex: string): string {
  const c = hex.replace("#", "")
  const r = parseInt(c.substring(0, 2), 16)
  const g = parseInt(c.substring(2, 4), 16)
  const b = parseInt(c.substring(4, 6), 16)
  // perceived brightness (0-255)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000

  if (brightness > 180) {
    // light color -> darken heavily
    return `#${clamp(Math.round(r * 0.15)).toString(16).padStart(2, "0")}${clamp(Math.round(g * 0.15)).toString(16).padStart(2, "0")}${clamp(Math.round(b * 0.18)).toString(16).padStart(2, "0")}`
  }
  if (brightness > 80) {
    // mid-range -> slightly lighter
    return `#${clamp(Math.round(r * 0.6 + 40)).toString(16).padStart(2, "0")}${clamp(Math.round(g * 0.6 + 40)).toString(16).padStart(2, "0")}${clamp(Math.round(b * 0.6 + 40)).toString(16).padStart(2, "0")}`
  }
  // already dark -> lighten a bit
  return `#${clamp(Math.round(r + 30)).toString(16).padStart(2, "0")}${clamp(Math.round(g + 30)).toString(16).padStart(2, "0")}${clamp(Math.round(b + 30)).toString(16).padStart(2, "0")}`
}

function invertTextColor(hex: string): string {
  const c = hex.replace("#", "")
  const r = parseInt(c.substring(0, 2), 16)
  const g = parseInt(c.substring(2, 4), 16)
  const b = parseInt(c.substring(4, 6), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000

  if (brightness < 80) {
    // dark text -> lighten to near-white
    return "#e2e8f0"
  }
  // light text -> keep as-is (still readable on dark bg)
  return hex
}

function clamp(v: number): number {
  return Math.min(255, Math.max(0, v))
}

function applyDarkMode(props: Record<string, unknown>): Record<string, unknown> {
  const result = { ...props }
  if (typeof result.backgroundColor === "string") {
    result.backgroundColor = invertColor(result.backgroundColor)
  }
  if (typeof result.textColor === "string") {
    result.textColor = invertTextColor(result.textColor)
  }
  return result
}

interface BlockRendererProps {
  block: EmailBlock
  darkMode?: boolean
}

export function BlockRenderer({ block, darkMode = false }: BlockRendererProps) {
  const props = darkMode ? applyDarkMode(block.props as Record<string, unknown>) : block.props

  switch (block.type) {
    case "header":
      return <HeaderBlock {...(props as HeaderProps)} />
    case "hero":
      return <HeroBlock {...(props as HeroProps)} />
    case "text":
      return <TextBlock {...(props as TextProps)} />
    case "image":
      return <ImageBlock {...(props as ImageProps)} />
    case "footer":
      return <FooterBlock {...(props as FooterProps)} />
    default:
      return null
  }
}
