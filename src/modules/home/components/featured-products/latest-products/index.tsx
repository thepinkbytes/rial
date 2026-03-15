"use client"

import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import { Text, Container } from "@medusajs/ui"
import ProductPreview from "@modules/products/components/product-preview"

type LatestProductsProps = {
  region: HttpTypes.StoreRegion
  title?: string
  limit?: number
}

export default async function LatestProducts({
  region,
  title = "Últimos Lançamentos",
  limit = 6,
}: LatestProductsProps) {
  const {
    response: { products },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      fields: "id,title,handle,images,variants,collection",
      limit,
      sort: "created_at",
      order: "desc",
    },
  })

  if (!products || products.length === 0) return null

  return (
    <div className="content-container py-12 small:py-24">
      <div className="flex justify-between mb-8">
        <Text className="txt-xlarge">{title}</Text>
      </div>

      <ul className="grid grid-cols-2 small:grid-cols-3 gap-x-6 gap-y-24 small:gap-y-36">
        {products.map((product) => (
          <li key={product.id}>
            {product.images && product.images.length > 0 ? (
              <ProductPreview product={product} region={region} isFeatured />
            ) : (
              <Container className="aspect-square bg-white flex items-center justify-center">
                <span className="text-neutral-400">Sem imagem</span>
              </Container>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
