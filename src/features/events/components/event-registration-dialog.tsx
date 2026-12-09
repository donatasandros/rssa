import * as React from "react"

import { Button } from "#/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "#/components/ui/dialog"
import { EventRegistration } from "./event-registration"

type EventRegistrationDialogProps = {
  eventId: string
  categories: string[]
}

export function EventRegistrationDialog({
  eventId,
  categories,
}: EventRegistrationDialogProps) {
  const [open, setOpen] = React.useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button className="w-full sm:w-auto" />}>
        Dalyvauti varžybose
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Registracija į varžybas</DialogTitle>
          <DialogDescription>Užsiregistruokite į varžybas.</DialogDescription>
        </DialogHeader>
        <EventRegistration
          eventId={eventId}
          categories={categories}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  )
}
