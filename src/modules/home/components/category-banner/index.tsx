"use client"

import Link from "next/link"
import Image from "next/image"

interface CategoryBanner {
  id: string
  title: string
  subtitle: string
  handle: string
  imageUrl: string
}

interface CategoriesBannersProps {
  categories: CategoryBanner[]
}

export default function CategoriesBanners({ categories }: CategoriesBannersProps) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {categories.map((cat) => (
        <Link
          key={cat.id}
          href={`/categories/${cat.handle}`}
          className="relative block h-50 md:h-96 overflow-hidden rounded-lg group"
        >
          <Image
            src={cat.imageUrl}
            alt={cat.title}
            fill
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-start p-6">
            <h2 className="text-white text-2xl md:text-4xl font-semibold">{cat.title}</h2>
            <p className="text-white mt-2">{cat.subtitle}</p>
          </div>
        </Link>
      ))}
    </section>
  )
}
