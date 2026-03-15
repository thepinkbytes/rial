import { listCategories } from "@lib/data/categories"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function HeaderCategories() {
  // Puxa os dados
  const data = await listCategories()
  
  // Se o retorno for do tipo { categories: [...] }, pega o array
  const categories = data?.categories || []

  // Garantia: se não houver nenhuma categoria, ainda mostramos o header vazio
  const parentCategories = categories.length
    ? categories.filter(cat => !cat.parent_category_id)
    : []

  return (
    <div className="border-b border-[#b89377] bg-white">
      <div className="content-container">
        <nav className="flex justify-center gap-x-12 h-10 items-center">
          {parentCategories.length
            ? parentCategories.map(parent => {
                // Filtra os filhos
                const children = categories.filter(
                  cat => cat.parent_category_id === parent.id
                )

                // Imagem fallback
                const imageUrl = parent.metadata?.image_url || "/menu-placeholder.jpg"

                return (
                  <div key={parent.id} className="relative group h-full flex items-center">
                    <LocalizedClientLink
                      href={`/categories/${parent.handle}`}
                      className="text-sm uppercase tracking-wide text-[#b89377] hover:opacity-70 transition"
                    >
                      {parent.title}
                    </LocalizedClientLink>

                    {children.length > 0 && (
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-[560px] bg-white border border-[#b89377] opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition duration-300 z-40">
                        <div className="grid grid-cols-[220px_1fr] gap-6 p-6">
                          <div className="aspect-square bg-neutral-100">
                            <img
                              src={imageUrl}
                              alt={parent.title}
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
                                  {child.title}
                                </LocalizedClientLink>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })
            : (
              // Se não tiver categorias, mostra uma div vazia pra linha branca aparecer
              <div className="h-full flex items-center">
                <span className="text-sm uppercase tracking-wide text-[#b89377]">
                  Nenhuma categoria disponível
                </span>
              </div>
            )}
        </nav>
      </div>
    </div>
  )
}
