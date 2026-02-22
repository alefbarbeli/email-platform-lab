"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import {
  DndContext,
  DragOverlay,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragStartEvent,
  type DragEndEvent,
} from "@dnd-kit/core"
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { useDraggable } from "@dnd-kit/core"
import {
  FilePlus,
  Save,
  Upload,
  Eye,
  EyeOff,
  GripVertical,
  Trash2,
  Heading1,
  Layout,
  Type,
  ImageIcon,
  PanelBottom,
  X,
  Mail,
  Moon,
  Sun,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import type { BlockType, EmailBlock, BlockProps } from "@/lib/email-builder-types"
import { DEFAULT_PROPS, DEFAULT_TEMPLATE } from "@/lib/email-builder-types"
import { BlockRenderer } from "@/components/block-renderer"
import { Inspector } from "@/components/inspector"

// ---------- Palette item (draggable from left panel) ----------

const PALETTE_ITEMS: { type: BlockType; label: string; icon: React.ReactNode }[] = [
  { type: "header", label: "Header", icon: <Heading1 className="h-4 w-4" /> },
  { type: "hero", label: "Hero", icon: <Layout className="h-4 w-4" /> },
  { type: "text", label: "Text", icon: <Type className="h-4 w-4" /> },
  { type: "image", label: "Image", icon: <ImageIcon className="h-4 w-4" /> },
  { type: "footer", label: "Footer", icon: <PanelBottom className="h-4 w-4" /> },
]

function PaletteItem({ type, label, icon }: { type: BlockType; label: string; icon: React.ReactNode }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: { fromPalette: true, type },
  })

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={cn(
        "flex cursor-grab items-center gap-3 rounded-lg border border-border bg-background px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground/20 hover:bg-accent active:cursor-grabbing",
        isDragging && "opacity-50"
      )}
    >
      <span className="text-muted-foreground">{icon}</span>
      {label}
    </div>
  )
}

// ---------- Sortable canvas block ----------

function SortableBlock({
  block,
  isSelected,
  isPreview,
  darkMode,
  onSelect,
  onDelete,
}: {
  block: EmailBlock
  isSelected: boolean
  isPreview: boolean
  darkMode: boolean
  onSelect: () => void
  onDelete: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: block.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group relative",
        isDragging && "z-50 opacity-60",
        !isPreview && "rounded-lg",
        !isPreview && isSelected && "ring-2 ring-primary ring-offset-2 ring-offset-background",
        !isPreview && !isSelected && "ring-1 ring-transparent hover:ring-border"
      )}
      onClick={(e) => {
        e.stopPropagation()
        onSelect()
      }}
    >
      {!isPreview && (
        <div
          className={cn(
            "absolute -top-px left-0 right-0 z-10 flex items-center justify-between rounded-t-lg px-2 py-1 text-xs font-medium transition-opacity",
            isSelected
              ? "bg-primary text-primary-foreground opacity-100"
              : "bg-muted text-muted-foreground opacity-0 group-hover:opacity-100"
          )}
        >
          <div className="flex items-center gap-1">
            <button {...attributes} {...listeners} className="cursor-grab p-0.5 active:cursor-grabbing">
              <GripVertical className="h-3.5 w-3.5" />
            </button>
            <span className="capitalize">{block.type}</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
            className="rounded p-0.5 transition-colors hover:bg-destructive/20 hover:text-destructive"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
      <div className={cn(!isPreview && "overflow-hidden rounded-lg")}>
        <BlockRenderer block={block} darkMode={darkMode} />
      </div>
    </div>
  )
}

// ---------- Main page ----------

