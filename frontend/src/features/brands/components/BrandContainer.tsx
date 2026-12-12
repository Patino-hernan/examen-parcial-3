import { BrandCard } from './BrandCard'
import type { Brand } from '../../brands/types'

export function BrandContainer({ brands }: { brands: Brand[] }) {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {brands.map((brand) => (
        <li
          key={brand.id}
          id={`product-${brand.id}`}
          tabIndex={-1}
          className="min-w-0 rounded-xl focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-teal-800"
        >
          <BrandCard brand={brand} />
        </li>
      ))}
    </ul>
  )
}
