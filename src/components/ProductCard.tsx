import { ShoppingCart } from 'lucide-react'
import { formatPrice } from '../utils/formatPrice'
import ProductImage from './ProductImage'
import type { Product } from '../types'

type Props = {
    product: Product
    isInCart: boolean
    onClick: () => void
}

export default function ProductCard({ product, isInCart, onClick }: Props) {
    return (
        <button className="card" type="button" onClick={onClick}>
            <span className="card-media">
                <ProductImage src={product.image} alt={product.title} />
                {isInCart && (
                    <span className="card-badge" role="img" aria-label="Товар в корзине">
                        <ShoppingCart size={16} strokeWidth={2} aria-hidden="true" />
                    </span>
                )}
            </span>
            <span>{product.title}</span>
            <strong>{formatPrice(product.price)}</strong>
        </button>
    )
}
