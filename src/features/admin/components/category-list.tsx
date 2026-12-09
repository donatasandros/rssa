import { Badge } from "#/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "#/components/ui/table"
import { relativeDate } from "#/lib/date"
import { Link } from "@tanstack/react-router"
import type { AdminCategory } from "../server"
import { Button } from "#/components/ui/button"
import { PencilIcon, TrashIcon } from "lucide-react"

type CategoryListProps = {
  categories: AdminCategory[]
  onEdit: (category: AdminCategory) => void
  onDelete: (category: AdminCategory) => void
}

export function CategoryList({
  categories,
  onEdit,
  onDelete,
}: CategoryListProps) {
  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead>Pavadinimas</TableHead>
            <TableHead>Trumpinys</TableHead>
            <TableHead className="max-md:hidden">Temos</TableHead>
            <TableHead className="max-lg:hidden">Atnaujinta</TableHead>
            <TableHead className="w-[100px] text-right">Veiksmai</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {categories.map((category) => (
            <TableRow key={category.id}>
              <TableCell>
                <p className="font-medium">{category.title}</p>
                <p className="text-muted-foreground line-clamp-1 text-xs">
                  {category.description}
                </p>
              </TableCell>
              <TableCell>
                <Link
                  to="/forumas/$categorySlug"
                  params={{ categorySlug: category.slug }}
                >
                  <Badge variant="secondary">{category.slug}</Badge>
                </Link>
              </TableCell>
              <TableCell className="max-md:hidden">
                {category.postCount}
              </TableCell>
              <TableCell className="text-muted-foreground max-lg:hidden">
                {relativeDate(category.updatedAt)}
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-1">
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    aria-label="Redaguoti kategoriją"
                    onClick={() => onEdit(category)}
                  >
                    <PencilIcon />
                  </Button>
                  <Button
                    size="icon-sm"
                    variant="destructive"
                    aria-label="Ištrinti kategoriją"
                    title="Ištrinti kategoriją"
                    onClick={() => onDelete(category)}
                    className="bg-transparent"
                  >
                    <TrashIcon />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
