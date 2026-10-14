// components/CollectionFilterShowcase.tsx
'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Heart, ChevronDown } from 'lucide-react'

interface ShowcaseItem {
  id: string
  title: string
  subtitle: string
  category: string
  image: string
  badges: string[]
  inStock: boolean
  price?: string
  originalPrice?: string
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'centre-table-1',
    title: 'The Centre Table Collection',
    subtitle: 'Full-Grain Croc-Embossed Leather Trunk Table',
    category: 'Centre Table',
    image: '/Living_1.jpg',
    badges: ['BEST SELLER', 'SAVE 5%'],
    inStock: true,
    price: '₹54,990',
    originalPrice: '₹57,990',
  },
  {
    id: 'centre-table-2',
    title: 'The Oxford Chesterfield Lounge Table',
    subtitle: 'Hand-Tufted Leather with Solid Brass Studding',
    category: 'Centre Table',
    image: '/Living_2.jpg',
    badges: ['BEST SELLER', 'SAVE 5%'],
    inStock: true,
    price: '₹68,500',
    originalPrice: '₹72,000',
  },
  {
    id: 'living-suite-3',
    title: 'The Bay Window Luxury Suite',
    subtitle: 'Custom Architectural Woodwork & Leather Accent',
    category: 'Living Room',
    image: '/bay_window.png',
    badges: ['EXCLUSIVE', 'BESPOKE'],
    inStock: false,
    price: '₹89,000',
  },
]

export default function CollectionFilterShowcase() {
  const [inStockOnly, setInStockOnly] = useState(false)
  const [selectedColor, setSelectedColor] = useState('All')
  const [selectedPrice, setSelectedPrice] = useState('All')
  const [showColorDropdown, setShowColorDropdown] = useState(false)
  const [showPriceDropdown, setShowPriceDropdown] = useState(false)
  const [likedItems, setLikedItems] = useState<Record<string, boolean>>({})

  const toggleLike = (id: string) => {
    setLikedItems((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const filteredItems = SHOWCASE_ITEMS.filter((item) => {
    if (inStockOnly && !item.inStock) return false
    return true
  })

  return (
    <section className="w-full bg-[#fcfbfa] border-b border-stone-200/60 py-4 sm:py-8">
      <div className="container mx-auto px-4 sm:px-8 max-w-7xl">
        {/* Filter / Toggle Bar matching Three Sixty reference */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 pt-1">
          {/* In Stock Only Switch */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setInStockOnly(!inStockOnly)}>
            <button
              type="button"
              role="switch"
              aria-checked={inStockOnly}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                inStockOnly ? 'bg-stone-700' : 'bg-stone-300'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                  inStockOnly ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
            <span className="text-sm font-medium text-stone-700 select-none">
              In Stock Only
            </span>
          </div>

          {/* Filter Pills (Color / Space & Price) */}
          <div className="flex items-center gap-2 relative">
            {/* Color / Space Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowColorDropdown(!showColorDropdown)
                  setShowPriceDropdown(false)
                }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-stone-300 bg-white text-xs sm:text-sm font-medium text-stone-700 hover:border-stone-400 transition-colors cursor-pointer shadow-xs"
              >
                <span>{selectedColor === 'All' ? 'Color' : selectedColor}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-stone-500 transition-transform ${showColorDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showColorDropdown && (
                <div className="absolute left-0 mt-2 w-44 rounded-xl bg-white shadow-xl border border-stone-200 py-1 z-30 animate-in fade-in slide-in-from-top-2 duration-150">
                  {['All', 'Emerald Green', 'Cognac Tan', 'Rich Charcoal', 'Classic Teak'].map((col) => (
                    <button
                      key={col}
                      onClick={() => {
                        setSelectedColor(col)
                        setShowColorDropdown(false)
                      }}
                      className={`w-full text-left px-4 py-2 text-xs sm:text-sm transition-colors ${
                        selectedColor === col ? 'bg-stone-100 font-semibold text-stone-900' : 'text-stone-600 hover:bg-stone-50'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Price Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setShowPriceDropdown(!showPriceDropdown)
                  setShowColorDropdown(false)
                }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-stone-300 bg-white text-xs sm:text-sm font-medium text-stone-700 hover:border-stone-400 transition-colors cursor-pointer shadow-xs"
              >
                <span>{selectedPrice === 'All' ? 'Price' : selectedPrice}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-stone-500 transition-transform ${showPriceDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showPriceDropdown && (
                <div className="absolute right-0 sm:left-0 mt-2 w-44 rounded-xl bg-white shadow-xl border border-stone-200 py-1 z-30 animate-in fade-in slide-in-from-top-2 duration-150">
                  {['All', 'Under ₹50k', '₹50k - ₹1 Lakh', 'Bespoke Luxury'].map((pr) => (
                    <button
                      key={pr}
                      onClick={() => {
                        setSelectedPrice(pr)
                        setShowPriceDropdown(false)
                      }}
                      className={`w-full text-left px-4 py-2 text-xs sm:text-sm transition-colors ${
                        selectedPrice === pr ? 'bg-stone-100 font-semibold text-stone-900' : 'text-stone-600 hover:bg-stone-50'
                      }`}
                    >
                      {pr}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Product Cards Grid: Mobile horizontally swipeable with peek, Desktop 3-column grid */}
        <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="flex-shrink-0 w-[78vw] sm:w-[320px] md:w-auto snap-start group relative bg-[#f5ede5]/40 rounded-xl overflow-hidden border border-stone-200/80 transition-all duration-300 hover:shadow-xl"
            >
              {/* Product Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e8ded3]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 80vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                {/* Badges on Top Left matching Three Sixty screenshot */}
                <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5 z-10">
                  {item.badges.map((badge, bIdx) => (
                    <span
                      key={bIdx}
                      className="bg-[#b3a191]/95 text-white text-[9px] sm:text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded shadow-xs backdrop-blur-xs"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Wishlist Heart on Top Right */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault()
                    toggleLike(item.id)
                  }}
                  aria-label="Save to Wishlist"
                  className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/70 hover:bg-white backdrop-blur-md flex items-center justify-center transition-all duration-200 shadow-sm cursor-pointer"
                >
                  <Heart
                    className={`w-4 h-4 transition-colors ${
                      likedItems[item.id] ? 'fill-red-600 text-red-600' : 'text-stone-700'
                    }`}
                  />
                </button>
              </div>

              {/* Product Info Below */}
              <div className="p-4 bg-white/90">
                <span className="text-[10px] uppercase font-bold tracking-widest text-stone-500">
                  {item.category}
                </span>
                <h3 className="font-serif-luxury text-base sm:text-lg font-semibold text-stone-900 mt-0.5 line-clamp-1 group-hover:text-red-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-500 line-clamp-1 mt-0.5">
                  {item.subtitle}
                </p>

                {item.price && (
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="text-sm sm:text-base font-bold text-stone-900">
                      {item.price}
                    </span>
                    {item.originalPrice && (
                      <span className="text-xs text-stone-400 line-through">
                        {item.originalPrice}
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between">
                  <Link
                    href="/contact"
                    className="text-[11px] font-bold uppercase tracking-wider text-red-600 hover:text-red-700 transition-colors"
                  >
                    Inquire Design →
                  </Link>
                  <span className={`text-[10px] font-semibold ${item.inStock ? 'text-emerald-700' : 'text-amber-700'}`}>
                    {item.inStock ? 'In Stock' : 'Bespoke Order'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
