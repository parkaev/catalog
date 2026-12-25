import { afterEach, expect, test, vi } from 'vitest'
import { countInCart, loadCart } from './cart'

function saved(value: string | null) {
    vi.stubGlobal('localStorage', { getItem: () => value })
}

afterEach(() => vi.unstubAllGlobals())

test('Читает сохранённые id', () => {
    saved('[1,2]')
    expect(loadCart()).toEqual([1, 2])
})

test('Не падает на испорченных данных', () => {
    for (const value of [null, '{oops', '"text"', '{"a":1}']) {
        saved(value)
        expect(loadCart()).toEqual([])
    }
    saved('[1,"2",null]')
    expect(loadCart()).toEqual([1])
})

test('Не считает товар, которого больше нет в каталоге', () => {
    const product = { id: 1, title: '', price: 0, category: '', image: '', description: '' }
    expect(countInCart([product], [1, 999])).toBe(1)
})