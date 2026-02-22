"use client"

import type {
  EmailBlock,
  BlockProps,
  HeaderProps,
  HeroProps,
  TextProps,
  ImageProps,
  FooterProps,
} from "@/lib/email-builder-types"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Type, ImageIcon, Layout, Heading1, PanelBottom } from "lucide-react"

const BLOCK_ICONS: Record<string, React.ReactNode> = {
  header: <Heading1 className="h-4 w-4" />,
  hero: <Layout className="h-4 w-4" />,
  text: <Type className="h-4 w-4" />,
  image: <ImageIcon className="h-4 w-4" />,
  footer: <PanelBottom className="h-4 w-4" />,
}

interface InspectorProps {
  block: EmailBlock
  onUpdate: (id: string, props: BlockProps) => void
}

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      {children}
    </div>
  )
}

function HeaderInspector({ props, onChange }: { props: HeaderProps; onChange: (p: HeaderProps) => void }) {
  return (
    <div className="flex flex-col gap-4">
      <FieldRow label="Title">
        <Input value={props.title} onChange={(e) => onChange({ ...props, title: e.target.value })} />
      </FieldRow>
      <FieldRow label="Subtitle">
        <Input value={props.subtitle} onChange={(e) => onChange({ ...props, subtitle: e.target.value })} />
      </FieldRow>
      <Separator />
      <FieldRow label="Background Color">
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={props.backgroundColor}
            onChange={(e) => onChange({ ...props, backgroundColor: e.target.value })}
            className="h-8 w-8 cursor-pointer rounded border border-border"
          />
          <Input value={props.backgroundColor} onChange={(e) => onChange({ ...props, backgroundColor: e.target.value })} className="flex-1" />
        </div>
      </FieldRow>
      <FieldRow label="Text Color">
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={props.textColor}
            onChange={(e) => onChange({ ...props, textColor: e.target.value })}
            className="h-8 w-8 cursor-pointer rounded border border-border"
          />
          <Input value={props.textColor} onChange={(e) => onChange({ ...props, textColor: e.target.value })} className="flex-1" />
        </div>
      </FieldRow>
    </div>
  )
}

function HeroInspector({ props, onChange }: { props: HeroProps; onChange: (p: HeroProps) => void }) {
  return (
    <div className="flex flex-col gap-4">
      <FieldRow label="Heading">
        <Input value={props.heading} onChange={(e) => onChange({ ...props, heading: e.target.value })} />
      </FieldRow>
      <FieldRow label="Subheading">
        <Textarea value={props.subheading} onChange={(e) => onChange({ ...props, subheading: e.target.value })} rows={2} />
      </FieldRow>
      <FieldRow label="Button Text">
        <Input value={props.buttonText} onChange={(e) => onChange({ ...props, buttonText: e.target.value })} />
      </FieldRow>
      <FieldRow label="Button URL">
        <Input value={props.buttonUrl} onChange={(e) => onChange({ ...props, buttonUrl: e.target.value })} />
      </FieldRow>
      <Separator />
      <FieldRow label="Background Color">
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={props.backgroundColor}
            onChange={(e) => onChange({ ...props, backgroundColor: e.target.value })}
            className="h-8 w-8 cursor-pointer rounded border border-border"
          />
          <Input value={props.backgroundColor} onChange={(e) => onChange({ ...props, backgroundColor: e.target.value })} className="flex-1" />
        </div>
      </FieldRow>
      <FieldRow label="Text Color">
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={props.textColor}
            onChange={(e) => onChange({ ...props, textColor: e.target.value })}
            className="h-8 w-8 cursor-pointer rounded border border-border"
          />
          <Input value={props.textColor} onChange={(e) => onChange({ ...props, textColor: e.target.value })} className="flex-1" />
        </div>
      </FieldRow>
    </div>
  )
}

