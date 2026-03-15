"use client"

import { useEffect, useState } from "react"
import { retrieveCart } from "@lib/data/cart"
import CartDropdown from "../cart-dropdown"

export default function CartButton() {
  const [cart, setCart] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    retrieveCart()
      .then((data) => {
        if (mounted) setCart(data)
      })
      .catch(() => {
        if (mounted) setCart(null)
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [])

  // Enquanto carrega, você pode mostrar um placeholder
  if (loading) return <button>Carregando...</button>

  return <CartDropdown cart={cart} />
}
