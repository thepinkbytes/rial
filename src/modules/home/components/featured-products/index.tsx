import { HttpTypes } from "@medusajs/types"
import ProductRail from "@modules/home/components/featured-products/product-rail"

export default async function FeaturedProducts({
  collections,
  region,
}: {
  collections: HttpTypes.StoreCollection[]
  region: HttpTypes.StoreRegion
}) {
  if (!collections || collections.length === 0) return null

  // Escolhe uma coleção aleatória
  const randomIndex = Math.floor(Math.random() * collections.length)
  const collection = collections[randomIndex]

  return (
    <li key={collection.id}>
      <ProductRail collection={collection} region={region} />
    </li>
  )
}
