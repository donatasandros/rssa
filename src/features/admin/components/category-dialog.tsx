import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "#/components/ui/dialog"
import type { AdminCategory } from "../server"
import { CategoryForm } from "./category-form"

type CategoryModalProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  category?: AdminCategory | null
}

export function CategoryModal({
  open,
  onOpenChange,
  category = null,
}: CategoryModalProps) {
  const isEdit = Boolean(category)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Redaguoti kategoriją" : "Nauja kategorija"}
          </DialogTitle>
          <DialogDescription>
            {isEdit
              ? "Atnaujinkite kategorijos pavadinimą arba aprašymą."
              : "Sukurkite naują forumo kategoriją."}
          </DialogDescription>
        </DialogHeader>
        <CategoryForm
          key={category?.id ?? "create"}
          category={category}
          onSuccess={() => onOpenChange(false)}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  )
}
