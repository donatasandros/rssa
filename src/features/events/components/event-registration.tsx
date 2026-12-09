import { useForm } from "@tanstack/react-form"
import { useRouter } from "@tanstack/react-router"
import * as z from "zod"

import { Button } from "#/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "#/components/ui/field.tsx"
import { Input } from "#/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#/components/ui/select.tsx"
import { toast } from "#/components/ui/toast"
import { registerForEvent } from "#/features/admin/events"
import { DialogClose, DialogFooter } from "#/components/ui/dialog.tsx"

const registrationSchema = z.object({
  forename: z
    .string()
    .trim()
    .min(2, "Įveskite vardą")
    .max(100, "Vardas per ilgas"),
  surname: z
    .string()
    .trim()
    .min(2, "Įveskite pavardę")
    .max(100, "Pavardė per ilga"),
  gun: z.string().trim().min(1, "Įveskite ginklą").max(191, "Per ilgas"),
  optics: z.string().trim().min(1, "Įveskite optiką").max(191, "Per ilga"),
  category: z.string().min(1, "Pasirinkite kategoriją"),
})

type EventRegistrationProps = {
  eventId: string
  categories: string[]
  onSuccess?: () => void
}

export function EventRegistration({
  eventId,
  categories,
  onSuccess,
}: EventRegistrationProps) {
  const router = useRouter()
  const categoryItems = categories.map((category) => ({
    value: category,
    label: category,
  }))
  const defaultCategory = categories.length === 1 ? categories[0] : ""

  const form = useForm({
    defaultValues: {
      forename: "",
      surname: "",
      gun: "",
      optics: "",
      category: defaultCategory,
    },
    validators: {
      onSubmit: registrationSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        await registerForEvent({
          data: {
            eventId,
            ...value,
          },
        })

        form.reset()
        await router.invalidate()
        onSuccess?.()

        toast.add({
          type: "success",
          title: "Registracija į varžybas sėkminga",
          description: "Jūsų registracija priimta.",
        })
      } catch {
        toast.add({
          type: "error",
          title: "Įvyko klaida, bandant užsiregistruoti į varžybas",
          description:
            "Pabandykite dar kartą vėliau arba susisiekite su mumis kitais būdais.",
        })
      }
    },
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
    >
      <FieldGroup>
        <div className="grid gap-4 sm:grid-cols-2">
          <form.Field
            name="forename"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Vardas</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={isInvalid}
                    autoComplete="given-name"
                    placeholder="Jonas"
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />

          <form.Field
            name="surname"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Pavardė</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={isInvalid}
                    autoComplete="family-name"
                    placeholder="Jonaitis"
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <form.Field
            name="gun"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Ginklas</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={isInvalid}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />
          <form.Field
            name="optics"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Optika</FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(event) => field.handleChange(event.target.value)}
                    aria-invalid={isInvalid}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />
        </div>
        <form.Field
          name="category"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Kategorija</FieldLabel>
                <Select
                  name={field.name}
                  items={categoryItems}
                  value={field.state.value || null}
                  onValueChange={(value) => {
                    if (value !== null) {
                      field.handleChange(value)
                    }
                  }}
                >
                  <SelectTrigger
                    id={field.name}
                    className="w-full"
                    aria-invalid={isInvalid}
                  >
                    <SelectValue placeholder="Pasirinkite kategoriją" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />
        <DialogFooter>
          <DialogClose render={<Button variant="outline">Atšaukti</Button>} />
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting] as const}
          >
            {([canSubmit, isSubmitting]) => (
              <Button type="submit" disabled={!canSubmit || isSubmitting}>
                {isSubmitting ? "Registruojamasi..." : "Registruotis"}
              </Button>
            )}
          </form.Subscribe>
        </DialogFooter>
      </FieldGroup>
    </form>
  )
}
