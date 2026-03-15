import { listRegions } from "@lib/data/regions"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"

import NavClient from "./NavClient" // ⚠️ corrigido casing
import HeaderCategories from "@modules/layout/components/header-categories"

export default async function NavServer() {
  const [regions, localesRaw, currentLocaleRaw] = await Promise.all([
    listRegions(),
    listLocales(),
    getLocale(),
  ])

  const locales = localesRaw || []           // ⚠️ nunca null
  const currentLocale = currentLocaleRaw || "en" // ⚠️ nunca null

  return (
    <>
      {/* HEADER PRINCIPAL */}
      <NavClient
        regions={regions}
        locales={locales}
        currentLocale={currentLocale}
      />

      {/* MENU DE CATEGORIAS */}
      <HeaderCategories />
    </>
  )
}
