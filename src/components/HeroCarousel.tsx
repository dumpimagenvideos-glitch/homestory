// components/HeroCarousel.tsx
'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface Slide {
  id: number
  tagline: string
  title: string
  subtitle: string
  image: string
}

import { getSiteSettings } from '@/lib/settings'
import { formatCloudinaryUrl } from '@/lib/cloudinary'

import Image from 'next/image'

function formatGoogleDriveUrl(url: string): string {
  if (!url) return url
  const driveMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/)
  if (driveMatch && driveMatch[1]) {
    return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`
  }
  return url
}

function getOptimizedImageUrl(url: string, isMobile = false): string {
  if (!url) return url

  // Map slide 1 (dining room photo: base64 upload or Cloudinary slide) to clean Full-HD widescreen
  const isSlide1Dining =
    url.includes('hfqrz6nqcaxbwa22urgx') ||
    url.includes('slide-1-dining') ||
    url.includes('Hero-home') ||
    (url.startsWith('data:image') && url.length < 80000)

  if (isSlide1Dining) {
    return isMobile ? '/Hero/slide-1-dining-mobile.webp' : '/Hero/slide-1-dining.webp'
  }

  // Map slide 2 (kitchen)
  if (url.includes('haemuplqyv9glq1651fc') || url.includes('slide-2-kitchen')) {
    return '/Hero/slide-2-kitchen.webp'
  }

  // Map slide 3 (facade)
  if (url.includes('vt9avmrazh3jvii5ytl9') || url.includes('slide-3-facade')) {
    return '/Hero/slide-3-facade.webp'
  }

  // Map slide 4 (bedroom)
  if (url.includes('jjhie0tfazmie9laeimu') || url.includes('slide-4-bedroom')) {
    return '/Hero/slide-4-bedroom.webp'
  }

  const driveFormatted = formatGoogleDriveUrl(url)
  if (driveFormatted.includes('res.cloudinary.com') && driveFormatted.includes('/upload/')) {
    if (isMobile) {
      return driveFormatted.replace('/upload/', '/upload/c_fill,g_auto,ar_4:3,w_1000,f_auto,q_auto/')
    }
    if (!driveFormatted.includes('/f_webp') && !driveFormatted.includes('/f_auto')) {
      return driveFormatted.replace('/upload/', '/upload/f_webp,q_auto:best/')
    }
  }
  return driveFormatted
}

const DEFAULT_SLIDES: Slide[] = [
  {
    id: 1,
    tagline: "CONSTRUCTION · INTERIORS · ARCHITECTURE",
    title: "The Centre Table Collection",
    subtitle: "From bespoke architectural facades to functional luxury interiors, we transform spaces with precision, innovation, and timeless elegance.",
    image: "/Hero/slide-1-dining.webp",
  },
  {
    id: 2,
    tagline: "ARCHITECTURE · INTERIORS · TURNKEY",
    title: "Bespoke Residences. Unmatched Quality.",
    subtitle: "Transforming residential and commercial properties into architectural masterpieces tailored meticulously to your lifestyle.",
    image: "https://res.cloudinary.com/dfjecbhki/image/upload/v1791811243/Homestorey-media/Hero/slide-2-kitchen.webp",
  },
  {
    id: 3,
    tagline: "LUXURY HOMES · EXPERT EXECUTION",
    title: "Crafting Elegance. Creating Comfort.",
    subtitle: "From initial conceptual rendering to key handover, our team manages every detail of your dream build with complete transparency.",
    image: "https://res.cloudinary.com/dfjecbhki/image/upload/v1791811244/Homestorey-media/Hero/slide-3-facade.webp",
  },
  {
    id: 4,
    tagline: "SERENE BEDROOMS · MODERN KITCHENS",
    title: "Interior Refinement. Lasting Luxury.",
    subtitle: "Redefine your living environments with thoughtfully curated interiors that bring warmth, style, and functional elegance.",
    image: "https://res.cloudinary.com/dfjecbhki/image/upload/v1791811245/Homestorey-media/Hero/slide-4-bedroom.webp",
  },
]

interface HeroCarouselProps {
  siteSettings?: any
}

const HeroCarousel = ({ siteSettings }: HeroCarouselProps) => {
  const getInitialSlides = (): Slide[] => {
    if (siteSettings?.heroSlides && siteSettings.heroSlides.length > 0) {
      return siteSettings.heroSlides.map((slide: any, idx: number) => ({
        id: idx + 1,
        tagline: slide.tagline || "CONSTRUCTION · INTERIORS · ARCHITECTURE",
        title: slide.title || "Look At What We Design.",
        subtitle: slide.subtitle || "From bespoke architectural facades to functional luxury interiors...",
        image: formatGoogleDriveUrl(slide.image)
      }))
    }
    return DEFAULT_SLIDES
  }

  const [currentSlide, setCurrentSlide] = useState(0)
  const [slides, setSlides] = useState<Slide[]>(getInitialSlides)

  const fetchSlides = () => {
    getSiteSettings().then(settings => {
      if (settings.heroSlides && settings.heroSlides.length > 0) {
        const mapped = settings.heroSlides.map((slide, idx) => ({
          id: idx + 1,
          tagline: slide.tagline || "CONSTRUCTION · INTERIORS · ARCHITECTURE",
          title: slide.title || "Look At What We Design.",
          subtitle: slide.subtitle || "From bespoke architectural facades to functional luxury interiors, we transform spaces with precision.",
          image: getOptimizedImageUrl(slide.image)
        }))
        setSlides(mapped)
        setCurrentSlide((prev) => (prev >= mapped.length ? 0 : prev))
      } else if (settings.heroImages && settings.heroImages.length > 0) {
        const customSlides = settings.heroImages.map((img, idx) => ({
          id: idx + 1,
          tagline: "CONSTRUCTION · INTERIORS · ARCHITECTURE",
          title: settings.heroTitle || "Look At What We Design.",
          subtitle: settings.heroSubtitle || "From bespoke architectural facades to functional luxury interiors, we transform spaces with precision.",
          image: getOptimizedImageUrl(img)
        }))
        setSlides(customSlides)
        setCurrentSlide((prev) => (prev >= customSlides.length ? 0 : prev))
      }
    })
  }

  useEffect(() => {
    fetchSlides()
    window.addEventListener('storage', fetchSlides)
    window.addEventListener('site_settings_updated', fetchSlides)
    return () => {
      window.removeEventListener('storage', fetchSlides)
      window.removeEventListener('site_settings_updated', fetchSlides)
    }
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const safeIdx = currentSlide < slides.length ? currentSlide : 0
  const activeSlide = slides[safeIdx] || slides[0] || DEFAULT_SLIDES[0]
  const slideImageUrl = getOptimizedImageUrl(activeSlide.image, false)
  const mobileSlideImageUrl = getOptimizedImageUrl(activeSlide.image, true)

  return (
    <div className="w-full max-w-full overflow-x-hidden flex flex-col bg-[#FAF8F5] select-none">
      {/* 1. Hero Image Slider (Full Viewport Height on Desktop) */}
      <div className="relative h-[320px] xs:h-[380px] sm:h-[480px] md:h-[600px] lg:h-screen lg:min-h-screen w-full overflow-hidden bg-slate-950 flex items-center justify-center">
        {/* Preload active slide image for fast LCP */}
        <link rel="preload" as="image" href={slideImageUrl} fetchPriority="high" media="(min-width: 768px)" />
        <link rel="preload" as="image" href={mobileSlideImageUrl} fetchPriority="high" media="(max-width: 767px)" />

        <AnimatePresence mode="wait">
          <motion.div
            key={safeIdx}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            {/* Mobile Image (< 768px): Tailored 4:3 showcase framing */}
            <div className="block md:hidden absolute inset-0 w-full h-full">
              <Image
                src={mobileSlideImageUrl}
                alt={activeSlide.title}
                fill
                priority
                sizes="100vw"
                unoptimized
                className="w-full h-full object-cover object-center z-0"
              />
            </div>

            {/* Desktop Image (>= 768px): Full-Width 16:9 Landscape with Clean Room Framing */}
            <div className="hidden md:block absolute inset-0 w-full h-full overflow-hidden">
              <Image
                src={slideImageUrl}
                alt={activeSlide.title}
                fill
                priority
                sizes="100vw"
                unoptimized
                className="w-full h-full object-cover object-[center_35%] z-0"
              />
            </div>

            {/* Desktop Clean Luxury Lighting: Soft top vignette for transparent navbar */}
            <div className="hidden md:block absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/55 via-black/15 to-transparent pointer-events-none z-[1]" />
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicators: Centered at bottom of the photo */}
        <div className="absolute bottom-3 sm:bottom-5 left-1/2 transform -translate-x-1/2 z-20 flex items-center gap-1.5 bg-black/35 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 shadow-lg">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              className="p-1 min-w-[20px] min-h-[20px] sm:min-w-[32px] sm:min-h-[32px] flex items-center justify-center cursor-pointer"
            >
              <span
                className={`h-1.5 sm:h-2 transition-all duration-300 rounded-full block ${
                  index === currentSlide
                    ? 'w-6 sm:w-8 bg-white shadow-sm'
                    : 'w-1.5 sm:w-2 bg-white/40 hover:bg-white/80'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* 2. Below Slider: Clean Luxury Headline & CTA Section */}
      <div className="bg-[#FAF8F5] border-b border-stone-200/70 py-10 sm:py-14 md:py-16 px-4">
        <div className="container mx-auto max-w-4xl text-center flex flex-col items-center">
          {/* Subtle Tagline / Brand Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-red-50 border border-red-100 mb-3 sm:mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
            <span className="text-[10px] sm:text-xs font-bold tracking-[0.22em] uppercase text-red-600">
              BUILD · DESIGN · LIVE
            </span>
          </div>

          {/* Main Headline (Clean Black Luxury Serif) */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={activeSlide.title}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="font-serif-luxury text-3xl xs:text-4xl sm:text-5xl md:text-6xl text-slate-900 font-normal tracking-tight leading-[1.15] max-w-2xl text-center mx-auto mb-6 sm:mb-8"
            >
              {activeSlide.title}
            </motion.h1>
          </AnimatePresence>

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/contact"
              className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 sm:py-4 rounded-md shadow-lg hover:shadow-red-600/30 transition-all transform hover:-translate-y-0.5 inline-flex items-center justify-center space-x-2"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="https://wa.me/919625769768?text=Hi!%20I'm%20interested%20in%20Home%20Storey's%20design%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-slate-900 hover:bg-black text-white font-semibold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 sm:py-4 rounded-md shadow-lg hover:shadow-slate-900/30 transition-all transform hover:-translate-y-0.5 inline-flex items-center justify-center space-x-2.5 border border-slate-800"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>WhatsApp The Studio</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroCarousel