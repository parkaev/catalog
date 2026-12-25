import { useEffect, useState } from 'react'
import { countInCart, loadCart, saveCart } from './utils/cart'
import { filterProducts } from './utils/filterProducts'
import ProductCard from './components/ProductCard'
import ProductModal from './components/ProductModal'
import type { Product } from './types'
import { Store } from 'lucide-react'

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

    function toggleCart(id: number) {
        if (cart.includes(id)) {
            setCart(cart.filter((item) => item !== id))
        } else {
            setCart([...cart, id])
        }
    }

    const visibleProducts = filterProducts(products, query)

    return (
        <>
            <header className="header">
                <div className="container header-content">
                    <div className="logo">
                        <Store size={32} />
                        Shop
                    </div>

                    <input
                        className="search"
                        type="search"
                        placeholder="Поиск по названию"
                        aria-label="Поиск по названию"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                    />
                    {status === 'ready' && (
                        <p className="cart">
                            В корзине: <b>{countInCart(products, cart)}</b>
                        </p>
                    )}
                </div>
            </header>

            <main className="container">
                <h1>Каталог товаров</h1>

                {status === 'loading' && <p role="status">Загрузка товаров…</p>}

                {status === 'error' && (
                    <div role="alert">
                        <p>Не удалось загрузить товары</p>
                        <button
                            className="button"
                            type="button"
                            onClick={() => {
                                setStatus('loading')
                                loadProducts('/products.json')
                            }}
                        >
                            Повторить
                        </button>
                    </div>
                )}

                {status === 'ready' && visibleProducts.length === 0 && <p role="status">Ничего не найдено</p>}

                {status === 'ready' && (
                    <ul className="grid">
                        {visibleProducts.map((product) => (
                            <li key={product.id}>
                                <ProductCard
                                    product={product}
                                    isInCart={cart.includes(product.id)}
                                    onClick={() => setSelected(product)}
                                />
                            </li>
                        ))}
                    </ul>
                )}

                {selected && (
                    <ProductModal
                        product={selected}
                        isInCart={cart.includes(selected.id)}
                        onBuy={() => toggleCart(selected.id)}
                        onClose={() => setSelected(null)}
                    />
                )}
            </main>
        </>
    )
}