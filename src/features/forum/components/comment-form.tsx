import { useRouter } from "@tanstack/react-router"
import { Button } from "#/components/ui/button"
import { Textarea } from "#/components/ui/textarea"
import { toast } from "#/components/ui/toast"
import { createComment } from "../server"
import { useForm } from "@tanstack/react-form"
import { commentSchema } from "../schemas"
import { Field, FieldError, FieldGroup } from "#/components/ui/field"

type CommentFormProps = {
  postId: string
}

export function CommentForm({ postId }: CommentFormProps) {
  const router = useRouter()

  const form = useForm({
    defaultValues: {
      content: "",
    },
    validators: {
      onSubmit: commentSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        await createComment({
          data: {
            postId,
            content: value.content,
          },
        })

        form.reset()
        await router.invalidate()

        toast.add({
          type: "success",
          title: "Komentaras pateiktas",
        })
      } catch {
        toast.add({
          type: "error",
          title: "Įvyko klaida, bandant pateikti komentarą",
          description:
            "Pabandykite dar kartą vėliau arba susisiekite su mumis.",
        })
      }
    },
  })

  return (
    <form
      id="comment-form"
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
      className="space-y-3"
    >
      <FieldGroup>
        <form.Field
          name="content"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid

            return (
              <Field data-invalid={isInvalid}>
                <Textarea
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  rows={6}
                  placeholder="Parašykite komentarą..."
                  maxLength={5000}
                  className="min-h-24"
                  aria-invalid={isInvalid}
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />
      </FieldGroup>
      <div className="flex justify-end">
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting] as const}
        >
          {([canSubmit, isSubmitting]) => (
            <Button
              type="submit"
              disabled={isSubmitting || !canSubmit}
              className="ml-auto"
            >
              {isSubmitting ? "Komentuojama..." : "Komentuoti"}
            </Button>
          )}
        </form.Subscribe>
      </div>
    </form>
  )
}
