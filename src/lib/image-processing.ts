import sharp from "sharp"

const ALLOWED_IMAGE_FORMATS = new Set(["jpeg", "png", "webp"])
const MAX_INPUT_PIXELS = 50_000_000
const MAX_OUTPUT_DIMENSION = 2400

export type NormalizedImage = {
  buffer: Buffer
  contentType: "image/webp"
  extension: "webp"
  width: number
  height: number
  sourceFormat: string
}

export async function normalizeImage(input: Buffer): Promise<NormalizedImage> {
  const metadata = await sharp(input, {
    failOn: "error",
    limitInputPixels: MAX_INPUT_PIXELS,
  }).metadata()

  if (!ALLOWED_IMAGE_FORMATS.has(metadata.format)) {
    throw new Error("Nepalaikomas nuotraukos formatas")
  }

  const { data, info } = await sharp(input, {
    failOn: "error",
    limitInputPixels: MAX_INPUT_PIXELS,
  })
    .rotate()
    .resize({
      width: MAX_OUTPUT_DIMENSION,
      height: MAX_OUTPUT_DIMENSION,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 85, effort: 4 })
    .toBuffer({ resolveWithObject: true })

  return {
    buffer: data,
    contentType: "image/webp",
    extension: "webp",
    width: info.width,
    height: info.height,
    sourceFormat: metadata.format,
  }
}
