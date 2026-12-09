import { createFileRoute } from "@tanstack/react-router"
import { getAdminCategories } from "#/features/admin/server"
import type { AdminCategory } from "#/features/admin/server"
import { PageHeader } from "#/features/admin/components/page-header"
import { CategoryList } from "#/features/admin/components/category-list"
import { Button } from "#/components/ui/button"
import { PlusIcon } from "lucide-react"
import * as React from "react"
import { CategoryModal } from "#/features/admin/components/category-dialog.tsx"
import { CategoryDeleteDialog } from "#/features/admin/components/category-delete-dialog.tsx"
import { seoMeta } from "#/lib/seo"

export const Route = createFileRoute("/_admin/valdymas/kategorijos")({
  head: () =>
    seoMeta({
      title: "Kategorijos",
      description: "RSŠA forumo kategorijų administravimas.",
      noIndex: true,
    }),
  loader: () => getAdminCategories(),
  component: CategoriesPage,
})

function CategoriesPage() {
  const categories = Route.useLoaderData()

  const [modalOpen, setModalOpen] = React.useState(false)
  const [editingCategory, setEditingCategory] =
    React.useState<AdminCategory | null>(null)
  const [deleteTarget, setDeleteTarget] = React.useState<AdminCategory | null>(
    null,
  )

  function openCreateModal() {
    setEditingCategory(null)
    setModalOpen(true)
  }

  function openEditModal(category: AdminCategory) {
    setEditingCategory(category)
    setModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Kategorijos"
        description="Kurkite ir tvarkykite forumo kategorijas."
        action={
          <Button onClick={openCreateModal}>
            <PlusIcon />
            Nauja kategorija
          </Button>
        }
      />
      <CategoryList
        categories={categories}
        onEdit={openEditModal}
        onDelete={setDeleteTarget}
      />
      <CategoryDeleteDialog
        category={deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
      />
      <CategoryModal
        open={modalOpen}
        onOpenChange={(open) => {
          setModalOpen(open)
          if (!open) {
            setEditingCategory(null)
          }
        }}
        category={editingCategory}
      />
    </div>
  )
}
