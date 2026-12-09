import * as React from "react"
import { createFileRoute, useRouter } from "@tanstack/react-router"
import { TrashIcon } from "lucide-react"
import { s3Adapter } from "@uploadcn/core"
import { Button } from "#/components/ui/button"
import {
  Upload,
  UploadDropzone,
  UploadDropzoneDescription,
  UploadDropzoneHeader,
  UploadDropzoneMedia,
  UploadDropzoneTitle,
  UploadItem,
  UploadItemActions,
  UploadItemContent,
  UploadItemDescription,
  UploadItemMedia,
  UploadItemProgress,
  UploadItemTitle,
  UploadList,
} from "#/components/ui/upload"
import { toast } from "#/components/ui/toast"
import { ImageDeleteDialog } from "#/features/admin/components/image-delete-dialog"
import { PageHeader } from "#/features/admin/components/page-header"
import { getAdminImages } from "#/features/admin/images"
import type { AdminImage } from "#/features/admin/images"
import { seoMeta } from "#/lib/seo"

export const Route = createFileRoute("/_admin/valdymas/nuotraukos")({
  head: () =>
    seoMeta({
      title: "Nuotraukos",
      description: "RSŠA nuotraukų administravimas.",
      noIndex: true,
    }),
  loader: () => getAdminImages(),
  component: ImagesPage,
})

function ImagesPage() {
  const images = Route.useLoaderData()
  const router = useRouter()
  const [deleteTarget, setDeleteTarget] = React.useState<AdminImage | null>(
    null,
  )
  const adapter = React.useMemo(
    () => s3Adapter({ endpoint: "/api/upload" }),
    [],
  )

  return (
    <div className="space-y-6">
      <PageHeader
        title="Nuotraukos"
        description="Įkelkite ir tvarkykite viešos galerijos nuotraukas."
      />
      <Upload
        adapter={adapter}
        accept="image/*"
        maxFiles={50}
        maxSize={25 * 1024 * 1024}
        concurrency={4}
        onComplete={() => {
          toast.add({
            type: "success",
            title: "Nuotraukų įkėlimas baigtas",
          })
          void router.invalidate()
        }}
      >
        <UploadDropzone>
          <UploadDropzoneHeader>
            <UploadDropzoneMedia variant="icon" />
            <UploadDropzoneTitle>Nutempkite nuotraukas čia</UploadDropzoneTitle>
            <UploadDropzoneDescription>
              arba spustelėkite, kad pasirinktumėte · iki 50 nuotraukų
            </UploadDropzoneDescription>
          </UploadDropzoneHeader>
        </UploadDropzone>
        <UploadList>
          <UploadItem>
            <UploadItemMedia />
            <UploadItemContent>
              <UploadItemTitle />
              <UploadItemDescription />
            </UploadItemContent>
            <UploadItemActions />
            <UploadItemProgress />
          </UploadItem>
        </UploadList>
      </Upload>
      <div className="overflow-hidden rounded-lg border">
        <div className="bg-muted flex items-center justify-between border-b px-4 py-3">
          <h2 className="text-sm font-medium">Visos nuotraukos</h2>
          <span className="text-muted-foreground text-sm tabular-nums">
            {images.length}
          </span>
        </div>
        <div className="grid gap-3 p-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {images.map((image) => (
            <div
              key={image.id}
              className="group bg-muted relative overflow-hidden rounded-lg border"
            >
              <img
                src={image.url}
                alt="Nuotrauka"
                loading="lazy"
                decoding="async"
                className="aspect-square w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/35" />
              <Button
                type="button"
                size="icon-sm"
                variant="destructive"
                className="absolute top-2 right-2 z-10 opacity-100 sm:opacity-0 sm:group-hover:opacity-100"
                aria-label="Ištrinti nuotrauką"
                onClick={() => setDeleteTarget(image)}
              >
                <TrashIcon />
              </Button>
            </div>
          ))}
        </div>
      </div>
      <ImageDeleteDialog
        image={deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
      />
    </div>
  )
}
