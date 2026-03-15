"use client"

import Accordion from "./accordion"
import { HttpTypes } from "@medusajs/types"

interface ProductTabsProps {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const tabs = [
    {
      label: "Medidas e Materiais",
      component: <ProductInfoTab product={product} />,
    },
  ]

  return (
    // Adicionei ml-4 lg:ml-8 para alinhar com ProductInfo
    <div className="w-full ml-4 lg:ml-8">
      <Accordion type="multiple">
        {tabs.map((tab) => (
          <Accordion.Item
            key={tab.label}
            title={
              // Título da aba em marrom e negrito
              <span className="font-bold text-[#b89377]">{tab.label}</span>
            }
            headingSize="medium"
            value={tab.label}
          >
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  const { material, weight, length, width, height } = product

  return (
    <div className="text-sm py-8 text-black">
      <div className="grid grid-cols-2 gap-x-8">
        <div className="flex flex-col gap-y-4">
          <InfoRow label="Material" value={material} />
        </div>
        <div className="flex flex-col gap-y-4">
          <InfoRow label="Peso" value={weight ? `${weight} g` : undefined} />
          <InfoRow
            label="Dimensões"
            value={
              length && width && height
                ? `${length}L x ${width}W x ${height}H`
                : undefined
            }
          />
        </div>
      </div>
    </div>
  )
}

// Labels em marrom, valores em preto
const InfoRow = ({ label, value }: { label: string; value?: string }) => (
  <div>
    <span className="font-semibold text-[#b89377]">{label}</span>
    <p className="text-black">{value ?? "-"}</p>
  </div>
)

export default ProductTabs
