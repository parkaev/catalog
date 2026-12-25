import type { Product } from '../types'

export function filterProducts(products: Product[], query: string) {
    const search = query.trim().toLowerCase()
    return products.filter((product) => product.title.toLowerCase().includes(search))
}