import * as React from "react"
import { EditorContent, useEditor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Placeholder from "@tiptap/extension-placeholder"
import Image from "@tiptap/extension-image"
import { s3Adapter } from "@uploadcn/core"
import type { StoredObject, UploadItem } from "@uploadcn/core"
import {
  BoldIcon,
  Heading1Icon,
  Heading2Icon,
  Heading3Icon,
  ImageIcon,
  ItalicIcon,
  ListIcon,
  ListOrderedIcon,
  MinusIcon,
  QuoteIcon,
  Redo2Icon,
  StrikethroughIcon,
  UnderlineIcon,
  Undo2Icon,
} from "lucide-react"
import { Button } from "#/components/ui/button"
import { Separator } from "#/components/ui/separator"
import { cn } from "#/lib/utils"
import { Skeleton } from "#/components/ui/skeleton"
import { Upload, UploadTrigger } from "#/components/ui/upload"
import { toast } from "#/components/ui/toast"

type RichTextEditorProps = {
  value: string
  onChange: (html: string) => void
  placeholder?: string
  invalid?: boolean
}

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Rašykite temos turinį...",
  invalid = false,
}: RichTextEditorProps) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
          HTMLAttributes: { class: "tiptap-heading" },
        },
        orderedList: {
          HTMLAttributes: { class: "list-decimal" },
        },
        bulletList: {
          HTMLAttributes: { class: "list-disc" },
        },
        code: {
          HTMLAttributes: { class: "rounded-md bg-muted p-1" },
        },
        codeBlock: {
          HTMLAttributes: {
            class: "rounded-md bg-muted p-3 text-sm",
          },
        },
        blockquote: {
          HTMLAttributes: { class: "border-l-2 pl-4 italic" },
        },
      }),
      Placeholder.configure({
        placeholder,
        emptyEditorClass: "is-editor-empty first:before:text-muted-foreground!",
      }),
      Image.configure({
        inline: false,
        allowBase64: false,
        HTMLAttributes: { class: "rounded-lg" },
      }),
    ],
    content: value,
    onUpdate: ({ editor: e }) => {
      onChange(e.isEmpty ? "" : e.getHTML())
    },
    editorProps: {
      attributes: {
        class:
          "min-h-64 max-h-[70vh] px-2.5! py-2! overflow-y-auto focus:outline-none typeset",
      },
    },
  })

  React.useEffect(() => {
    if (!editor) return

    if (value !== editor.getHTML()) {
      editor.commands.setContent(value, { emitUpdate: false })
    }
  }, [editor, value])

  const imageAdapter = React.useMemo(
    () =>
      s3Adapter({
        endpoint: "/api/upload",
        headers: { "x-upload-purpose": "editor" },
      }),
    [],
  )

  const handleImageUpload = React.useCallback(
    (item: UploadItem<StoredObject>) => {
      const url = item.result?.url

      if (!editor || !url) return

      editor.chain().focus().setImage({ src: url, alt: item.file.name }).run()
    },
    [editor],
  )

  if (!editor) {
    return <Skeleton className="min-h-74" />
  }

  return (
    <div
      aria-invalid={invalid}
      className={cn(
        "text-foreground border-input aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 overflow-hidden rounded-lg border bg-transparent aria-invalid:ring-3",
      )}
    >
      <div className="bg-muted/50 flex flex-wrap items-center gap-1 border-b p-1">
        <ToolbarButton
          label="Paryškinti tekstą"
          active={editor.isActive("bold")}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <BoldIcon />
        </ToolbarButton>

        <ToolbarButton
          label="Pakreipti tekstą"
          active={editor.isActive("italic")}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <ItalicIcon />
        </ToolbarButton>

        <ToolbarButton
          label="Perbraukti tekstą"
          active={editor.isActive("strike")}
          onClick={() => editor.chain().focus().toggleStrike().run()}
        >
          <StrikethroughIcon />
        </ToolbarButton>

        <ToolbarButton
          label="Pabraukti tekstą"
          active={editor.isActive("underline")}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon />
        </ToolbarButton>

        <Separator orientation="vertical" className="mx-1 h-6" />

        <ToolbarButton
          label="1 antraštė"
          active={editor.isActive("heading", { level: 1 })}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
        >
          <Heading1Icon />
        </ToolbarButton>

        <ToolbarButton
          label="2 antraštė"
          active={editor.isActive("heading", { level: 2 })}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          <Heading2Icon />
        </ToolbarButton>

        <ToolbarButton
          label="3 antraštė"
          active={editor.isActive("heading", { level: 3 })}
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
        >
          <Heading3Icon />
        </ToolbarButton>

        <Separator orientation="vertical" className="mx-1 h-6" />

        <ToolbarButton
          label="Sąrašas su ženkleliais"
          active={editor.isActive("bulletList")}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <ListIcon />
        </ToolbarButton>

        <ToolbarButton
          label="Numeruotas sąrašas"
          active={editor.isActive("orderedList")}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrderedIcon />
        </ToolbarButton>

        <ToolbarButton
          label="Įterpti citatą"
          active={editor.isActive("blockquote")}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
        >
          <QuoteIcon />
        </ToolbarButton>

        <ToolbarButton
          label="Skiriamoji linija"
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
        >
          <MinusIcon />
        </ToolbarButton>

        <Upload<StoredObject>
          adapter={imageAdapter}
          accept="image/jpeg,image/png,image/webp"
          maxSize={25 * 1024 * 1024}
          multiple={false}
          className="contents"
          onSuccess={handleImageUpload}
          onError={(item, error) => {
            toast.add({
              type: "error",
              title: "Nepavyko įkelti nuotraukos",
              description: `${item.file.name}: ${error.message}`,
            })
          }}
        >
          <UploadTrigger
            variant="ghost"
            size="icon-sm"
            aria-label="Įkelti nuotrauką"
            title="Įkelti nuotrauką"
          >
            <ImageIcon />
          </UploadTrigger>
        </Upload>

        <Separator orientation="vertical" className="mx-1 h-6" />

        <ToolbarButton
          label="Anuliuoti paskutinį veiksmą"
          onClick={() => editor.chain().focus().undo().run()}
        >
          <Undo2Icon />
        </ToolbarButton>

        <ToolbarButton
          label="Atkurti"
          onClick={() => editor.chain().focus().redo().run()}
        >
          <Redo2Icon />
        </ToolbarButton>
      </div>

      <EditorContent editor={editor} />
    </div>
  )
}

type ToolbarButtonProps = {
  label: string
  active?: boolean
  onClick: () => void
  children: React.ReactNode
}

function ToolbarButton({
  label,
  active = false,
  onClick,
  children,
}: ToolbarButtonProps) {
  return (
    <Button
      type="button"
      size="icon-sm"
      variant={active ? "secondary" : "ghost"}
      aria-label={label}
      title={label}
      aria-pressed={active}
      onClick={onClick}
    >
      {children}
    </Button>
  )
}
