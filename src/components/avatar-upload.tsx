import * as React from "react"
import type { UploadAdapter, UploadItem } from "@uploadcn/core"
import {
  Upload as UploadPrimitive,
  useUploadContext,
  useUploadSelector,
} from "@uploadcn/react"
import { cn } from "#/lib/utils"
import { useCropQueue } from "#/hooks/use-crop-queue.ts"
import { ImageCropper } from "#/components/ui/image-cropper.tsx"
import { NativeButton, Upload, UploadTrigger } from "#/components/ui/upload.tsx"
import { CameraIcon, UserIcon, CircleAlertIcon } from "lucide-react"

interface AvatarUploadProps<TResult> {
  adapter?: UploadAdapter<TResult>
  src?: string | null
  fallbackText?: string
  size?: number
  onChange?: (item: UploadItem<TResult> | null) => void
  name?: string
  className?: string
}

function AvatarUpload<TResult = unknown>({
  adapter,
  src,
  fallbackText,
  size = 512,
  onChange,
  name,
  className,
}: AvatarUploadProps<TResult>) {
  const crops = useCropQueue()
  const { request } = crops
  const transform = React.useCallback((file: File) => request(file), [request])

  return (
    <Upload
      adapter={adapter}
      accept="image/*"
      maxSize={10 * 1000 * 1000}
      multiple={false}
      transform={transform}
      onSuccess={onChange}
      name={name}
      className={cn("w-auto flex-row items-center gap-4", className)}
    >
      <AvatarPreview fallbackSrc={src ?? null} fallbackText={fallbackText} />
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <UploadTrigger>
            <CameraIcon data-icon="inline-start" />
            {src ? "Pakeisti nuotrauką" : "Įkelti nuotrauką"}
          </UploadTrigger>
          <AvatarRemove
            hasAvatar={Boolean(src)}
            onRemove={() => onChange?.(null)}
          />
        </div>
        <AvatarHint />
      </div>
      <ImageCropper
        file={crops.current}
        cropShape="round"
        aspect={1}
        output={{
          maxWidth: size,
          maxHeight: size,
          type: "image/webp",
          quality: 0.9,
        }}
        onCrop={crops.complete}
        onCancel={crops.skip}
        title="Apkirpkite nuotrauką"
      />
    </Upload>
  )
}

function useAvatarItem() {
  const { uploader } = useUploadContext()
  return useUploadSelector(uploader, (state) => state.items.at(-1) ?? null)
}

function getUploadedUrl(item: UploadItem<unknown> | null) {
  const result = item?.result

  if (result && typeof result === "object" && "url" in result) {
    const url = (result as { url?: unknown }).url

    if (typeof url === "string") {
      return url
    }
  }

  return null
}

function AvatarPreview({
  fallbackSrc,
  fallbackText,
}: {
  fallbackSrc: string | null
  fallbackText?: string
}) {
  const item = useAvatarItem()
  const { openFileDialog } = useUploadContext()
  const [imageFailed, setImageFailed] = React.useState(false)
  const [uploadedFailed, setUploadedFailed] = React.useState(false)
  const uploadedUrl = getUploadedUrl(item)
  const radius = 46
  const circumference = 2 * Math.PI * radius
  const initial = fallbackText?.trim().charAt(0).toLocaleUpperCase("lt-LT")

  React.useEffect(() => {
    setImageFailed(false)
  }, [fallbackSrc])

  React.useEffect(() => {
    setUploadedFailed(false)
  }, [uploadedUrl])

  const uploading =
    item &&
    (item.status === "uploading" ||
      item.status === "queued" ||
      item.status === "validating")

  return (
    <button
      type="button"
      onClick={openFileDialog}
      aria-label="Pakeisti profilio nuotrauką"
      className="group/avatar focus-visible:ring-ring/50 relative size-20 shrink-0 rounded-full outline-none focus-visible:ring-3"
    >
      <span className="bg-muted text-muted-foreground absolute inset-1 flex items-center justify-center overflow-hidden rounded-full">
        {uploadedUrl && !uploadedFailed ? (
          <img
            src={uploadedUrl}
            alt=""
            className="animate-in fade-in-0 size-full object-cover duration-300 motion-reduce:animate-none"
            onError={() => setUploadedFailed(true)}
          />
        ) : item &&
          item.status !== "rejected" &&
          item.status !== "cancelled" ? (
          <UploadPrimitive.Item
            item={item}
            render={<span className="contents" />}
          >
            <UploadPrimitive.Preview
              thumbnailSize={256}
              className="animate-in fade-in-0 size-full object-cover duration-300 motion-reduce:animate-none"
            />
          </UploadPrimitive.Item>
        ) : fallbackSrc && !imageFailed ? (
          <img
            src={fallbackSrc}
            alt=""
            className="size-full object-cover"
            onError={() => setImageFailed(true)}
          />
        ) : initial ? (
          <span className="text-2xl font-medium" aria-hidden>
            {initial}
          </span>
        ) : (
          <UserIcon className="size-8" aria-hidden />
        )}
        <span className="bg-background/60 absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover/avatar:opacity-100 group-focus-visible/avatar:opacity-100">
          <CameraIcon className="size-5" aria-hidden />
        </span>
      </span>
      {item ? (
        <UploadPrimitive.Item
          item={item}
          render={<span className="contents" />}
        >
          <UploadPrimitive.Progress
            className={cn(
              "pointer-events-none absolute inset-0 transition-opacity",
              !uploading && "opacity-0",
            )}
            render={(props, state) => (
              <svg {...props} viewBox="0 0 100 100" aria-hidden={!uploading}>
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  strokeWidth="4"
                  className="stroke-muted"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={radius}
                  fill="none"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={circumference * (1 - state.percent / 100)}
                  className="stroke-primary origin-center -rotate-90 transition-[stroke-dashoffset] duration-300 motion-reduce:transition-none"
                />
              </svg>
            )}
          />
        </UploadPrimitive.Item>
      ) : null}
    </button>
  )
}

function AvatarRemove({
  hasAvatar,
  onRemove,
}: {
  hasAvatar: boolean
  onRemove: () => void
}) {
  const { uploader } = useUploadContext()
  if (!hasAvatar) return null
  return (
    <NativeButton
      variant="ghost"
      size="sm"
      onClick={() => {
        uploader.remove()
        onRemove()
      }}
    >
      Pašalinti
    </NativeButton>
  )
}

function AvatarHint() {
  const item = useAvatarItem()
  if (item?.status === "error" || item?.status === "rejected") {
    return (
      <p className="text-destructive inline-flex items-center gap-1 text-xs">
        <CircleAlertIcon className="size-3" aria-hidden />
        {item.issues[0]?.message ?? item.error?.message}
      </p>
    )
  }
  return <p className="text-muted-foreground text-xs">JPG, PNG arba WebP.</p>
}

export { AvatarUpload, type AvatarUploadProps }
