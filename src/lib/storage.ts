import { createId } from "@paralleldrive/cuid2"
import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import { env } from "#/lib/env"

const IMAGE_EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
} as const

export type ImageContentType = keyof typeof IMAGE_EXTENSIONS

type StorageConfig = {
  endpoint: string
  region: string
  bucket: string
  accessKeyId: string
  secretAccessKey: string
  publicUrl: string
  forcePathStyle: boolean
}

let cachedConfig: StorageConfig | null = null
let cachedClient: S3Client | null = null

export function isStorageConfigured(): boolean {
  return Boolean(
    env.S3_ENDPOINT &&
    env.S3_REGION &&
    env.S3_BUCKET &&
    env.S3_ACCESS_KEY_ID &&
    env.S3_SECRET_ACCESS_KEY &&
    env.S3_PUBLIC_URL,
  )
}

export function getStorageConfig(): StorageConfig {
  if (cachedConfig) {
    return cachedConfig
  }

  cachedConfig = {
    endpoint: env.S3_ENDPOINT,
    region: env.S3_REGION,
    bucket: env.S3_BUCKET,
    accessKeyId: env.S3_ACCESS_KEY_ID,
    secretAccessKey: env.S3_SECRET_ACCESS_KEY,
    publicUrl: env.S3_PUBLIC_URL.replace(/\/+$/, ""),
    forcePathStyle: env.S3_FORCE_PATH_STYLE === "true",
  }

  return cachedConfig
}

function getS3Client(): S3Client {
  if (cachedClient) {
    return cachedClient
  }

  const config = getStorageConfig()

  cachedClient = new S3Client({
    endpoint: config.endpoint,
    region: config.region,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
    forcePathStyle: config.forcePathStyle,
  })

  return cachedClient
}

export function isImageContentType(
  contentType: string,
): contentType is ImageContentType {
  return Object.prototype.hasOwnProperty.call(IMAGE_EXTENSIONS, contentType)
}

export function createImageStorageKey(contentType: string): string {
  if (!isImageContentType(contentType)) {
    throw new Error("Nepalaikomas nuotraukos formatas")
  }

  return `images/${createId()}.${IMAGE_EXTENSIONS[contentType]}`
}

export function getPublicStorageUrl(key: string): string {
  const { publicUrl } = getStorageConfig()
  return `${publicUrl}/${key.replace(/^\/+/, "")}`
}

export function getStorageKeyFromPublicUrl(url: string): string | null {
  const { publicUrl } = getStorageConfig()
  const prefix = `${publicUrl}/`

  if (!url.startsWith(prefix)) {
    return null
  }

  return decodeURIComponent(url.slice(prefix.length))
}

export type CreateStorageUploadUrlInput = {
  key: string
  contentType: string
  expiresIn?: number
}

export async function createStorageUploadUrl({
  key,
  contentType,
  expiresIn = 300,
}: CreateStorageUploadUrlInput) {
  const config = getStorageConfig()

  const uploadUrl = await getSignedUrl(
    getS3Client(),
    new PutObjectCommand({
      Bucket: config.bucket,
      Key: key,
      ContentType: contentType,
    }),
    { expiresIn },
  )

  return {
    key,
    uploadUrl,
    publicUrl: getPublicStorageUrl(key),
  }
}

export async function deleteStorageObject(key: string): Promise<void> {
  const config = getStorageConfig()

  await getS3Client().send(
    new DeleteObjectCommand({
      Bucket: config.bucket,
      Key: key,
    }),
  )
}

export async function getStorageObject(key: string): Promise<{
  body: Buffer
  contentType: string | undefined
}> {
  const config = getStorageConfig()
  const result = await getS3Client().send(
    new GetObjectCommand({
      Bucket: config.bucket,
      Key: key,
    }),
  )

  if (!result.Body) {
    throw new Error("Nepavyko perskaityti įkeltos nuotraukos")
  }

  return {
    body: Buffer.from(await result.Body.transformToByteArray()),
    contentType: result.ContentType,
  }
}

export async function putStorageObject({
  key,
  body,
  contentType,
}: {
  key: string
  body: Buffer
  contentType: string
}): Promise<void> {
  const config = getStorageConfig()

  await getS3Client().send(
    new PutObjectCommand({
      Bucket: config.bucket,
      Key: key,
      Body: body,
      ContentType: contentType,
    }),
  )
}
