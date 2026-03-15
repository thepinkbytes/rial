import { listCategories } from "@lib/data/categories"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function HeaderCategories() {
  const categories = await listCategories()
  if (!categories || categories.length === 0) return null

  const parentCategories = categories.filter(cat => !cat.parent_category)

  return (
    <div className="border-b border-[#b89377] bg-white">
      <div className="content-container">
        <nav className="flex justify-center gap-x-12 h-10 items-center">
          {parentCategories.map(category => {
            const children = category.category_children || []

            // pega a URL da imagem do metadata
            const imageUrl =
              category.metadata?.image_url ||
              "/menu-placeholder.jpg" // fallback

            return (
              <div key={category.id} className="relative group h-full flex items-center">
                <LocalizedClientLink
                  href={`/categories/${category.handle}`}
                  className="text-sm uppercase tracking-wide text-[#b89377] hover:opacity-70 transition"
                >
                  {category.name}
                </LocalizedClientLink>

                {children.length > 0 && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-[560px] bg-white border border-[#b89377] opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition duration-300 z-40">
                    <div className="grid grid-cols-[220px_1fr] gap-6 p-6">
                      <div className="aspect-square bg-neutral-100">
                        <img
                          src={imageUrl}
                          alt={category.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <ul className="flex flex-col gap-3">
                        {children.map(child => (
                          <li key={child.id}>
                            <LocalizedClientLink
                              href={`/categories/${child.handle}`}
                              className="text-sm text-neutral-700 hover:text-[#b89377] transition"
                            >
                              {child.name}
                            </LocalizedClientLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </nav>
      </div>
    </div>
  )
}