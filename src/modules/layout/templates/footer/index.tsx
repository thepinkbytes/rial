import { Text } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#e5dfd6] text-neutral-700">
      <div className="content-container max-w-7xl mx-auto py-8">

        {/* TOP ROW */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 md:gap-12">
          
          {/* BRAND / LOGO */}
          <div className="flex-1 md:flex-none md:w-48">
            <img
              src="/logo-footer-placeholder.svg"
              alt="Rizzieri Alberti"
              className="h-24 mb-2"
            />
          </div>

          {/* LINKS GROUP */}
          <div className="flex flex-1 justify-end gap-6 md:gap-8 flex-wrap">

            {/* Institucional */}
            <div className="flex flex-col items-center">
              <h3 className="text-xs uppercase tracking-[0.3em] text-[#b89377] font-serif font-bold mb-1 text-center">
                Institucional
              </h3>
              <ul className="flex flex-col gap-1 text-sm text-center">
                <li>
                  <LocalizedClientLink className="hover:text-[#b89377] transition-colors" href="/about">
                    Quem somos
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink className="hover:text-[#b89377] transition-colors" href="/angelina-scussel">
                    Angelina Scussel
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink className="hover:text-[#b89377] transition-colors" href="/contact">
                    Contato
                  </LocalizedClientLink>
                </li>
              </ul>
            </div>

            {/* Coleções */}
            <div className="flex flex-col items-center">
              <h3 className="text-xs uppercase tracking-[0.3em] text-[#b89377] font-serif font-bold mb-1 text-center">
                Coleções
              </h3>
              <ul className="flex flex-col gap-1 text-sm text-center">
                <li>
                  <LocalizedClientLink className="hover:text-[#b89377] transition-colors" href="/collections/grosfillex">
                    Grosfillex
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink className="hover:text-[#b89377] transition-colors" href="/collections/realgems">
                    Realgems
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink className="hover:text-[#b89377] transition-colors" href="/collections/simmons">
                    Simmons
                  </LocalizedClientLink>
                </li>
              </ul>
            </div>

            {/* Ajuda */}
            <div className="flex flex-col items-center">
              <h3 className="text-xs uppercase tracking-[0.3em] text-[#b89377] font-serif font-bold mb-1 text-center">
                Ajuda
              </h3>
              <ul className="flex flex-col gap-1 text-sm text-center">
                <li>
                  <LocalizedClientLink className="hover:text-[#b89377] transition-colors" href="/shipping">
                    Entregas
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink className="hover:text-[#b89377] transition-colors" href="/returns">
                    Trocas & Devoluções
                  </LocalizedClientLink>
                </li>
                <li>
                  <LocalizedClientLink className="hover:text-[#b89377] transition-colors" href="/faq">
                    FAQ
                  </LocalizedClientLink>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* BOTTOM ROW */}
        <div className="mt-6 pt-4 border-t border-[#b89377] flex flex-col md:flex-row justify-end items-center gap-4">
          
          {/* COPYRIGHT */}
          <Text className="text-xs text-neutral-600 tracking-wide font-serif text-left">
            © {new Date().getFullYear()} Rizzieri Alberti. Todos os direitos reservados.
          </Text>

          {/* REDES SOCIAIS */}
          <div className="flex gap-4 md:gap-6">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="text-neutral-600 hover:text-[#b89377] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37a4 4 0 1 1-7.74 1.26" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="text-neutral-600 hover:text-[#b89377] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>

        </div>
      </div>
    </footer>
  )
}
