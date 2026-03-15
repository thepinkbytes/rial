import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import { Text } from "@medusajs/ui"
import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products: pricedProducts },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price",
    },
  })

  if (!pricedProducts || pricedProducts.length === 0) {
    return null
  }

  return (
    <div className="content-container py-3 small:py-16">
      {/* Título da coleção */}
      <div className="flex justify-between items-baseline mb-6">
        <Text className="text-3xl font-bold text-[#b89377]">
          {collection.title}
        </Text>

        <InteractiveLink href={`/collections/${collection.handle}`}>
          Veja todos
        </InteractiveLink>
      </div>

      <ul className="grid grid-cols-2 small:grid-cols-3 gap-x-4 gap-y-16">
        {pricedProducts.map((product) => (
          <li
            key={product.id}
            className="max-w-[180px] w-full flex flex-col"
          >
            {/* Mantendo ProductPreview como está, sem envolver com outra div */}
            <ProductPreview product={product} region={region} isFeatured />
          </li>
        ))}
      </ul>
    </div>
  )
}
