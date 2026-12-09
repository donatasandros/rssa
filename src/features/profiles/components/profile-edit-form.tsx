import { AvatarUpload } from "#/components/avatar-upload"
import { Button } from "#/components/ui/button"
import { DialogFooter } from "#/components/ui/dialog"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "#/components/ui/field"
import { Input } from "#/components/ui/input"
import { toast } from "#/components/ui/toast"
import { useForm } from "@tanstack/react-form"
import { useRouter } from "@tanstack/react-router"
import { s3Adapter } from "@uploadcn/core"
import type { StoredObject, UploadItem } from "@uploadcn/core"
import * as React from "react"
import { profileNameSchema } from "../schemas"
import { updateProfile, updateProfileAvatar } from "../server"

type ProfileEditFormProps = {
  name: string
  image: string | null
  onSuccess: () => void
  onCancel: () => void
}

export function ProfileEditForm({
  name,
  image,
  onSuccess,
  onCancel,
}: ProfileEditFormProps) {
  const router = useRouter()
  const [currentImage, setCurrentImage] = React.useState(image)
  const avatarSrc =
    currentImage && currentImage !== "/defaultProfile.jpg" ? currentImage : null
  const adapter = React.useMemo(
    () =>
      s3Adapter({
        endpoint: "/api/upload",
        headers: { "x-upload-purpose": "avatar" },
      }),
    [],
  )

  React.useEffect(() => {
    setCurrentImage(image)
  }, [image])

  async function handleAvatarChange(item: UploadItem<StoredObject> | null) {
    const nextImage = item?.result?.url ?? null

    try {
      await updateProfileAvatar({ data: { image: nextImage } })
      setCurrentImage(nextImage)
      await router.invalidate()

      toast.add({
        type: "success",
        title: nextImage
          ? "Profilio nuotrauka atnaujinta"
          : "Profilio nuotrauka pašalinta",
      })
    } catch (error) {
      toast.add({
        type: "error",
        title: "Įvyko klaida, bandant atnaujinti profilio nuotrauką",
        description:
          error instanceof Error
            ? error.message
            : "Pabandykite dar kartą vėliau arba susisiekite su mumis.",
      })
    }
  }

  const form = useForm({
    defaultValues: { name },
    validators: {
      onSubmit: profileNameSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        await updateProfile({ data: value })
        await router.invalidate()

        toast.add({
          type: "success",
          title: "Profilis sėkmingai atnaujintas",
        })

        onSuccess()
      } catch (error) {
        toast.add({
          type: "error",
          title: "Įvyko klaida, bandant atnaujinti profilį",
          description:
            error instanceof Error
              ? error.message
              : "Pabandykite dar kartą vėliau arba susisiekite su mumis.",
        })
      }
    },
  })

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        event.stopPropagation()
        void form.handleSubmit()
      }}
      className="space-y-5"
    >
      <AvatarUpload
        adapter={adapter}
        src={avatarSrc}
        fallbackText={name}
        onChange={(item) => {
          void handleAvatarChange(item)
        }}
      />
      <FieldGroup>
        <form.Field name="name">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Slapyvardis</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={isInvalid}
                  autoComplete="off"
                />
                <FieldDescription>
                  Pakeitus slapyvardį, profilio nuoroda išliks nepakeista.
                </FieldDescription>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        </form.Field>
      </FieldGroup>
      <DialogFooter>
        <Button type="button" variant="outline" onClick={onCancel}>
          Atšaukti
        </Button>
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting] as const}
        >
          {([canSubmit, isSubmitting]) => (
            <Button type="submit" disabled={!canSubmit || isSubmitting}>
              {isSubmitting ? "Saugoma..." : "Išsaugoti pakeitimus"}
            </Button>
          )}
        </form.Subscribe>
      </DialogFooter>
    </form>
  )
}
