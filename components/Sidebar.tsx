
import { useEffect, useState } from 'react'
import type { ChangeEvent } from 'react'
import { useFilter } from './FilterContext'

interface Product {
  category: string
}

interface FetchResponse {
  products: Product[]
}

const Sidebar = () => {
  const {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    minprice,
    setMinPrice,
    maxprice,
    setMaxPrice,
    keywords,
    setKeywords,
  } = useFilter()

  const [categories, setCategories] = useState<string[]>([])

  const availableKeywords = [
    'apple',
    'watch',
    'fashion',
    'trend',
    'shoes',
    'shirt',
  ]

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products')

        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }

        const data: FetchResponse = await response.json()

        const uniqueCategories = Array.from(
          new Set(data.products.map((product) => product.category))
        )

        setCategories(uniqueCategories)
      } catch (error) {
        console.error('Error fetching categories:', error)
      }
    }

    fetchCategories()
  }, [])

  const handleMinPriceChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setMinPrice(value ? parseFloat(value) : undefined)
  }

  const handleMaxPriceChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setMaxPrice(value ? parseFloat(value) : undefined)
  }

  const handleKeywordClick = (keyword: string) => {
    setKeywords(
      keywords.includes(keyword)
        ? keywords.filter((k) => k !== keyword)
        : [...keywords, keyword]
    )
  }

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('')
    setMinPrice(undefined)
    setMaxPrice(undefined)
    setKeywords([])
  }

  return (
    <div className="w-64 p-5 h-screen overflow-y-auto">
      <h1 className="text-2xl font-bold mb-10 mt-4 tracking-wide">
        ROBUST
      </h1>

      <input
        type="text"
        className="border-2 border-gray-300 rounded px-3 py-2 w-full mb-5 outline-none focus:border-black"
        placeholder="Search Product"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      {/* Price Filter */}
      <div className="flex items-center gap-2 mb-5">
        <input
          type="number"
          className="border-2 border-gray-300 px-3 py-3 w-full outline-none focus:border-black"
          placeholder="Min"
          value={minprice ?? ''}
          onChange={handleMinPriceChange}
        />

        <input
          type="number"
          className="border-2 border-gray-300 px-3 py-3 w-full outline-none focus:border-black"
          placeholder="Max"
          value={maxprice ?? ''}
          onChange={handleMaxPriceChange}
        />
      </div>

      {/* Categories */}
      <div className="mb-7">
        <h2 className="text-xl font-semibold mb-3">Categories</h2>

        {categories.map((category) => (
          <label
            key={category}
            className="flex items-center mb-3 cursor-pointer text-sm"
          >
            <input
              type="radio"
              name="category"
              value={category}
              checked={selectedCategory === category}
              onChange={() => setSelectedCategory(category)}
              className="mr-2 w-4 h-4 accent-black"
            />
            {category.toUpperCase()}
          </label>
        ))}
      </div>

      {/* Keywords */}
      <div className="mb-5 mt-4">
        <h2 className="text-xl font-semibold mb-3">Keywords</h2>

        {availableKeywords.map((keyword) => (
          <button
            key={keyword}
            type="button"
            onClick={() => handleKeywordClick(keyword)}
            className={`block mb-2 px-4 py-2 w-full text-left ${
              keywords.includes(keyword)
                ? 'bg-black text-white'
                : 'hover:bg-gray-200'
            }`}
          >
            {keyword.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Reset */}
      <button
        onClick={resetFilters}
        className="w-full mb-[4rem] py-2 bg-black text-white rounded mt-5"
      >
        Reset Filters
      </button>
    </div>
  )
}

export default Sidebar
