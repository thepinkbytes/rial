"use client"

import { useState, useEffect } from "react"
import { Button } from "@medusajs/ui"

interface Slide {
  image: string
  link: string
  buttonText: string
  title: string
  subtitle: string
  alt: string
}

interface BannerCarouselProps {
  slides: Slide[]
  autoSlideInterval?: number
}

const BannerCarousel = ({ slides = [], autoSlideInterval = 5000 }: BannerCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length)
    }, autoSlideInterval)

    return () => clearInterval(interval)
  }, [slides.length, autoSlideInterval])

  if (slides.length === 0) return null

  return (
    <div className="relative w-full h-[75vh] md:h-[85vh] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100 z-20" : "opacity-0 z-10"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover"
          />

          {/* Conteúdo sem sombra preta */}
          <div className="absolute inset-0 flex flex-col justify-end items-center text-center p-8 md:p-16">
            <h2 className="text-3xl md:text-5xl font-semibold text-[#b89377] uppercase mb-2">
              {slide.title}
            </h2>
            <p className="text-base md:text-xl text-white mb-6">{slide.subtitle}</p>
            <Button
              as="a"
              href={slide.link}
              className="bg-[#b89377] hover:bg-[#a77d5e] text-white rounded-full px-8 py-3 transition-colors"
            >
              {slide.buttonText}
            </Button>
          </div>
        </div>
      ))}

      {/* Pontinhos de navegação */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-3 z-30">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-3 h-3 rounded-full transition-colors ${
              idx === currentIndex ? "bg-[#b89377]" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  )
}

export default function Hero() {
  const slides: Slide[] = [
    {
      image: "/banner-homepage-1.jpg",
      link: "/produtos",
      buttonText: "Saiba mais",
      title: "Soluções completas em hotelaria",
      subtitle: "Do colchão aos detalhes que encantam",
      alt: "Banner 1",
    },
    {
      image: "/banner-homepage-2.jpg",
      link: "/sobre",
      buttonText: "Confira",
      title: "Conforto e elegância",
      subtitle: "Tudo que você precisa para seu hotel",
      alt: "Banner 2",
    },
    {
      image: "/banner-homepage-3.jpg",
      link: "/contato",
      buttonText: "Entre em contato",
      title: "Transforme sua experiência",
      subtitle: "Com detalhes que fazem a diferença",
      alt: "Banner 3",
    },
  ]

  return <BannerCarousel slides={slides} autoSlideInterval={6000} />
}
