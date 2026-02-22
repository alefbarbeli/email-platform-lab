"use client"

import type { HeaderProps, HeroProps, TextProps, ImageProps, FooterProps } from "@/lib/email-builder-types"

export function HeaderBlock({ title, subtitle, backgroundColor, textColor }: HeaderProps) {
  return (
    <div style={{ backgroundColor, color: textColor }} className="px-8 py-6">
      <h1 className="text-xl font-bold">{title}</h1>
      {subtitle && <p className="mt-1 text-sm opacity-80">{subtitle}</p>}
    </div>
  )
}

export function HeroBlock({
  heading,
  subheading,
  buttonText,
  buttonUrl,
  backgroundColor,
  textColor,
}: HeroProps) {
  return (
    <div style={{ backgroundColor, color: textColor }} className="px-8 py-12 text-center">
      <h2 className="text-2xl font-bold">{heading}</h2>
      {subheading && <p className="mx-auto mt-3 max-w-md text-sm opacity-90">{subheading}</p>}
      {buttonText && (
        <a
          href={buttonUrl}
          className="mt-6 inline-block rounded-md bg-white/20 px-6 py-2.5 text-sm font-semibold backdrop-blur-sm transition-colors hover:bg-white/30"
          onClick={(e) => e.preventDefault()}
        >
          {buttonText}
        </a>
      )}
    </div>
  )
}

export function TextBlock({ content, fontSize, textColor, backgroundColor }: TextProps) {
  return (
    <div style={{ backgroundColor, color: textColor, fontSize }} className="px-8 py-6 leading-relaxed">
      {content}
    </div>
  )
}

export function ImageBlock({ src, alt, width, borderRadius }: ImageProps) {
  return (
    <div className="px-8 py-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        style={{ width, borderRadius }}
        className="mx-auto block h-auto"
      />
    </div>
  )
}

export function FooterBlock({ companyName, address, unsubscribeText, backgroundColor, textColor }: FooterProps) {
  return (
    <div style={{ backgroundColor, color: textColor }} className="px-8 py-6 text-center text-xs leading-relaxed">
      <p className="font-medium">{companyName}</p>
      <p className="mt-1">{address}</p>
      {unsubscribeText && (
        <p className="mt-3 underline opacity-70">{unsubscribeText}</p>
      )}
    </div>
  )
}
