import { Link } from "@tanstack/react-router"
import { CategoryList } from "./category-list"
import type { Category, PostWithAuthorAndCategory } from "../types"
import { Button } from "#/components/ui/button"
import { PostList } from "./post-list"

type ForumListingProps = {
  posts: PostWithAuthorAndCategory[]
  selectedCategory: Category | null
  title?: string
  description?: string
  canBookmark: boolean
}

export function ForumListing({
  posts,
  selectedCategory,
  title,
  description,
  canBookmark,
}: ForumListingProps) {
  return (
    <div>
      <div className="mb-6 flex flex-col justify-between border-b pb-4 md:mb-8 md:flex-row md:items-end">
        <div className="max-md:mb-4">
          <h1 className="mb-1 text-3xl font-semibold">
            {title ?? selectedCategory?.title}
          </h1>
          <p className="text-muted-foreground">
            {description ?? selectedCategory?.description}
          </p>
        </div>
        {canBookmark && (
          <Button
            size="lg"
            nativeButton={false}
            render={<Link to="/forumas/kurti-tema" />}
            className="w-fit"
          >
            Kurti temą
          </Button>
        )}
      </div>
      <div className="flex flex-col max-md:space-y-4 md:flex-row md:space-x-8">
        <div className="w-full shrink-0 md:w-48">
          <CategoryList />
        </div>
        <div className="min-w-0 flex-1">
          <PostList posts={posts} canBookmark={canBookmark} />
        </div>
      </div>
    </div>
  )
}
