import { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import type { Product } from './types'

type Status = 'loading' | 'error' | 'ready'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<Status>('loading')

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

  return (
    <main>
      <h1>Каталог товаров</h1>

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

      {status === 'ready' && (
        <ul className="grid">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}