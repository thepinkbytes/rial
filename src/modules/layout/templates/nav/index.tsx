"use client"

import NavServer from "./NavServer"

export default function Nav() {
  return (
    <div className="sticky top-0 inset-x-0 z-50 bg-white shadow-sm">
      <header className="h-20 border-b border-[#b89377]">
        <NavServer />
      </header>
    </div>
  )
}
