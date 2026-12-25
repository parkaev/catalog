import { useEffect, useRef, type KeyboardEvent } from 'react'
import { formatPrice } from '../utils/formatPrice'
import ProductImage from './ProductImage'
import type { Product } from '../types'
import { X } from 'lucide-react'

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

    function trapFocus(event: KeyboardEvent<HTMLDialogElement>) {
        if (event.key !== 'Tab') return

        const buttons = event.currentTarget.querySelectorAll('button')
        const first = buttons[0]
        const last = buttons[buttons.length - 1]
        const active = document.activeElement

        if (event.shiftKey && (active === first || active === event.currentTarget)) {
            event.preventDefault()
            last.focus()
        } else if (!event.shiftKey && active === last) {
            event.preventDefault()
            first.focus()
        }
    }

    return (
        <dialog
            ref={dialogRef}
            className="modal"
            aria-labelledby="modal-title"
            onClose={onClose}
            onKeyDown={trapFocus}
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
                    <X size={20} />
                </button>
                <ProductImage src={product.image} alt={product.title} />
                <div className="modal-info">
                    <small>{product.category}</small>
                    <h2 id="modal-title">{product.title}</h2>
                    <p>{product.description}</p>
                    <strong>{formatPrice(product.price)}</strong>
                    <button className="button buy" type="button" onClick={onBuy}>
                        {isInCart ? 'Убрать из корзины' : 'Купить'}
                    </button>
                </div>
            </div>
        </dialog>
    )
}