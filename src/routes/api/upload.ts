import { createFileRoute } from "@tanstack/react-router"
import { eq } from "drizzle-orm"
import {
  createUploadRoute,
  s3Storage,
  UploadRouteError,
} from "@uploadcn/server"
import { auth } from "#/lib/auth"
import { db } from "#/lib/db"
import { image, user } from "#/lib/db/schema"
import { env } from "#/lib/env"
import { normalizeImage } from "#/lib/image-processing"
import {
  createImageStorageKey,
  deleteStorageObject,
  getPublicStorageUrl,
  getStorageObject,
  putStorageObject,
} from "#/lib/storage"

function buildUploadRoute() {
  return createUploadRoute({
    storage: s3Storage({
      bucket: env.S3_BUCKET,
      region: env.S3_REGION,
      accessKeyId: env.S3_ACCESS_KEY_ID,
      secretAccessKey: env.S3_SECRET_ACCESS_KEY,
      endpoint: env.S3_ENDPOINT,
      forcePathStyle: env.S3_FORCE_PATH_STYLE === "true",
      publicUrl: env.S3_PUBLIC_URL,
    }),
    maxFileSize: 25 * 1024 * 1024,
    allowedTypes: ["image/jpeg", "image/png", "image/webp"],
    getKey: () => createImageStorageKey("image/webp"),
    async authorize({ request }) {
      const session = await auth.api.getSession({
        headers: request.headers,
      })

      if (!session) {
        throw new UploadRouteError("Unauthorized", 401)
      }

      const purposeHeader = request.headers.get("x-upload-purpose")
      const purpose =
        purposeHeader === "avatar"
          ? "avatar"
          : purposeHeader === "editor"
            ? "editor"
            : "gallery"

      if (purpose === "gallery" && session.user.role !== "ADMIN") {
        throw new UploadRouteError("Forbidden", 403)
      }

      return { userId: session.user.id, purpose }
    },
    async onUploadComplete({ key, file, auth: authData }) {
      const original = await getStorageObject(key)

      let normalized
      try {
        normalized = await normalizeImage(original.body)
      } catch {
        await deleteStorageObject(key).catch(() => {})
        throw new UploadRouteError(
          "Nepalaikomas nuotraukos formatas",
          400,
          "rejected",
        )
      }

      const publicUrl = getPublicStorageUrl(key)

      try {
        await putStorageObject({
          key,
          body: normalized.buffer,
          contentType: normalized.contentType,
        })

        if (authData.purpose === "avatar") {
          await db
            .update(user)
            .set({ image: publicUrl })
            .where(eq(user.id, authData.userId))
        } else if (authData.purpose === "gallery") {
          const existing = await db.query.image.findFirst({
            where: eq(image.url, publicUrl),
          })

          if (!existing) {
            await db.insert(image).values({ url: publicUrl })
          }
        }
      } catch {
        await deleteStorageObject(key).catch(() => {})
        throw new UploadRouteError("Nepavyko apdoroti nuotraukos", 500)
      }

      return {
        width: normalized.width,
        height: normalized.height,
        name: file.name,
      }
    },
  })
}

let uploadRoute: ReturnType<typeof buildUploadRoute> | null = null

function getUploadRoute() {
  uploadRoute ??= buildUploadRoute()
  return uploadRoute
}

export const Route = createFileRoute("/api/upload")({
  server: {
    handlers: {
      POST: ({ request }) => getUploadRoute().POST(request),
    },
  },
})
