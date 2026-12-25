import { formatPrice } from './formatPrice'
import ProductImage from './ProductImage'
import type { Product } from './types'

type Props = {
    product: Product
}

export default function ProductCard({ product }: Props) {
    return (
        <div className="card">
            <ProductImage src={product.image} alt={product.title} />
            <span>{product.title}</span>
            <strong>{formatPrice(product.price)}</strong>
        </div>
    )
}