export const SITE_NAME = "Respublikinė sportinio šaudymo asociacija"
export const SITE_SHORT_NAME = "RSŠA"
export const SITE_URL = "https://rssa.lt"

export const DEFAULT_TITLE = SITE_NAME
export const DEFAULT_DESCRIPTION =
  "Respublikinė sportinio šaudymo asociacija, tai 7 fizinių asmenų 2011 m. įkurta asociacija, vienijanti šaudymo mėgėjus."

type SeoOptions = {
  title?: string
  description?: string
  noIndex?: boolean
  type?: "website" | "article"
}

export function seoMeta({
  title,
  description = DEFAULT_DESCRIPTION,
  noIndex = false,
  type = "website",
}: SeoOptions = {}) {
  const fullTitle = title ? `${title} / ${SITE_SHORT_NAME}` : DEFAULT_TITLE

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      {
        name: "robots",
        content: noIndex ? "noindex, nofollow" : "index, follow",
      },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: type },
      { property: "og:locale", content: "lt_LT" },
      { property: "og:site_name", content: SITE_NAME },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }
}