function TextInspector({ props, onChange }: { props: TextProps; onChange: (p: TextProps) => void }) {
  return (
    <div className="flex flex-col gap-4">
      <FieldRow label="Content">
        <Textarea value={props.content} onChange={(e) => onChange({ ...props, content: e.target.value })} rows={4} />
      </FieldRow>
      <FieldRow label="Font Size">
        <Input value={props.fontSize} onChange={(e) => onChange({ ...props, fontSize: e.target.value })} placeholder="e.g. 16px" />
      </FieldRow>
      <Separator />
      <FieldRow label="Text Color">
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={props.textColor}
            onChange={(e) => onChange({ ...props, textColor: e.target.value })}
            className="h-8 w-8 cursor-pointer rounded border border-border"
          />
          <Input value={props.textColor} onChange={(e) => onChange({ ...props, textColor: e.target.value })} className="flex-1" />
        </div>
      </FieldRow>
      <FieldRow label="Background Color">
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={props.backgroundColor}
            onChange={(e) => onChange({ ...props, backgroundColor: e.target.value })}
            className="h-8 w-8 cursor-pointer rounded border border-border"
          />
          <Input value={props.backgroundColor} onChange={(e) => onChange({ ...props, backgroundColor: e.target.value })} className="flex-1" />
        </div>
      </FieldRow>
    </div>
  )
}

function ImageInspector({ props, onChange }: { props: ImageProps; onChange: (p: ImageProps) => void }) {
  return (
    <div className="flex flex-col gap-4">
      <FieldRow label="Image URL">
        <Input value={props.src} onChange={(e) => onChange({ ...props, src: e.target.value })} />
      </FieldRow>
      <FieldRow label="Alt Text">
        <Input value={props.alt} onChange={(e) => onChange({ ...props, alt: e.target.value })} />
      </FieldRow>
      <FieldRow label="Width">
        <Input value={props.width} onChange={(e) => onChange({ ...props, width: e.target.value })} placeholder="e.g. 100% or 400px" />
      </FieldRow>
      <FieldRow label="Border Radius">
        <Input value={props.borderRadius} onChange={(e) => onChange({ ...props, borderRadius: e.target.value })} placeholder="e.g. 8px" />
      </FieldRow>
    </div>
  )
}

function FooterInspector({ props, onChange }: { props: FooterProps; onChange: (p: FooterProps) => void }) {
  return (
    <div className="flex flex-col gap-4">
      <FieldRow label="Company Name">
        <Input value={props.companyName} onChange={(e) => onChange({ ...props, companyName: e.target.value })} />
      </FieldRow>
      <FieldRow label="Address">
        <Textarea value={props.address} onChange={(e) => onChange({ ...props, address: e.target.value })} rows={2} />
      </FieldRow>
      <FieldRow label="Unsubscribe Text">
        <Input value={props.unsubscribeText} onChange={(e) => onChange({ ...props, unsubscribeText: e.target.value })} />
      </FieldRow>
      <Separator />
      <FieldRow label="Background Color">
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={props.backgroundColor}
            onChange={(e) => onChange({ ...props, backgroundColor: e.target.value })}
            className="h-8 w-8 cursor-pointer rounded border border-border"
          />
          <Input value={props.backgroundColor} onChange={(e) => onChange({ ...props, backgroundColor: e.target.value })} className="flex-1" />
        </div>
      </FieldRow>
      <FieldRow label="Text Color">
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={props.textColor}
            onChange={(e) => onChange({ ...props, textColor: e.target.value })}
            className="h-8 w-8 cursor-pointer rounded border border-border"
          />
          <Input value={props.textColor} onChange={(e) => onChange({ ...props, textColor: e.target.value })} className="flex-1" />
        </div>
      </FieldRow>
    </div>
  )
}

export function Inspector({ block, onUpdate }: InspectorProps) {
  const handleChange = (newProps: BlockProps) => {
    onUpdate(block.id, newProps)
  }

  return (
    <div className="flex h-full flex-col border-l border-border bg-card">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        {BLOCK_ICONS[block.type]}
        <h3 className="text-sm font-semibold capitalize text-foreground">{block.type} Block</h3>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-4">
          {block.type === "header" && (
            <HeaderInspector props={block.props as HeaderProps} onChange={handleChange} />
          )}
          {block.type === "hero" && (
            <HeroInspector props={block.props as HeroProps} onChange={handleChange} />
          )}
          {block.type === "text" && (
            <TextInspector props={block.props as TextProps} onChange={handleChange} />
          )}
          {block.type === "image" && (
            <ImageInspector props={block.props as ImageProps} onChange={handleChange} />
          )}
          {block.type === "footer" && (
            <FooterInspector props={block.props as FooterProps} onChange={handleChange} />
          )}
        </div>
      </ScrollArea>
    </div>
  )
}
