import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import AngelinaBanner from "@modules/home/components/angelina-banner"
import CategoriesBanners from "@modules/home/components/category-banner"
import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "Rizzieri Alberti",
  description: " ",
}

export default async function Home(props: { params: Promise<{ countryCode: string }> }) {
  const params = await props.params
  const { countryCode } = params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) {
    return null
  }

  // --- Defina aqui as categorias fixas que quer mostrar e suas imagens ---
  const selectedCategories = [
    {
      handle: 'colchoes',
      title: 'Colchões',
      subtitle: 'Para você dormir melhor',
      imageUrl: '/colchoes-homepage.jpg',
    },
    {
      handle: 'moveis',
      title: 'Móveis',
      subtitle: 'Soluções para sua casa',
      imageUrl: '/moveis-homepage.jpg',
    },
    {
      handle: 'amenities',
      title: 'Amenities',
      subtitle: 'Tudo para o seu spa em casa',
      imageUrl: '/amenities-homepage.jpg',
    },
    {
      handle: 'toalhas',
      title: 'Toalhas',
      subtitle: 'Suavidade e conforto',
      imageUrl: '/toalhas-homepage.jpg',
    },
  ]

  // --- Combina com o Medusa (apenas pega id real do backend, se existir) ---
  const categories = selectedCategories.map(cat => {
    const collection = collections.find(c => c.handle === cat.handle)
    return {
      id: collection?.id || cat.handle, // usa id real se existir, senão usa handle
      ...cat,
    }
  })

  return (
    <>
      <Hero />

      <div className="py-1 pl-6 md:pl-12">
        <ul className="flex flex-col gap-x-6">
          <FeaturedProducts collections={collections} region={region} />
        </ul>
      </div>

      <AngelinaBanner />

      {/* --- CATEGORIAS FIXAS --- */}
      <CategoriesBanners categories={categories} />

      {/* --- NOSSOS CLIENTES PLACEHOLDER --- */}
      <section className="py-6 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
      <p className="text-[#b89377] max-w-md mx-auto mb-6 text-2xl md:text-3xl font-semibold">
        Nossos Clientes
      </p>

      <div className="grid grid-cols-5 md:grid-cols-10 gap-3 mb-3">
        {[...Array(10)].map((_, i) => (
        <div
          key={`linha1-${i}`}
          className="aspect-square bg-neutral-300/50 rounded animate-pulse"
        />
      ))}
      </div>

      <div className="grid grid-cols-5 md:grid-cols-10 gap-3">
        {[...Array(10)].map((_, i) => (
        <div
          key={`linha2-${i}`}
          className="aspect-square bg-neutral-300/50 rounded animate-pulse"
        />
        ))}
        </div>
        </div>
        </section>

      {/* --- Placeholder Instagram --- */}
      <section className="py-6 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-neutral-600 max-w-md mx-auto mb-6 text-sm md:text-base">
            @rizzierialberti
          </p>

          {/* Mock visual */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="aspect-square bg-neutral-300/60 rounded-lg animate-pulse"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
