import { useForm } from "@tanstack/react-form"
import { Link, useRouter } from "@tanstack/react-router"

import { Button } from "#/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "#/components/ui/field.tsx"
import { Checkbox } from "#/components/ui/checkbox"
import { Input } from "#/components/ui/input"
import { toast } from "#/components/ui/toast"
import { RichTextEditor } from "#/features/forum/components/rich-text-editor"
import { EVENT_CATEGORIES, eventInputSchema } from "../schemas"
import type { EventCategory } from "../schemas"
import { createEvent, updateEvent } from "../events"

export type EventFormEvent = {
  id: string
  title: string
  date: string
  categories: EventCategory[]
  content: string
}

type EventFormProps = {
  mode?: "create" | "edit"
  event?: EventFormEvent
}

export function EventForm({ mode = "create", event }: EventFormProps = {}) {
  const router = useRouter()
  const isEdit = mode === "edit" && Boolean(event)
  const submitLabel = isEdit ? "Atnaujinti varžybas" : "Sukurti varžybas"
  const submittingLabel = isEdit ? "Atnaujinama..." : "Kuriama..."

  const form = useForm({
    defaultValues: {
      title: event?.title ?? "",
      date: event?.date ?? "",
      categories: event?.categories ?? [],
      content: event?.content ?? "",
    },
    validators: {
      onSubmit: eventInputSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        if (isEdit && event) {
          await updateEvent({ data: { id: event.id, ...value } })
        } else {
          await createEvent({ data: value })
        }

        await router.invalidate()

        toast.add({
          type: "success",
          title: isEdit
            ? "Varžybos sėkmingai atnaujintos"
            : "Varžybos sėkmingai sukurtos",
        })

        await router.navigate({ to: "/valdymas/varzybos" })
      } catch {
        toast.add({
          type: "error",
          title: isEdit
            ? "Įvyko klaida, bandant atnaujinti varžybas"
            : "Įvyko klaida, bandant sukurti varžybas",
          description:
            "Pabandykite dar kartą vėliau arba susisiekite su mumis.",
        })
      }
    },
  })

  return (
    <form
      id="event-form"
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
    >
      <FieldGroup>
        <form.Field
          name="title"
          children={(field) => {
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
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="Vasaros varžybos"
                  autoComplete="off"
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />
        <form.Field
          name="date"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Data</FieldLabel>
                <Input
                  id={field.name}
                  name={field.name}
                  type="date"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />

        <form.Field
          name="categories"
          mode="array"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid

            return (
              <FieldSet data-invalid={isInvalid}>
                <FieldLegend variant="label">Kategorijos</FieldLegend>
                <FieldDescription>
                  Pasirinkite bent vieną varžybų kategoriją.
                </FieldDescription>
                <FieldGroup data-slot="checkbox-group">
                  {EVENT_CATEGORIES.map((category, index) => (
                    <Field
                      key={category}
                      orientation="horizontal"
                      data-invalid={isInvalid}
                    >
                      <Checkbox
                        id={`event-category-${index}`}
                        name={field.name}
                        checked={field.state.value.includes(category)}
                        aria-invalid={isInvalid}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            field.pushValue(category)
                            return
                          }

                          const categoryIndex =
                            field.state.value.indexOf(category)

                          if (categoryIndex > -1) {
                            field.removeValue(categoryIndex)
                          }
                        }}
                      />
                      <FieldLabel
                        htmlFor={`event-category-${index}`}
                        className="font-normal"
                      >
                        {category}
                      </FieldLabel>
                    </Field>
                  ))}
                </FieldGroup>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </FieldSet>
            )
          }}
        />
        <form.Field
          name="content"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Turinys</FieldLabel>
                <RichTextEditor
                  value={field.state.value}
                  onChange={field.handleChange}
                  invalid={isInvalid}
                  placeholder="Aprašykite varžybas..."
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />
        <div className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            nativeButton={false}
            render={<Link to="/valdymas/varzybos" />}
          >
            Atšaukti
          </Button>
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting] as const}
          >
            {([canSubmit, isSubmitting]) => (
              <Button type="submit" disabled={!canSubmit || isSubmitting}>
                {isSubmitting ? submittingLabel : submitLabel}
              </Button>
            )}
          </form.Subscribe>
        </div>
      </FieldGroup>
    </form>
  )
}
