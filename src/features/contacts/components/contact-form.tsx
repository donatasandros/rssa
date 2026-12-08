import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "#/components/ui/field"
import { Input } from "#/components/ui/input"
import { Textarea } from "#/components/ui/textarea"
import { toast } from "#/components/ui/toast.tsx"
import { useForm } from "@tanstack/react-form"
import React from "react"
import { contactMessageSchema } from "../schemas"
import { submitContactMessage } from "../server"

export type ContactFormHandle = {
  reset: () => void
}

type ContactFormProps = {
  onSubmittingChange?: (isSubmitting: boolean) => void
}

export const ContactForm = React.forwardRef<
  ContactFormHandle,
  ContactFormProps
>(
  // eslint-disable-next-line no-shadow
  function ContactForm({ onSubmittingChange }, ref) {
    const form = useForm({
      defaultValues: {
        forename: "",
        surname: "",
        email: "",
        message: "",
      },
      validators: {
        onSubmit: contactMessageSchema,
      },
      onSubmit: async ({ value }) => {
        onSubmittingChange?.(true)

        try {
          await submitContactMessage({ data: value })
          form.reset()

          toast.add({
            type: "success",
            title: "Jūsų žinutė sėkmingai išsiųsta",
            description: "Artimiausiu laiku su jumis susisieksime.",
          })
        } catch (err) {
          toast.add({
            type: "error",
            title: "Įvyko klaida, bandant išsiųsti žinutę",
            description:
              "Pabandykite dar kartą vėliau arba susisiekite su mumis kitais būdais.",
          })
        } finally {
          onSubmittingChange?.(false)
        }
      },
    })

    React.useImperativeHandle(
      ref,
      () => ({
        reset: () => form.reset(),
      }),
      [form],
    )

    return (
      <form
        id="contact-form"
        onSubmit={(e) => {
          e.preventDefault()
          form.handleSubmit()
        }}
      >
        <FieldGroup>
          <div className="grid grid-cols-2 gap-4">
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
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="Jonas"
                      autoComplete="name"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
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
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="Jonaitis"
                      autoComplete="family-name"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                )
              }}
            />
          </div>
          <form.Field
            name="email"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>El. paštas</FieldLabel>
                  <Input
                    type="email"
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    placeholder="jonas@pastas.lt"
                    autoComplete="email"
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />
          <form.Field
            name="message"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel htmlFor={field.name}>Žinutė</FieldLabel>
                  <Textarea
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    rows={6}
                    className="min-h-24 resize-none"
                    aria-invalid={isInvalid}
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              )
            }}
          />
        </FieldGroup>
      </form>
    )
  },
)
