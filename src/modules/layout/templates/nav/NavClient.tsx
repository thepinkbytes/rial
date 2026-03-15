"use client"

import { useState } from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartDropdown from "@modules/layout/components/cart-dropdown"

interface NavClientProps {
  regions: any[]
  locales: any[]
  currentLocale: string
}

export default function NavClient({ regions, locales, currentLocale }: NavClientProps) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!searchQuery) return
    window.location.href = `/search?query=${encodeURIComponent(searchQuery)}`
  }

  return (
    <div className="sticky top-0 inset-x-0 z-50 bg-white shadow-sm">
      <header className="relative h-20 border-b border-[#b89377]">
        <nav className="content-container flex items-center justify-between w-full h-full relative">

          {/* ESQUERDA — SIDE MENU */}
          <div className="flex items-center flex-1 basis-0"></div>

          {/* CENTRO — LOGO */}
          <div className="flex items-center gap-x-12">
            <LocalizedClientLink href="/" className="flex items-center">
              <img src="/logo.png" alt="Rizzieri Alberti" className="h-10 w-auto" />
            </LocalizedClientLink>
          </div>

          {/* DIREITA — CONTA + CARRINHO + LUPA */}
          <div className="flex items-center gap-x-4 flex-1 basis-0 justify-end relative">

            {/* Ícone Conta — FIXO, sem hover que altera layout */}
            <LocalizedClientLink
              href="/account"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-transparent hover:bg-[#f5f5f5] transition focus:outline-none focus:ring-0"
              aria-label="Minha Conta"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 24 24"
                className="w-5 h-5 text-[#b89377]"
              >
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </LocalizedClientLink>

            {/* Carrinho com dropdown */}
            <CartDropdown cart={null} />

            {/* Lupa */}
            <div className="relative">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-full bg-transparent hover:bg-[#f5f5f5] transition z-50 focus:outline-none focus:ring-0"
                aria-label="Buscar produtos"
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
                    d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
                  />
                </svg>
              </button>

              {/* Campo de busca flutuante */}
              {searchOpen && (
                <div className="absolute top-full right-0 mt-5 z-40">
                  <form
                    onSubmit={handleSearchSubmit}
                    className="flex w-72 bg-white rounded-md shadow-lg overflow-hidden"
                  >
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar produtos..."
                      className="flex-1 px-4 py-2 text-sm text-neutral-700 outline-none placeholder:text-neutral-400"
                      autoFocus
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#b89377] text-white font-semibold hover:opacity-90 transition"
                    >
                      Buscar
                    </button>
                  </form>
                </div>
              )}
            </div>

          </div>
        </nav>
      </header>
    </div>
  )
}
