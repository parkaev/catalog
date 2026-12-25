import { formatPrice } from './utils/formatPrice'
import ProductImage from './components/ProductImage'
import type { Product } from './types'

type Props = {
    product: Product
    onClick: () => void
}

export default function ProductCard({ product, onClick }: Props) {
    return (
        <button className="card" type="button" onClick={onClick}>
            <ProductImage src={product.image} alt={product.title} />
            <span>{product.title}</span>
            <strong>{formatPrice(product.price)}</strong>
        </button>
    )
}