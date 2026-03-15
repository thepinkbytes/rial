  import { getBaseURL } from "@lib/util/env"
  import { Metadata } from "next"
  import "styles/globals.css"
  import Footer from "@modules/layout/templates/footer" // <- importa aqui

  export const metadata: Metadata = {
    metadataBase: new URL(getBaseURL()),
  }

  export default function RootLayout(props: { children: React.ReactNode }) {
    return (
      <html lang="en" data-mode="light">
        <body className="flex flex-col min-h-screen">
          <main className="relative flex-grow">{props.children}</main>
        </body>
      </html>
    )
  }
