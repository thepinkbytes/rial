"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { convertToLocale } from "@lib/util/money"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "@modules/products/components/thumbnail"
import { Fragment, useState } from "react"

const CartDropdown = ({ cart }: { cart?: any | null }) => {
  const [open, setOpen] = useState(false)
  const totalItems =
    cart?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0
  const subtotal = cart?.subtotal ?? 0

  return (
    <div className="relative h-full">
      <Popover
        className="relative h-full"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {/* Ícone do header é o trigger */}
        <Popover.Button
          className="p-2 rounded-full bg-transparent hover:bg-[#f5f5f5] transition relative flex items-center justify-center focus:outline-none focus:ring-0"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="#b89377"
            className="w-5 h-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.2 6M17 13l1.2 6M6 19h12"
            />
          </svg>

          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#b89377] text-white rounded-full text-xs w-4 h-4 flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </Popover.Button>

        {/* Dropdown */}
        <Transition
          show={open}
          as={Fragment}
          enter="transition ease-out duration-200"
          enterFrom="opacity-0 translate-y-1"
          enterTo="opacity-100 translate-y-0"
          leave="transition ease-in duration-150"
          leaveFrom="opacity-100 translate-y-0"
          leaveTo="opacity-0 translate-y-1"
        >
          <PopoverPanel
            static
            className="absolute top-[calc(100%+1px)] right-0 bg-white border border-gray-200 w-[420px] rounded-md shadow-lg z-50"
          >
            <div className="p-4 flex items-center justify-center border-b border-gray-200">
              <h3 className="text-large-semi">Carrinho</h3>
            </div>

            {cart && cart.items?.length ? (
              <>
                <div className="overflow-y-scroll max-h-[350px] px-4 py-2 grid grid-cols-1 gap-y-6 no-scrollbar">
                  {cart.items.map((item: any) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-[80px_1fr] gap-x-4"
                    >
                      <LocalizedClientLink
                        href={`/products/${item.product_handle}`}
                        className="w-20"
                      >
                        <Thumbnail
                          thumbnail={item.thumbnail}
                          images={item.variant?.product?.images}
                          size="square"
                        />
                      </LocalizedClientLink>

                      <div className="flex flex-col justify-between">
                        <div className="flex flex-col">
                          <h3 className="text-sm font-medium truncate">
                            <LocalizedClientLink href={`/products/${item.product_handle}`}>
                              {item.title}
                            </LocalizedClientLink>
                          </h3>
                          <LineItemOptions
                            variant={item.variant}
                            data-value={item.variant}
                          />
                          <span>Qtd: {item.quantity}</span>
                        </div>
                        <div className="flex justify-end">
                          <LineItemPrice
                            item={item}
                            style="tight"
                            currencyCode={cart.currency_code}
                          />
                        </div>
                        <DeleteButton id={item.id} className="mt-1">
                          Remover
                        </DeleteButton>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Subtotal */}
                <div className="p-4 flex items-center justify-between border-t border-gray-200 text-sm font-semibold">
                  <span>Subtotal</span>
                  <span>
                    {convertToLocale({
                      amount: subtotal,
                      currency_code: cart.currency_code,
                    })}
                  </span>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 gap-4">
                <span>Seu carrinho está vazio.</span>
              </div>
            )}
          </PopoverPanel>
        </Transition>
      </Popover>
    </div>
  )
}

export default CartDropdown
