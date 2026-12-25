import { useEffect, useState } from 'react'
import { countInCart, loadCart, saveCart } from './cart'
import { filterProducts } from './filterProducts'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'
import type { Product } from './types'

type Status = 'loading' | 'error' | 'ready'

export default function App() {
    const [products, setProducts] = useState<Product[]>([])
    const [status, setStatus] = useState<Status>('loading')
    const [query, setQuery] = useState('')
    const [selected, setSelected] = useState<Product | null>(null)
    const [cart, setCart] = useState<number[]>(loadCart)

    function loadProducts(url: string) {
        fetch(url)
            .then((response) => {
                if (!response.ok) throw new Error('Ошибка загрузки')
                return response.json()
            })
            .then((data) => {
                if (!Array.isArray(data)) throw new Error('Ожидался список товаров')
                setProducts(data)
                setStatus('ready')
            })
            .catch(() => setStatus('error'))
    }

    useEffect(() => {
        // Для воспроизводимости ошибки - открыть ?error=1 в адресной строке
        const needError = location.search === '?error=1'
        loadProducts(needError ? '/wrong.json' : '/products.json')
    }, [])

    useEffect(() => {
        saveCart(cart)
    }, [cart])

    function buy(id: number) {
        if (cart.includes(id)) {
            setCart(cart.filter((item) => item !== id))
        } else {
            setCart([...cart, id])
        }
    }

    const visibleProducts = filterProducts(products, query)

    return (
        <main>
            <h1>Каталог товаров</h1>
            {status === 'ready' && <p>В корзине: {countInCart(products, cart)}</p>}

            <input
                type="search"
                placeholder="Поиск по названию"
                aria-label="Поиск по названию"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
            />

            {status === 'loading' && <p role="status">Загрузка товаров…</p>}

            {status === 'error' && (
                <div role="alert">
                    <p>Не удалось загрузить товары</p>
                    <button
                        onClick={() => {
                            setStatus('loading')
                            loadProducts('/products.json')
                        }}
                    >
                        Повторить
                    </button>
                </div>
            )}

            {status === 'ready' && visibleProducts.length === 0 && <p>Ничего не найдено</p>}

            {status === 'ready' && (
                <ul className="grid">
                    {visibleProducts.map((product) => (
                        <li key={product.id}>
                            <ProductCard product={product} onClick={() => setSelected(product)} />
                        </li>
                    ))}
                </ul>
            )}

            {selected && (
                <ProductModal
                    product={selected}
                    isInCart={cart.includes(selected.id)}
                    onBuy={() => buy(selected.id)}
                    onClose={() => setSelected(null)}
                />
            )}
        </main>
    )
}