import { useForm } from "@tanstack/react-form"
import { useRouter, Link } from "@tanstack/react-router"
import { Button } from "#/components/ui/button"
import { Input } from "#/components/ui/input"
import { toast } from "#/components/ui/toast"
import { postFormSchema } from "../schemas"
import { createPost, updatePost } from "../server"
import { RichTextEditor } from "./rich-text-editor"
import type { Category } from "../types"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "#/components/ui/field.tsx"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#/components/ui/select.tsx"

type PostFormProps =
  | {
      mode: "create"
      categories: Category[]
    }
  | {
      mode: "edit"
      categories: Category[]
      post: {
        id: string
        title: string
        slug: string
        content: string
        category: Pick<Category, "id" | "title" | "slug">
      }
    }

export function PostForm(props: PostFormProps) {
  const router = useRouter()
  const isEdit = props.mode === "edit"

  const categoryItems = props.categories.map((category) => ({
    value: category.id,
    label: category.title,
  }))

  const form = useForm({
    defaultValues: {
      title: isEdit ? props.post.title : "",
      categoryId: isEdit ? props.post.category.id : "",
      content: isEdit ? props.post.content : "",
    },
    validators: {
      onSubmit: postFormSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        if (props.mode === "create") {
          const created = await createPost({ data: value })

          await router.invalidate()
          await router.navigate({
            to: "/forumas/$categorySlug/$postSlug",
            params: {
              categorySlug: created.categorySlug,
              postSlug: created.slug,
            },
          })

          return
        }

        await updatePost({
          data: {
            postId: props.post.id,
            title: value.title,
            content: value.content,
          },
        })

        await router.invalidate()
        await router.navigate({
          to: "/forumas/$categorySlug/$postSlug",
          params: {
            categorySlug: props.post.category.slug,
            postSlug: props.post.slug,
          },
        })
      } catch {
        toast.add({
          type: "error",
          title: isEdit
            ? "Įvyko klaida, bandant išsaugoti temą"
            : "Įvyko klaida, bandant sukurti temą",
          description:
            "Pabandykite dar kartą vėliau arba susisiekite su mumis.",
        })
      }
    },
  })

  return (
    <form
      id="create-post-form"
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
                  placeholder="Temos pavadinimas"
                  autoComplete="off"
                />
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
            )
          }}
        />
        <form.Field
          name="categoryId"
          children={(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Kategorija</FieldLabel>
                <Select
                  name={field.name}
                  value={field.state.value}
                  items={categoryItems}
                  onValueChange={(value) => {
                    if (value !== null) {
                      field.handleChange(value)
                    }
                  }}
                  disabled={isEdit}
                >
                  <SelectTrigger aria-invalid={isInvalid}>
                    <SelectValue placeholder="Pasirinkite kategoriją" />
                  </SelectTrigger>
                  <SelectContent>
                    {props.categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {isInvalid && <FieldError errors={field.state.meta.errors} />}
              </Field>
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
            render={
              <Link
                to={isEdit ? "/forumas/$categorySlug/$postSlug" : "/forumas"}
                params={
                  isEdit
                    ? {
                        categorySlug: props.post.category.slug,
                        postSlug: props.post.slug,
                      }
                    : undefined
                }
              />
            }
          >
            Atšaukti
          </Button>
          <form.Subscribe
            selector={(state) => [state.canSubmit, state.isSubmitting] as const}
          >
            {([canSubmit, isSubmitting]) => (
              <Button type="submit" disabled={!canSubmit || isSubmitting}>
                {isSubmitting
                  ? "Išsaugoma..."
                  : isEdit
                    ? "Išsaugoti pakeitimus"
                    : "Skelbti temą"}
              </Button>
            )}
          </form.Subscribe>
        </div>
      </FieldGroup>
    </form>
  )
}
