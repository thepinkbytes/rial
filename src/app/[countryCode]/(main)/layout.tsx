import { Metadata } from "next"
import { getBaseURL } from "@lib/util/env"
import Footer from "@modules/layout/templates/footer"
import NavServer from "@modules/layout/templates/nav/NavServer"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  return (
    <>
      {/* NavServer é Server Component */}
      <NavServer />

      {/* Conteúdo da página */}
      {props.children}

      {/* Footer */}
      <Footer />
    </>
  )
}
