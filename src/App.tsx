import type { Product } from './types'

const product: Product = {
    id: 1,
    title: 'Смарт-часы X100',
    price: 7490,
    category: 'Гаджеты',
    image: 'https://picsum.photos/id/1/600/600',
    description: 'Водонепроницаемые, GPS, 7-дневный аккумулятор',
}

export default function App() {
    return (
        <main>
            <h1>Каталог товаров</h1>
            <img src={product.image} alt={product.title} width={200} />
            <h2>{product.title}</h2>
            <p>{product.price} ₽</p>
        </main>
    )
}