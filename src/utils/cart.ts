import type { Product } from '../types'

const STORAGE_KEY = 'cart'

export function loadCart(): number[] {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
        return Array.isArray(saved) ? saved.filter((id) => typeof id === 'number') : []
    } catch {
        // Испорченный JSON или запрещённое хранилище
        return []
    }
}

export function saveCart(cart: number[]) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
    } catch {
        // Не получилось сохранить: корзина поработает до перезагрузки
    }
}

export function countInCart(products: Product[], cart: number[]) {
    return products.filter((product) => cart.includes(product.id)).length
}