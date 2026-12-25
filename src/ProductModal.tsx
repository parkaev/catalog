import { useEffect, useRef } from 'react'
import { formatPrice } from './formatPrice'
import ProductImage from './ProductImage'
import type { Product } from './types'

type Props = {
    product: Product
    isInCart: boolean
    onBuy: () => void
    onClose: () => void
}

export default function ProductModal({ product, isInCart, onBuy, onClose }: Props) {
    const dialogRef = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        dialogRef.current?.showModal()
    }, [])

    return (
        <dialog
            ref={dialogRef}
            className="modal"
            aria-labelledby="modal-title"
            onClose={onClose}
            onClick={(event) => {
                if (event.target === dialogRef.current) dialogRef.current.close()
            }}
        >
            <div className="modal-content">
                <button
                    className="close"
                    type="button"
                    aria-label="Закрыть"
                    onClick={() => dialogRef.current?.close()}
                >
                    X
                </button>
                <ProductImage src={product.image} alt={product.title} />
                <h2 id="modal-title">{product.title}</h2>
                <p>{product.description}</p>
                <strong>{formatPrice(product.price)}</strong>
                <button className="buy" type="button" onClick={onBuy}>
                    {isInCart ? 'Добавлено в корзину' : 'Купить'}
                </button>
            </div>
        </dialog>
    )
}