export default function EmailBuilderPage() {
  const [blocks, setBlocks] = useState<EmailBlock[]>(() =>
    DEFAULT_TEMPLATE.map((b) => ({ ...b, props: { ...b.props } }))
  )
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isPreview, setIsPreview] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [activeDragId, setActiveDragId] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  const selectedBlock = blocks.find((b) => b.id === selectedId) ?? null

  // --- Actions ---

  const handleNew = useCallback(() => {
    setBlocks([])
    setSelectedId(null)
  }, [])

  const handleSave = useCallback(() => {
    const json = JSON.stringify(blocks, null, 2)
    const blob = new Blob([json], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "email-template.json"
    a.click()
    URL.revokeObjectURL(url)
  }, [blocks])

  const handleLoad = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string) as EmailBlock[]
        setBlocks(data)
        setSelectedId(null)
      } catch {
        alert("Invalid JSON file")
      }
    }
    reader.readAsText(file)
    e.target.value = ""
  }, [])

  const handleUpdateBlock = useCallback((id: string, props: BlockProps) => {
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, props } : b)))
  }, [])

  const handleDeleteBlock = useCallback(
    (id: string) => {
      setBlocks((prev) => prev.filter((b) => b.id !== id))
      if (selectedId === id) setSelectedId(null)
    },
    [selectedId]
  )

  const createBlock = useCallback((type: BlockType): EmailBlock => {
    return {
      id: `block-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      type,
      props: { ...DEFAULT_PROPS[type] },
    }
  }, [])

  // --- DnD handlers ---

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveDragId(String(event.active.id))
  }, [])

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      setActiveDragId(null)
      const { active, over } = event

      if (!over) return

      const activeData = active.data.current as { fromPalette?: boolean; type?: BlockType } | undefined

      // Dropping from palette
      if (activeData?.fromPalette && activeData.type) {
        const newBlock = createBlock(activeData.type)
        const overIndex = blocks.findIndex((b) => b.id === over.id)
        if (overIndex >= 0) {
          setBlocks((prev) => {
            const copy = [...prev]
            copy.splice(overIndex + 1, 0, newBlock)
            return copy
          })
        } else {
          setBlocks((prev) => [...prev, newBlock])
        }
        setSelectedId(newBlock.id)
        return
      }

      // Reordering within canvas
      if (active.id !== over.id) {
        setBlocks((prev) => {
          const oldIndex = prev.findIndex((b) => b.id === active.id)
          const newIndex = prev.findIndex((b) => b.id === over.id)
          return arrayMove(prev, oldIndex, newIndex)
        })
      }
    },
    [blocks, createBlock]
  )

  const handleCanvasClick = useCallback(() => {
    setSelectedId(null)
  }, [])

  // Palette double-click to append
  const handlePaletteDoubleClick = useCallback(
    (type: BlockType) => {
      const newBlock = createBlock(type)
      setBlocks((prev) => [...prev, newBlock])
      setSelectedId(newBlock.id)
    },
    [createBlock]
  )

  if (!mounted) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Mail className="h-5 w-5 animate-pulse" />
          <span className="text-sm">Loading Email Builder...</span>
        </div>
      </div>
    )
  }

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex h-screen flex-col bg-background">
        {/* Top Bar */}
        <header className="flex h-12 shrink-0 items-center justify-between border-b border-border bg-card px-4">
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-foreground" />
            <h1 className="text-sm font-semibold text-foreground">Email Builder</h1>
            <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">MVP</span>
          </div>
          <div className="flex items-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="sm" onClick={handleNew} className="h-8 gap-1.5 px-2.5 text-xs">
                  <FilePlus className="h-3.5 w-3.5" />
                  New
                </Button>
              </TooltipTrigger>
              <TooltipContent>Clear all blocks</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="sm" onClick={handleSave} className="h-8 gap-1.5 px-2.5 text-xs">
                  <Save className="h-3.5 w-3.5" />
                  Save
                </Button>
              </TooltipTrigger>
              <TooltipContent>Download as JSON</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="sm" onClick={handleLoad} className="h-8 gap-1.5 px-2.5 text-xs">
                  <Upload className="h-3.5 w-3.5" />
                  Load
                </Button>
              </TooltipTrigger>
              <TooltipContent>Upload JSON template</TooltipContent>
            </Tooltip>
            <input ref={fileInputRef} type="file" accept=".json" className="hidden" onChange={handleFileChange} />
            <Separator orientation="vertical" className="mx-1 h-5" />
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={isPreview ? "default" : "ghost"}
                  size="sm"
                  onClick={() => {
                    setIsPreview((p) => !p)
                    if (!isPreview) setSelectedId(null)
                  }}
                  className="h-8 gap-1.5 px-2.5 text-xs"
                >
                  {isPreview ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  {isPreview ? "Edit" : "Preview"}
                </Button>
              </TooltipTrigger>
              <TooltipContent>{isPreview ? "Return to editor" : "Preview email"}</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={darkMode ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setDarkMode((d) => !d)}
                  className="h-8 gap-1.5 px-2.5 text-xs"
                >
                  {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                  {darkMode ? "Light" : "Dark"}
                </Button>
              </TooltipTrigger>
              <TooltipContent>{darkMode ? "Switch to light mode preview" : "Preview in dark mode"}</TooltipContent>
            </Tooltip>
          </div>
        </header>

        {/* Body */}
        <div className="flex flex-1 overflow-hidden">
          <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
            {/* Left Palette */}
            {!isPreview && (
              <aside className="flex w-56 shrink-0 flex-col border-r border-border bg-card">
                <div className="border-b border-border px-4 py-3">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Blocks</h2>
                </div>
                <ScrollArea className="flex-1">
                  <div className="flex flex-col gap-2 p-3">
                    {PALETTE_ITEMS.map((item) => (
                      <div key={item.type} onDoubleClick={() => handlePaletteDoubleClick(item.type)}>
                        <PaletteItem type={item.type} label={item.label} icon={item.icon} />
                      </div>
                    ))}
                  </div>
                  <div className="px-3 pb-3">
                    <p className="text-[11px] leading-relaxed text-muted-foreground">
                      Drag a block onto the canvas or double-click to add it.
                    </p>
                  </div>
                </ScrollArea>
              </aside>
            )}

            {/* Center Canvas */}
            <main className={cn("flex-1 overflow-hidden", darkMode ? "bg-neutral-900" : "bg-muted")} onClick={handleCanvasClick}>
              <ScrollArea className="h-full">
                <div className={cn("mx-auto py-8", isPreview ? "max-w-2xl" : "max-w-2xl px-8")}>
                  <div
                    className={cn(
                      "mx-auto overflow-hidden shadow-sm",
                      darkMode ? "bg-neutral-950" : "bg-background",
                      isPreview ? "rounded-none" : "rounded-xl border border-border"
                    )}
                  >
                    {blocks.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-24 text-center text-muted-foreground">
                        <Mail className="mb-4 h-10 w-10 opacity-40" />
                        <p className="text-sm font-medium">No blocks yet</p>
                        <p className="mt-1 text-xs">Drag blocks from the left panel or double-click to add them.</p>
                      </div>
                    ) : (
                      <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
                        <div className={cn(!isPreview && "flex flex-col gap-3 p-4")}>
                          {blocks.map((block) => (
                            <SortableBlock
                              key={block.id}
                              block={block}
                              isSelected={selectedId === block.id}
                              isPreview={isPreview}
                              darkMode={darkMode}
                              onSelect={() => setSelectedId(block.id)}
                              onDelete={() => handleDeleteBlock(block.id)}
                            />
                          ))}
                        </div>
                      </SortableContext>
                    )}
                  </div>
                </div>
              </ScrollArea>
            </main>

            {/* Drag overlay */}
            <DragOverlay>
              {activeDragId && activeDragId.startsWith("palette-") ? (
                <div className="rounded-lg border border-primary bg-primary/5 px-4 py-3 text-sm font-medium text-primary shadow-lg">
                  {PALETTE_ITEMS.find((i) => `palette-${i.type}` === activeDragId)?.label ?? "Block"}
                </div>
              ) : activeDragId ? (
                <div className="rounded-lg border border-border bg-card p-2 opacity-80 shadow-xl">
                  {blocks.find((b) => b.id === activeDragId) && (
                    <BlockRenderer block={blocks.find((b) => b.id === activeDragId)!} darkMode={darkMode} />
                  )}
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>

          {/* Right Inspector */}
          {!isPreview && selectedBlock && (
            <aside className="w-72 shrink-0">
              <div className="relative h-full">
                <button
                  onClick={() => setSelectedId(null)}
                  className="absolute right-3 top-3 z-10 rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
                <Inspector block={selectedBlock} onUpdate={handleUpdateBlock} />
              </div>
            </aside>
          )}
        </div>
      </div>
    </TooltipProvider>
  )
}
