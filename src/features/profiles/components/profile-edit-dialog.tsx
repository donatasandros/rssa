import { Button } from "#/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "#/components/ui/dialog"
import { PencilIcon } from "lucide-react"
import * as React from "react"
import { ProfileEditForm } from "./profile-edit-form"

type ProfileEditDialogProps = {
  name: string
}

export function ProfileEditDialog({ name }: ProfileEditDialogProps) {
  const [open, setOpen] = React.useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={<Button variant="outline" size="sm" className="w-fit" />}
      >
        <PencilIcon />
        Redaguoti profilį
      </DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Profilio redagavimas</DialogTitle>
          <DialogDescription>Redaguokite savo profilį.</DialogDescription>
        </DialogHeader>
        <ProfileEditForm
          key={name}
          name={name}
          onSuccess={() => setOpen(false)}
          onCancel={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  )
}
