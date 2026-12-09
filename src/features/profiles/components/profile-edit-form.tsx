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
import { profileNameSchema } from "../schemas"
import { updateProfile } from "../server"

type ProfileEditFormProps = {
  name: string
  onSuccess: () => void
  onCancel: () => void
}

export function ProfileEditForm({
  name,
  onSuccess,
  onCancel,
}: ProfileEditFormProps) {
  const router = useRouter()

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
          title: "Įvyko klaida, bandant  atnaujinti profilį",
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
