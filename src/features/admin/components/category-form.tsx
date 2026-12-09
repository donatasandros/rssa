import { useForm } from "@tanstack/react-form"
import { useRouter } from "@tanstack/react-router"
import { Button } from "#/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "#/components/ui/field"
import { Input } from "#/components/ui/input"
import { Textarea } from "#/components/ui/textarea"
import { toast } from "#/components/ui/toast"
import { categoryInputSchema } from "../schemas"
import { createCategory, updateCategory } from "../server"
import type { AdminCategory } from "../server"
import { DialogFooter } from "#/components/ui/dialog"

type CategoryFormProps = {
  category?: AdminCategory | null
  onSuccess: () => void
  onCancel: () => void
}

export function CategoryForm({
  category = null,
  onSuccess,
  onCancel,
}: CategoryFormProps) {
  const router = useRouter()
  const isEdit = Boolean(category)

  const form = useForm({
    defaultValues: {
      title: category?.title ?? "",
      description: category?.description ?? "",
    },
    validators: {
      onSubmit: categoryInputSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        if (category) {
          await updateCategory({
            data: {
              id: category.id,
              ...value,
            },
          })
        } else {
          await createCategory({ data: value })
        }

        await router.invalidate()

        toast.add({
          type: "success",
          title: isEdit
            ? "Kategorija sėkmingai atnaujinta"
            : "Kategorija sėkmingai sukurta",
        })

        onSuccess()
      } catch {
        toast.add({
          type: "error",
          title: "Įvyko klaida, bandant išsaugoti kategoriją",
          description:
            "Pabandykite dar kartą vėliau arba susisiekite su mumis.",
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
      <FieldGroup>
        <form.Field name="title">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Pavadinimas</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="Varžybos"
                  autoComplete="off"
                />
                {isEdit && (
                  <FieldDescription>
                    Pakeitus pavadinimą, nuoroda išliks nepakeista.
                  </FieldDescription>
                )}
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        </form.Field>
        <form.Field name="description">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Aprašymas</FieldLabel>
                <Textarea
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="Trumpas kategorijos aprašymas"
                  rows={4}
                />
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
              {isSubmitting
                ? "Saugoma..."
                : isEdit
                  ? "Išsaugoti pakeitimus"
                  : "Sukurti kategoriją"}
            </Button>
          )}
        </form.Subscribe>
      </DialogFooter>
    </form>
  )
}
