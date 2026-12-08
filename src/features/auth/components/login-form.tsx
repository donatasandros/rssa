import { useForm } from "@tanstack/react-form"
import { loginSchema } from "../schemas"
import { toast } from "#/components/ui/toast"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "#/components/ui/field.tsx"
import { Input } from "#/components/ui/input.tsx"
import { authClient } from "#/lib/auth-client.ts"
import { useNavigate } from "@tanstack/react-router"

type LoginFormProps = {
  onSubmittingChange?: (isSubmitting: boolean) => void
}

export function LoginForm({ onSubmittingChange }: LoginFormProps) {
  const navigate = useNavigate()

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    validators: {
      onSubmit: loginSchema,
    },
    onSubmit: async ({ value }) => {
      onSubmittingChange?.(true)

      try {
        const { error } = await authClient.signIn.email({
          email: value.email,
          password: value.password,
          rememberMe: true,
        })

        if (error) {
          toast.add({
            type: "error",
            title: "Nepavyko prisijungti",
            description: "Neteisingas el. paštas arba slaptažodis.",
          })

          return
        }

        form.reset()
        await navigate({ to: "/forumas" })
      } catch (err) {
        toast.add({
          type: "error",
          title: "Įvyko klaida, bandant prisijungti",
          description:
            "Pabandykite dar kartą vėliau arba susisiekite su mumis.",
        })
      } finally {
        onSubmittingChange?.(false)
      }
    },
  })

  return (
    <form
      id="login-form"
      onSubmit={(e) => {
        e.preventDefault()
        form.handleSubmit()
      }}
    >
      <FieldGroup>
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
          name="password"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Slaptažodis</FieldLabel>
                <Input
                  type="password"
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  aria-invalid={isInvalid}
                  placeholder="●●●●●●●●"
                  autoComplete="current-password"
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />
      </FieldGroup>
    </form>
  )
}
